import {beforeEach,describe,expect,it,vi} from "vitest";
import {AuthorizationError} from "@/lib/auth/require-admin";
const mocks=vi.hoisted(()=>({requireAdmin:vi.fn(),createSupabaseServerClient:vi.fn(),isSameOriginRequest:vi.fn(),readJsonBody:vi.fn(),rpc:vi.fn()}));
vi.mock("@/lib/auth/require-admin",async importOriginal=>({...await importOriginal<typeof import("@/lib/auth/require-admin")>(),requireAdmin:mocks.requireAdmin}));
vi.mock("@/lib/supabase/server",()=>({createSupabaseServerClient:mocks.createSupabaseServerClient}));
vi.mock("@/lib/security/request-origin",()=>({isSameOriginRequest:mocks.isSameOriginRequest}));
vi.mock("@/lib/security/read-json-body",()=>({readJsonBody:mocks.readJsonBody}));
import {POST} from "./route";
const request=()=>new Request("https://preview.example/api/admin/operations/meetings/lifecycle",{method:"POST",headers:{origin:"https://preview.example","content-type":"application/json"},body:"{}"});
beforeEach(()=>{vi.clearAllMocks();mocks.isSameOriginRequest.mockReturnValue(true);mocks.readJsonBody.mockResolvedValue({ok:true,value:{meetingId:461,targetStatus:"selesai",reason:""}});mocks.requireAdmin.mockResolvedValue({});mocks.rpc.mockResolvedValue({data:{id:461,completion_status:"selesai"},error:null});mocks.createSupabaseServerClient.mockResolvedValue({rpc:mocks.rpc});});
describe("Admin meeting lifecycle API",()=>{
 it("rejects cross-origin requests before auth",async()=>{mocks.isSameOriginRequest.mockReturnValue(false);expect((await POST(request())).status).toBe(403);expect(mocks.requireAdmin).not.toHaveBeenCalled();});
 it("requires Admin",async()=>{mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Denied",403));expect((await POST(request())).status).toBe(403);expect(mocks.rpc).not.toHaveBeenCalled();});
 it("validates missed and cancellation reasons",async()=>{mocks.readJsonBody.mockResolvedValue({ok:true,value:{meetingId:461,targetStatus:"terlewat",reason:" "}});expect((await POST(request())).status).toBe(400);expect(mocks.rpc).not.toHaveBeenCalled();});
 it("calls the atomic lifecycle RPC after authorization",async()=>{expect((await POST(request())).status).toBe(200);expect(mocks.rpc).toHaveBeenCalledWith("admin_transition_meeting",{p_meeting_id:461,p_target_status:"selesai",p_reason:""});});
 it("maps incomplete attendance to a conflict",async()=>{mocks.rpc.mockResolvedValue({data:null,error:{code:"23514"}});expect((await POST(request())).status).toBe(409);});
 it("keeps terminal meetings immutable",async()=>{mocks.rpc.mockResolvedValue({data:null,error:{code:"55000"}});expect((await POST(request())).status).toBe(409);});
});
