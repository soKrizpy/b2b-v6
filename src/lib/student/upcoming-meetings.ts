import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type StudentUpcomingMeeting = {
  id: number;
  title: string;
  meetingDate: string;
  durationMinutes: number;
  tutorName: string;
};

/**
 * Return at most the next three future, scheduled meetings explicitly linked
 * to this authenticated student. The caller must run requireStudent first.
 */
export async function getStudentUpcomingMeetings(studentId: string): Promise<StudentUpcomingMeeting[]> {
  if (!studentId) throw new Error("A student identity is required.");

  const admin = createSupabaseAdminClient();
  const { data: links, error: linksError } = await admin
    .from("meeting_students")
    .select("meeting_id")
    .eq("student_id", studentId)
    .limit(200);

  if (linksError) throw new Error("Unable to load student schedule.");
  const meetingIds = [...new Set((links ?? []).map((row) => Number(row.meeting_id)).filter((id) => Number.isSafeInteger(id) && id > 0))];
  if (!meetingIds.length) return [];

  const { data: meetings, error: meetingsError } = await admin
    .from("meetings")
    .select("id,title,meeting_date,duration_minutes,teacher_id")
    .in("id", meetingIds)
    .eq("completion_status", "scheduled")
    .is("deleted_at", null)
    .gt("meeting_date", new Date().toISOString())
    .order("meeting_date", { ascending: true })
    .limit(3);

  if (meetingsError) throw new Error("Unable to load upcoming student meetings.");
  if (!meetings?.length) return [];

  const tutorIds = [...new Set(meetings.map((meeting) => meeting.teacher_id).filter((id): id is string => Boolean(id)))];
  const { data: tutors, error: tutorsError } = tutorIds.length
    ? await admin.from("profiles").select("id,full_name").in("id", tutorIds)
    : { data: [], error: null };
  if (tutorsError) throw new Error("Unable to load meeting tutor names.");

  const tutorNames = new Map((tutors ?? []).map((tutor) => [tutor.id, tutor.full_name?.trim() || "Tutor"]));
  return meetings.map((meeting) => ({
    id: Number(meeting.id),
    title: meeting.title?.trim() || "Sesi belajar",
    meetingDate: meeting.meeting_date,
    durationMinutes: Number(meeting.duration_minutes),
    tutorName: meeting.teacher_id ? tutorNames.get(meeting.teacher_id) ?? "Tutor" : "Tutor belum ditentukan",
  }));
}
