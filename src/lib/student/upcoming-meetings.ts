import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type StudentUpcomingMeeting = {
  id: number; title: string; meetingDate: string; durationMinutes: number;
  tutorName: string; topicTitle: string | null; linkUrl: string | null; serverNow: string;
};

function safeMeetingUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname && !url.username && !url.password ? url.toString() : null;
  } catch { return null; }
}

/** Include sessions started within the last 70 minutes so their live/finished state stays visible. */
export async function getStudentUpcomingMeetings(studentId: string): Promise<StudentUpcomingMeeting[]> {
  if (!studentId) throw new Error("A student identity is required.");
  const now = new Date();
  const serverNow = now.toISOString();
  const visibleSince = new Date(now.getTime() - 70 * 60 * 1000).toISOString();
  const admin = createSupabaseAdminClient();
  const { data: links, error: linksError } = await admin.from("meeting_students")
    .select("meeting_id").eq("student_id", studentId).limit(200);
  if (linksError) throw new Error("Unable to load student schedule.");
  const meetingIds = [...new Set((links ?? []).map((row) => Number(row.meeting_id))
    .filter((id) => Number.isSafeInteger(id) && id > 0))];
  if (!meetingIds.length) return [];

  const { data: meetings, error: meetingsError } = await admin.from("meetings")
    .select("id,title,meeting_date,duration_minutes,teacher_id,topic_id,link_url")
    .in("id", meetingIds).in("completion_status", ["scheduled", "selesai", "terlewat"])
    .is("deleted_at", null).gte("meeting_date", visibleSince)
    .order("meeting_date", { ascending: true }).limit(3);
  if (meetingsError) throw new Error("Unable to load upcoming student meetings.");
  if (!meetings?.length) return [];

  const tutorIds = [...new Set(meetings.map((meeting) => meeting.teacher_id).filter((id): id is string => Boolean(id)))];
  const topicIds = [...new Set(meetings.map((meeting) => Number(meeting.topic_id))
    .filter((id) => Number.isSafeInteger(id) && id > 0))];
  const [tutorsResult, topicsResult] = await Promise.all([
    tutorIds.length ? admin.from("profiles").select("id,full_name").in("id", tutorIds)
      : Promise.resolve({ data: [], error: null }),
    topicIds.length ? admin.from("topics").select("id,title").in("id", topicIds)
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (tutorsResult.error) throw new Error("Unable to load meeting tutor names.");
  if (topicsResult.error) throw new Error("Unable to load meeting topic names.");

  const tutorNames = new Map((tutorsResult.data ?? []).map((tutor) => [
    tutor.id, tutor.full_name?.trim() || "Tutor",
  ]));
  const topicNames = new Map((topicsResult.data ?? []).map((topic) => [
    Number(topic.id), topic.title?.trim() || "Topik tanpa judul",
  ]));
  return meetings.map((meeting) => {
    const topicId = meeting.topic_id == null ? null : Number(meeting.topic_id);
    return {
      id: Number(meeting.id), title: meeting.title?.trim() || "Sesi belajar",
      meetingDate: meeting.meeting_date, durationMinutes: Number(meeting.duration_minutes),
      tutorName: meeting.teacher_id ? tutorNames.get(meeting.teacher_id) ?? "Tutor" : "Tutor belum ditentukan",
      topicTitle: topicId ? topicNames.get(topicId) ?? null : null,
      linkUrl: safeMeetingUrl(meeting.link_url), serverNow,
    };
  });
}
