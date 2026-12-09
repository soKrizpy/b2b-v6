import {beforeEach,describe,expect,it,vi} from "vitest";
import {AuthorizationError} from "@/lib/auth/require-admin";
const mocks=vi.hoisted(()=>({requireAdmin:vi.fn(),getBillingTariffs:vi.fn(),redirect:vi.fn((path:string)=>{throw new Error("REDIRECT:"+path);})}));
vi.mock("@/lib/auth/require-admin",async importOriginal=>({...await importOriginal<typeof import("@/lib/auth/require-admin")>(),requireAdmin:mocks.requireAdmin}));
vi.mock("@/lib/admin/billing-tariffs",()=>({getBillingTariffs:mocks.getBillingTariffs}));
vi.mock("next/navigation",()=>({redirect:mocks.redirect}));
vi.mock("next/link",()=>({default:"a"}));
vi.mock("./tariff-manager",()=>({default:()=>null}));
vi.mock("@/components/session-logout-button",()=>({default:()=>null}));
import Page from "./page";
beforeEach(()=>{vi.clearAllMocks();mocks.requireAdmin.mockResolvedValue({user:{id:"admin"}});mocks.getBillingTariffs.mockResolvedValue([{studentId:"student-1",studentName:"Joni",amountPerSession:null,updatedAt:null}]);});
describe("Admin billing tariffs page",()=>{
 it.each([401,403])("redirects unauthorized Admin status %i before reading tariffs",async status=>{mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden",status as 401|403));await expect(Page()).rejects.toThrow("REDIRECT:/admin/login");expect(mocks.getBillingTariffs).not.toHaveBeenCalled();});
 it("loads tariff rows only after Admin authorization",async()=>{await expect(Page()).resolves.toBeTruthy();expect(mocks.getBillingTariffs).toHaveBeenCalledOnce();});
});
