import {beforeEach,describe,expect,it,vi} from "vitest";
import {AuthorizationError} from "@/lib/auth/require-admin";
const mocks=vi.hoisted(()=>({requireAdmin:vi.fn(),createSupabaseServerClient:vi.fn(),isSameOriginRequest:vi.fn(),readJsonBody:vi.fn(),rpc:vi.fn()}));
vi.mock("@/lib/auth/require-admin",async importOriginal=>({...await importOriginal<typeof import("@/lib/auth/require-admin")>(),requireAdmin:mocks.requireAdmin}));
vi.mock("@/lib/supabase/server",()=>({createSupabaseServerClient:mocks.createSupabaseServerClient}));
vi.mock("@/lib/security/request-origin",()=>({isSameOriginRequest:mocks.isSameOriginRequest}));
vi.mock("@/lib/security/read-json-body",()=>({readJsonBody:mocks.readJsonBody}));
import {POST} from "./route";
const req=(type="application/json")=>new Request("https://example.test/api/admin/operations/meetings/attendance",{method:"POST",headers:{origin:"https://example.test","content-type":type},body:"{}"});
beforeEach(()=>{vi.clearAllMocks();mocks.isSameOriginRequest.mockReturnValue(true);mocks.readJsonBody.mockResolvedValue({ok:true,value:{meetingStudentId:462,attendanceStatus:"absen"}});mocks.requireAdmin.mockResolvedValue({user:{id:"admin-1"}});mocks.rpc.mockResolvedValue({data:{meeting_student_id:462,attendance_status:"absen"},error:null});mocks.createSupabaseServerClient.mockResolvedValue({rpc:mocks.rpc});});
describe("Admin atomic attendance API",()=>{
 it("rejects cross-origin requests before authentication",async()=>{mocks.isSameOriginRequest.mockReturnValue(false);const r=await POST(req());expect(r.status).toBe(403);expect(mocks.requireAdmin).not.toHaveBeenCalled();});
 it("rejects unsupported content types",async()=>{const r=await POST(req("text/plain"));expect(r.status).toBe(415);expect(mocks.requireAdmin).not.toHaveBeenCalled();});
 it("requires verified Admin before RPC",async()=>{mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden",403));const r=await POST(req());expect(r.status).toBe(403);expect(mocks.rpc).not.toHaveBeenCalled();});
 it("validates id and status",async()=>{mocks.readJsonBody.mockResolvedValue({ok:true,value:{meetingStudentId:-1,attendanceStatus:"maybe"}});const r=await POST(req());expect(r.status).toBe(400);expect(mocks.requireAdmin).not.toHaveBeenCalled();});
 it("calls the atomic RPC with the authenticated session",async()=>{const r=await POST(req());expect(r.status).toBe(200);expect(mocks.rpc).toHaveBeenCalledWith("admin_record_meeting_attendance",{p_meeting_student_id:462,p_attendance_status:"absen"});});
 it("returns conflict when meeting is finalized",async()=>{mocks.rpc.mockResolvedValue({data:null,error:{code:"55000",message:"locked"}});const r=await POST(req());expect(r.status).toBe(409);});
});
