import {describe,expect,it} from "vitest";
import {getBillingReconciliation} from "./billing-workspace";
describe("billing reconciliation is observational",()=>{
 it("flags legacy paid invoices without a paid timestamp or payment evidence",()=>expect(getBillingReconciliation("paid",100000,0,0,null)).toBe("paid_without_records"));
 it("accepts Admin-confirmed paid invoices with paid_at and no payment rows",()=>expect(getBillingReconciliation("paid",100000,0,0,"2026-12-05T00:00:00Z")).toBe("none"));
 it("flags paid invoices whose payment records are below the invoice total",()=>expect(getBillingReconciliation("paid",100000,50000,1)).toBe("paid_under_recorded"));
 it("flags payment totals greater than invoice value",()=>expect(getBillingReconciliation("paid",100000,120000,2)).toBe("overpaid"));
 it("flags fully recorded payments while invoice is not paid",()=>expect(getBillingReconciliation("sent",100000,100000,1)).toBe("fully_recorded_unpaid"));
 it("does not flag a normal partial payment on a sent invoice",()=>expect(getBillingReconciliation("sent",100000,50000,1)).toBe("none"));
 it("does not flag a draft invoice without payments",()=>expect(getBillingReconciliation("draft",100000,0,0)).toBe("none"));
});
