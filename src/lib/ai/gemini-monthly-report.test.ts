import {describe,expect,it} from "vitest";
import {buildGeminiMonthlyReportPrompt,parseGeminiMonthlyReportDraft,redactKnownNames} from "@/lib/ai/gemini-monthly-report";
const session={meetingId:1,date:"2026-12-01T10:00:00.000Z",meetingTitle:"Scratch",topicTitle:"Perkenalan Scratch",tutorName:"Tutor Rahasia",taughtContent:"Mengenal sprite",strengths:"Berani mencoba blok",difficulties:"Masih perlu bantuan urutan",feedback:"Mulai memahami event",nextPractice:"Latihan event klik",tutorNote:"Catatan Joni berkembang",evaluation:{understanding:4}};
describe("Gemini monthly report",()=>{
 it("accepts a complete bounded draft",()=>expect(parseGeminiMonthlyReportDraft({summary:"Siswa menunjukkan perkembangan yang konsisten selama bulan ini.",strengths:"Berani mencoba dan memperbaiki kesalahan.",nextGoals:"Berlatih menyusun blok secara mandiri.",rating:"Baik"})?.rating).toBe("Baik"));
 it("rejects invalid rating and incomplete output",()=>{expect(parseGeminiMonthlyReportDraft({summary:"Cukup panjang untuk validasi laporan bulan ini.",strengths:"Kekuatan siswa",nextGoals:"Target latihan",rating:"Hebat"})).toBeNull();expect(parseGeminiMonthlyReportDraft({summary:"Singkat",strengths:"",nextGoals:"",rating:"Baik"})).toBeNull();});
 it("redacts names in free-text evidence",()=>{const prompt=buildGeminiMonthlyReportPrompt([session],["Perkenalan Scratch","Mengenal sprite","Tutor Rahasia","Joni"]);expect(prompt).toContain("[nama disamarkan]");for(const name of ["Perkenalan Scratch","Mengenal sprite","Tutor Rahasia","Joni"])expect(prompt).not.toContain(name);});
 it("rejects empty and excessive source sessions",()=>{expect(()=>buildGeminiMonthlyReportPrompt([])).toThrow("INVALID_SESSION_COUNT");expect(()=>buildGeminiMonthlyReportPrompt(Array.from({length:41},()=>session))).toThrow("INVALID_SESSION_COUNT");});
 it("redacts case-insensitively",()=>expect(redactKnownNames("JONI bersama Tutor Rahasia.",["Joni","Tutor Rahasia"])).toBe("[nama disamarkan] bersama [nama disamarkan]."));
});
