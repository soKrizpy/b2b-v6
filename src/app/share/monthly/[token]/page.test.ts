import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  notFound: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  createSupabaseAdminClient: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  notFound: mocks.notFound,
}));
vi.mock("@/lib/supabase/admin", () => ({
  createSupabaseAdminClient: mocks.createSupabaseAdminClient,
}));

import { createInvoiceShareToken, hashInvoiceShareToken } from "@/lib/billing/invoice-share-token";
import SharedMonthlyReportPage from "./page";

const INVOICE_ID = "10000000-0000-4000-8000-000000000001";
const STUDENT_ID = "20000000-0000-4000-8000-000000000002";

type DbFixtures = {
  activeLink: { token_hash: string; expires_at: string } | null;
  invoice: Record<string, unknown> | null;
  evaluation: Record<string, unknown> | null;
  student: Record<string, unknown> | null;
  items: Array<Record<string, unknown>>;
  meetings: Array<Record<string, unknown>>;
  sessionReports: Array<Record<string, unknown>>;
};

function makeAdminClient(fixtures: DbFixtures) {
  return {
    from: vi.fn((table: string) => {
      const state: { eqs: Array<[string, unknown]>; gts: Array<[string, unknown]> } = {
        eqs: [],
        gts: [],
      };
      const chain: any = {
        select: vi.fn(() => chain),
        eq: vi.fn((col: string, val: unknown) => {
          state.eqs.push([col, val]);
          return chain;
        }),
        in: vi.fn(() => chain),
        is: vi.fn(() => chain),
        gte: vi.fn(() => chain),
        lt: vi.fn(() => chain),
        gt: vi.fn((col: string, val: unknown) => {
          state.gts.push([col, val]);
          return chain;
        }),
        order: vi.fn(() => chain),
        limit: vi.fn(async () => {
          if (table === "invoice_items") return { data: fixtures.items, error: null };
          if (table === "meetings") return { data: fixtures.meetings, error: null };
          if (table === "stage3_test_session_reports" || table === "session_reports") {
            return { data: fixtures.sessionReports, error: null };
          }
          return { data: [], error: null };
        }),
        maybeSingle: vi.fn(async () => {
          if (table === "invoice_share_links") {
            const hashFilter = state.eqs.find(([c]) => c === "token_hash")?.[1];
            const gtFilter = state.gts.find(([c]) => c === "expires_at")?.[1];
            if (!fixtures.activeLink) return { data: null, error: null };
            if (hashFilter !== fixtures.activeLink.token_hash) return { data: null, error: null };
            if (typeof gtFilter === "string" && fixtures.activeLink.expires_at <= gtFilter) {
              return { data: null, error: null };
            }
            return { data: fixtures.activeLink, error: null };
          }
          if (table === "invoices") return { data: fixtures.invoice, error: null };
          if (table === "monthly_evaluations") {
            const statusFilter = state.eqs.find(([c]) => c === "status")?.[1];
            if (!fixtures.evaluation || statusFilter !== "published") return { data: null, error: null };
            return { data: fixtures.evaluation, error: null };
          }
          if (table === "students") return { data: fixtures.student, error: null };
          return { data: null, error: null };
        }),
      };
      return chain;
    }),
  };
}

