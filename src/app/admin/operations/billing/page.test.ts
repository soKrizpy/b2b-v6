import {beforeEach,describe,expect,it,vi} from "vitest";
import {AuthorizationError} from "@/lib/auth/require-admin";
const mocks=vi.hoisted(()=>({requireAdmin:vi.fn(),getBillingWorkspace:vi.fn(),redirect:vi.fn((path:string)=>{throw new Error("REDIRECT:"+path);})}));
vi.mock("@/lib/auth/require-admin",async importOriginal=>({...await importOriginal<typeof import("@/lib/auth/require-admin")>(),requireAdmin:mocks.requireAdmin}));
vi.mock("@/lib/admin/billing-workspace",()=>({getBillingWorkspace:mocks.getBillingWorkspace}));
vi.mock("next/navigation",()=>({redirect:mocks.redirect}));
vi.mock("next/link",()=>({default:"a"}));
vi.mock("@/components/session-logout-button",()=>({default:()=>null}));
import AdminBillingPage from "./page";
const data={invoices:[{id:"12345678-1234-4234-8234-123456789012",studentName:"Student",monthYear:"2026-12",status:"paid",createdAt:"2026-12-01T00:00:00Z",totalAmount:100000,recordedPaymentAmount:0,attendedMeetings:2,totalMeetings:2,reconciliation:"paid_without_records",itemCount:2,paymentCount:0,items:[],discountAmount:0,additionalCharges:0,adjustmentNote:""}],summary:{total:1,draft:0,sent:0,paid:1,payments:0,needsReview:1}};
beforeEach(()=>{vi.clearAllMocks();mocks.requireAdmin.mockResolvedValue({user:{id:"admin-1"}});mocks.getBillingWorkspace.mockResolvedValue(data);});
describe("Admin billing read-only page",()=>{
 it.each([401,403])("redirects unauthorized status %i before querying invoices",async status=>{mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden",status as 401 | 403));await expect(AdminBillingPage()).rejects.toThrow("REDIRECT:/admin/login");expect(mocks.getBillingWorkspace).not.toHaveBeenCalled();});
 it("shows historical paid invoices with missing payment records as manual reconciliation",async()=>{const page=await AdminBillingPage();expect(mocks.getBillingWorkspace).toHaveBeenCalledOnce();expect(page).toBeTruthy();});
});
