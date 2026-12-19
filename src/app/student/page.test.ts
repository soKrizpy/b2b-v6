import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AuthorizationError } from "@/lib/auth/require-admin";

const mocks = vi.hoisted(() => ({
  requireStudent: vi.fn(),
  createSupabaseServerClient: vi.fn(),
  getBeginToScratchTopicList: vi.fn(),
  getActiveStudentModule: vi.fn(),
  getStudentUpcomingMeetings: vi.fn(),
  redirect: vi.fn((path: string) => { throw new Error("REDIRECT:" + path); }),
}));

vi.mock("@/lib/auth/require-admin", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/auth/require-admin")>();
  return { ...actual, requireStudent: mocks.requireStudent };
});
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: mocks.createSupabaseServerClient }));
vi.mock("@/lib/lesson-engine/student", () => ({ BEGIN_TO_SCRATCH_MODULE_ID: 29, getBeginToScratchTopicList: mocks.getBeginToScratchTopicList }));
vi.mock("@/lib/student/enrolled-modules", () => ({ getActiveStudentModule: mocks.getActiveStudentModule }));
vi.mock("@/lib/student/upcoming-meetings", () => ({ getStudentUpcomingMeetings: mocks.getStudentUpcomingMeetings }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/link", () => ({ default: "a" }));
vi.mock("./logout-button", () => ({ default: () => null }));

import StudentHomePage from "./page";
import { summarizeStudentDashboard } from "@/lib/student/dashboard";

beforeEach(() => {
  vi.clearAllMocks();
  const maybeSingle = vi.fn().mockResolvedValue({ data: { full_name: "Student One" }, error: null });
  const eq = vi.fn().mockReturnValue({ maybeSingle });
  const select = vi.fn().mockReturnValue({ eq });
  const from = vi.fn().mockReturnValue({ select });
  mocks.createSupabaseServerClient.mockResolvedValue({ from });
  mocks.getActiveStudentModule.mockResolvedValue(null);
  mocks.getBeginToScratchTopicList.mockResolvedValue({ module: { id: 29, title: "Scratch Beginner", level: "Beginner" }, totalPublishedTopics: 16, topics: [] });
  mocks.getStudentUpcomingMeetings.mockResolvedValue([]);
});

describe("Student dashboard server-page authorization", () => {
  it.each([401, 403])("redirects authorization status %i to the role login", async (status) => {
    mocks.requireStudent.mockRejectedValue(new AuthorizationError(status === 401 ? "Unauthenticated" : "Forbidden", status as 401 | 403));
    await expect(StudentHomePage()).rejects.toThrow("REDIRECT:/student/login");
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("propagates authorization infrastructure failures instead of redirecting", async () => {
    mocks.requireStudent.mockRejectedValue(new Error("database unavailable"));
    await expect(StudentHomePage()).rejects.toThrow("database unavailable");
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("loads the Student profile only after the trusted student-role guard succeeds", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" } });
    await expect(StudentHomePage()).resolves.toBeTruthy();
    expect(mocks.requireStudent).toHaveBeenCalledOnce();
    expect(mocks.createSupabaseServerClient).toHaveBeenCalledOnce();
    expect(mocks.getBeginToScratchTopicList).not.toHaveBeenCalled();
    expect(mocks.getStudentUpcomingMeetings).toHaveBeenCalledWith("student-1");
  });

  it("does not load a paused module when the student has no active enrollment", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" } });
    mocks.getActiveStudentModule.mockResolvedValue(null);
    const html = renderToStaticMarkup(await StudentHomePage());
    expect(mocks.getBeginToScratchTopicList).not.toHaveBeenCalled();
    expect(html).toContain("0 dari 0 misi selesai");
  });

  it("loads progress for the student's active enrolled module Scratch Beginner module", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" } });
    mocks.getActiveStudentModule.mockResolvedValue({ id: "29", title: "Scratch Beginner" });
    mocks.getBeginToScratchTopicList.mockResolvedValue({ module: { id: 29, title: "Scratch Beginner", level: "Beginner" }, totalPublishedTopics: 16, topics: [] });
    await expect(StudentHomePage()).resolves.toBeTruthy();
    expect(mocks.getBeginToScratchTopicList).toHaveBeenCalledWith("student-1", 29);
  });
});


describe("Student dashboard summary", () => {
  const topic=(overrides:Partial<{id:number;title:string;order_index:number;status:string;stageCount:number;attemptCount:number;tutorNote:string|null;tutorReportSubmittedAt:string|null}>={})=>({
    id:1,title:"Topik 1",order_index:1,status:"Belum dimulai",stageCount:0,attemptCount:0,tutorNote:null,tutorReportSubmittedAt:null,...overrides,
  });
  it("returns an empty summary when no released topics exist",()=>{
    expect(summarizeStudentDashboard([])).toMatchObject({totalTopics:0,completedTopics:0,progressPercent:0,nextTopic:null,latestFeedback:null});
  });
  it("derives progress and next work only from released topic rows",()=>{
    const result=summarizeStudentDashboard([topic({status:"Evaluasi selesai"}),topic({id:2,title:"Topik 2",status:"Sedang dipelajari",stageCount:3}),topic({id:3,status:"Menunggu laporan tutor"})]);
    expect(result).toMatchObject({totalTopics:3,completedTopics:1,inProgressTopics:1,waitingTutorTopics:1,progressPercent:33,nextTopic:{id:2,title:"Topik 2"}});
  });
  it("uses every published topic in the active module as the progress denominator, including locked topics",()=>{
    const result=summarizeStudentDashboard([topic({status:"Evaluasi selesai"})],16);
    expect(result).toMatchObject({totalTopics:16,completedTopics:1,progressPercent:6,nextTopic:null});
  });
  it("selects the most recent non-empty Tutor note and does not invent badge records",()=>{
    const result=summarizeStudentDashboard([topic({tutorNote:"Catatan lama",tutorReportSubmittedAt:"2026-12-01T10:00:00Z"}),topic({id:2,title:"Topik 2",tutorNote:"Catatan terbaru",tutorReportSubmittedAt:"2026-12-03T10:00:00Z"})]);
    expect(result.latestFeedback).toMatchObject({topicId:2,note:"Catatan terbaru"});
    expect(result.completedTopics).toBe(0);
  });
  it("keeps the second Quiz attempt available and counts it as in progress",()=>{
    const result=summarizeStudentDashboard([topic({status:"Quiz kesempatan kedua",attemptCount:1})]);
    expect(result).toMatchObject({completedTopics:0,inProgressTopics:1,progressPercent:0,nextTopic:{status:"Quiz kesempatan kedua",attemptCount:1}});
  });
  it("counts completion only when the Lesson Engine marks evaluation complete",()=>{
    const result=summarizeStudentDashboard([topic({status:"Quiz tersedia"}),topic({id:2,status:"Menunggu laporan tutor"})]);
    expect(result.completedTopics).toBe(0);
    expect(result.progressPercent).toBe(0);
  });
});


describe("Student dashboard upcoming schedule", () => {
  it("shows only the next three scheduled classes and removes the retired dashboard sections", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" } });
    mocks.getStudentUpcomingMeetings.mockResolvedValue([
      { id: 31, title: "Class A", topicTitle: "Scratch: Animasi", linkUrl: null, serverNow: "2026-12-07T00:00:00.000Z", meetingDate: "2026-12-08T03:00:00.000Z", durationMinutes: 60, tutorName: "Tutor A" },
      { id: 32, title: "Class B", topicTitle: "Scratch: Variabel", linkUrl: null, serverNow: "2026-12-07T00:00:00.000Z", meetingDate: "2026-12-09T03:00:00.000Z", durationMinutes: 60, tutorName: "Tutor B" },
      { id: 33, title: "Class C", topicTitle: "Scratch: Kondisi", linkUrl: null, serverNow: "2026-12-07T00:00:00.000Z", meetingDate: "2026-12-10T03:00:00.000Z", durationMinutes: 60, tutorName: "Tutor A" },
    ]);
    const html = renderToStaticMarkup(await StudentHomePage());

    expect(html).toContain("Kelas Berikutnya");
    expect(html).toContain("Scratch: Animasi");
    expect(html).toContain("Scratch: Variabel");
    expect(html).toContain("Scratch: Kondisi");
    expect(html).not.toContain("Topik tersedia");
    expect(html).not.toContain("Topik tuntas");
    expect(html).not.toContain("Dalam proses");
    expect(html).not.toContain("Menunggu Tutor");
    expect(html).not.toContain("FEEDBACK TUTOR");
    expect(html).not.toContain("PENCAPAIAN BELAJAR");
  });

  it("shows a clear empty state and no adventure CTA in the hero when there is no joinable class", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" } });
    mocks.getStudentUpcomingMeetings.mockResolvedValue([]);
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 29, title: "Scratch Beginner", level: "Beginner" },
      totalPublishedTopics: 16,
      topics: [{ id: 1, title: "Topik 1", order_index: 1, status: "Sedang dipelajari", stageCount: 2, attemptCount: 0, tutorNote: null, tutorReportSubmittedAt: null }],
    });
    const html = renderToStaticMarkup(await StudentHomePage());
    expect(html).toContain("Belum ada jadwal kelas dalam waktu dekat");
    expect(html).not.toContain("Lanjutkan Petualangan");
    expect(html).not.toContain("Mulai Petualangan");
    expect(html).not.toContain('href="/student/lessons"');
  });

  it("does not render the retired next-step section on the schedule-focused home page", async () => {
    mocks.requireStudent.mockResolvedValue({ user: { id: "student-1" } });
    mocks.getBeginToScratchTopicList.mockResolvedValue({
      module: { id: 29, title: "Scratch Beginner", level: "Beginner" },
      topics: [
        {
          id: 28,
          title: "Mengenal Scratch",
          order_index: 1,
          status: "Evaluasi selesai",
          stageCount: 6,
          attemptCount: 2,
          tutorNote: null,
          tutorReportSubmittedAt: null,
        },
        {
          id: 29,
          title: "Mengenal Area Kerja",
          order_index: 2,
          status: "Sedang dipelajari",
          stageCount: 2,
          attemptCount: 0,
          tutorNote: null,
          tutorReportSubmittedAt: null,
        },
      ],
    });

    const html = renderToStaticMarkup(await StudentHomePage());
    expect(html).toContain("Kelas Berikutnya");
    expect(html).not.toContain("LANGKAH BERIKUTNYA");
    expect(html).not.toContain("Jelajahi Peta Petualangan");
    expect(html).not.toContain("Lanjutkan Topik: Mengenal Area Kerja");
    expect(html).not.toContain('href="/student/lessons/29"');
  });
});

