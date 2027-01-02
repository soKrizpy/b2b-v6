import {beforeEach,describe,expect,it,vi} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {AuthorizationError} from "@/lib/auth/require-admin";
const mocks=vi.hoisted(()=>({requireAdmin:vi.fn(),getBillingWorkspace:vi.fn(),redirect:vi.fn((path:string)=>{throw new Error("REDIRECT:"+path);})}));
vi.mock("@/lib/auth/require-admin",async importOriginal=>({...await importOriginal<typeof import("@/lib/auth/require-admin")>(),requireAdmin:mocks.requireAdmin}));
vi.mock("@/lib/admin/billing-workspace",()=>({getBillingWorkspace:mocks.getBillingWorkspace}));
vi.mock("next/navigation",()=>({redirect:mocks.redirect,useRouter:()=>({refresh:vi.fn()})}));
vi.mock("next/link",()=>({default:"a"}));
vi.mock("@/components/session-logout-button",()=>({default:()=>null}));
import AdminBillingPage from "./page";
const invoice={id:"12345678-1234-4234-8234-123456789012",studentName:"Student",monthYear:"2026-12",status:"draft",createdAt:"2026-12-01T00:00:00Z",totalAmount:100000,recordedPaymentAmount:0,attendedMeetings:2,totalMeetings:2,reconciliation:"none",itemCount:2,paymentCount:0,items:[],discountAmount:0,additionalCharges:0,adjustmentNote:""};
const data={invoices:[invoice],summary:{total:1,draft:1,sent:0,paid:0,payments:0,needsReview:0}};
const emptyParams={searchParams:Promise.resolve({})};
beforeEach(()=>{vi.clearAllMocks();mocks.requireAdmin.mockResolvedValue({user:{id:"admin-1"}});mocks.getBillingWorkspace.mockResolvedValue(data);});
describe("Admin billing read-only page",()=>{
 it.each([401,403])("redirects unauthorized status %i before querying invoices",async status=>{mocks.requireAdmin.mockRejectedValue(new AuthorizationError("Forbidden",status as 401 | 403));await expect(AdminBillingPage(emptyParams)).rejects.toThrow("REDIRECT:/admin/login");expect(mocks.getBillingWorkspace).not.toHaveBeenCalled();});
 it("shows Draf consistently and exposes invoice search and status filters",async()=>{const page=await AdminBillingPage(emptyParams);const html=renderToStaticMarkup(page);expect(html).toContain("Draf");expect(html).toContain("Cari siswa / periode / ID");expect(html).toContain("Semua status");expect(html).not.toContain(">Draft<");});
 it("applies search and status filters before rendering the invoice list",async()=>{const page=await AdminBillingPage({searchParams:Promise.resolve({q:"tidak-ada"})});const html=renderToStaticMarkup(page);expect(html).toContain("Tidak ada invoice yang cocok");expect(html).not.toContain("Student</h2>");});
});
