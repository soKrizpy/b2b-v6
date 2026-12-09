import {beforeEach,describe,expect,it,vi} from "vitest";
import {AuthorizationError} from "@/lib/auth/require-admin";
const mocks=vi.hoisted(()=>({requireAdmin:vi.fn(),createSupabaseServerClient:vi.fn(),upsert:vi.fn(),isSameOriginRequest:vi.fn()}));
vi.mock("@/lib/auth/require-admin",async importOriginal=>({...await importOriginal<typeof import("@/lib/auth/require-admin")>(),requireAdmin:mocks.requireAdmin}));
vi.mock("@/lib/supabase/server",()=>({createSupabaseServerClient:mocks.createSupabaseServerClient}));
vi.mock("@/lib/security/request-origin",()=>({isSameOriginRequest:mocks.isSameOriginRequest}));
vi.mock("@/lib/security/read-json-body",async importOriginal=>({...await importOriginal<typeof import("@/lib/security/read-json-body")>(),readJsonBody:async(request:Request)=>({ok:true,value:await request.json()})}));
import {PUT} from "./route";
const studentId="12345678-1234-4234-8234-123456789012";
function request(body:unknown){return new Request("https://bits2bytes.vercel.app/api/admin/operations/billing/tariffs",{method:"PUT",headers:{"content-type":"application/json","origin":"https://bits2bytes.vercel.app"},body:JSON.stringify(body)});}
beforeEach(()=>{vi.clearAllMocks();mocks.isSameOriginRequest.mockReturnValue(true);mocks.requireAdmin.mockResolvedValue({user:{id:"admin-1"}});mocks.upsert.mockResolvedValue({error:null});mocks.createSupabaseServerClient.mockResolvedValue({from:()=>({upsert:mocks.upsert})});});
describe("PUT admin student tariff",()=>{
 it("writes only a validated tariff with actor derived from session",async()=>{const response=await PUT(request({studentId,amountPerSession:250000}));expect(response.status).toBe(200);expect(mocks.upsert).toHaveBeenCalledWith(expect.objectContaining({student_id:studentId,amount_per_session:250000,updated_by:"admin-1",currency:"IDR"}),{onConflict:"student_id"});});
 it("rejects zero, fractional, string and excessive tariffs",async()=>{for(const amountPerSession of [0,1.5,"1000",1000000001]){const response=await PUT(request({studentId,amountPerSession}));expect(response.status).toBe(400);}expect(mocks.upsert).not.toHaveBeenCalled();});
 it("rejects cross-origin requests before authorization",async()=>{mocks.isSameOriginRequest.mockReturnValue(false);const response=await PUT(request({studentId,amountPerSession:1000}));expect(response.status).toBe(403);expect(mocks.requireAdmin).not.toHaveBeenCalled();});
 it("returns the authorization status without writing for non-admin users",async()=>{mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden",403));const response=await PUT(request({studentId,amountPerSession:1000}));expect(response.status).toBe(403);expect(mocks.upsert).not.toHaveBeenCalled();});
});