function baseFixtures(token: string): DbFixtures {
  return {
    activeLink: {
      token_hash: hashInvoiceShareToken(token),
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    invoice: {
      id: INVOICE_ID,
      student_id: STUDENT_ID,
      month_year: "2026-12",
      total_meetings: 4,
      attended_meetings: 4,
      price_per_meeting: 150000,
      total_amount: 600000,
      status: "sent",
      issued_at: "2026-12-01T00:00:00Z",
      paid_at: null,
    },
    evaluation: {
      period: "2026-12",
      rating: "Baik",
      summary: "Perkembangan belajar sangat stabil bulan ini.",
      strengths: "Mandiri dalam membuat logika blok.",
      next_goals: "Mencoba proyek animasi interaktif.",
      published_at: "2026-12-02T00:00:00Z",
    },
    student: { full_name: "Budi Santoso" },
    items: [
      { description: "Sesi Scratch 1", session_date: "2026-12-01T09:00:00Z", amount: 150000 },
    ],
    meetings: [],
    sessionReports: [],
  };
}

const originalSecret = process.env.INVOICE_SHARE_SECRET;

beforeEach(() => {
  vi.clearAllMocks();
  process.env.INVOICE_SHARE_SECRET = "test-invoice-share-secret-at-least-32-chars";
});

afterEach(() => {
  if (originalSecret === undefined) delete process.env.INVOICE_SHARE_SECRET;
  else process.env.INVOICE_SHARE_SECRET = originalSecret;
});

describe("/share/monthly/[token] public verification", () => {
  it("renders published monthly evaluation and invoice publicly for an active valid token", async () => {
    const token = createInvoiceShareToken(INVOICE_ID);
    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient(baseFixtures(token)));

    const html = renderToStaticMarkup(
      await SharedMonthlyReportPage({ params: Promise.resolve({ token }) })
    );
    expect(html).toContain("Progress Report");
    expect(html).toContain("Budi Santoso");
    expect(html).toContain("Perkembangan belajar sangat stabil bulan ini.");
    expect(html).toContain("Invoice 2026-12");
    expect(html).toContain("Menunggu Pembayaran");
  });

  it("rejects expired tokens (expired signature exp or expired DB expires_at)", async () => {
    const expiredToken = createInvoiceShareToken(INVOICE_ID, Date.now() - 120_000, 60);
    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient(baseFixtures(expiredToken)));
    await expect(
      SharedMonthlyReportPage({ params: Promise.resolve({ token: expiredToken }) })
    ).rejects.toThrow("NOT_FOUND");
    expect(mocks.createSupabaseAdminClient).not.toHaveBeenCalled();

    const validSigToken = createInvoiceShareToken(INVOICE_ID);
    const expiredDbFixtures = baseFixtures(validSigToken);
    expiredDbFixtures.activeLink = {
      token_hash: hashInvoiceShareToken(validSigToken),
      expires_at: new Date(Date.now() - 60_000).toISOString(),
    };
    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient(expiredDbFixtures));
    await expect(
      SharedMonthlyReportPage({ params: Promise.resolve({ token: validSigToken }) })
    ).rejects.toThrow("NOT_FOUND");
  });

  it("rejects revoked links and invalidated old links after re-issue", async () => {
    const oldToken = createInvoiceShareToken(INVOICE_ID);

    // 1. Revoked link: DB row removed from invoice_share_links
    const revokedFixtures = baseFixtures(oldToken);
    revokedFixtures.activeLink = null;
    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient(revokedFixtures));
    await expect(
      SharedMonthlyReportPage({ params: Promise.resolve({ token: oldToken }) })
    ).rejects.toThrow("NOT_FOUND");

    // 2. Re-issued link: DB stores new token hash; old token must be rejected while new token works
    const newToken = createInvoiceShareToken(INVOICE_ID, Date.now() + 5000);
    const reissuedFixtures = baseFixtures(newToken);
    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient(reissuedFixtures));
    await expect(
      SharedMonthlyReportPage({ params: Promise.resolve({ token: oldToken }) })
    ).rejects.toThrow("NOT_FOUND");

    const newHtml = renderToStaticMarkup(
      await SharedMonthlyReportPage({ params: Promise.resolve({ token: newToken }) })
    );
    expect(newHtml).toContain("Progress Report");
  });

  it("rejects unpublished draft monthly reports (only published monthly_evaluations allowed)", async () => {
    const token = createInvoiceShareToken(INVOICE_ID);
    const draftOnlyFixtures = baseFixtures(token);
    draftOnlyFixtures.evaluation = null;
    mocks.createSupabaseAdminClient.mockReturnValue(makeAdminClient(draftOnlyFixtures));
    await expect(
      SharedMonthlyReportPage({ params: Promise.resolve({ token }) })
    ).rejects.toThrow("NOT_FOUND");
  });
});
