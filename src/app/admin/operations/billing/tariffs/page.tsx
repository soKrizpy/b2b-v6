import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError,requireAdmin } from "@/lib/auth/require-admin";
import { getBillingTariffs } from "@/lib/admin/billing-tariffs";
import TariffManager from "./tariff-manager";
import SessionLogoutButton from "@/components/session-logout-button";
export const dynamic="force-dynamic";
export default async function AdminBillingTariffsPage() {
  try {await requireAdmin();} catch(error) {if(error instanceof AuthorizationError) redirect("/admin/login");throw error;}
  const rows=await getBillingTariffs();
  const configured=rows.filter(row=>row.amountPerSession!==null).length;
  return <main className="page admin-operations">
    <header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · OPERATIONS</p><h1>Tarif Siswa</h1><p>Admin menetapkan tarif per sesi untuk setiap siswa. Tarif hanya dipakai pada invoice baru.</p></div><div className="admin-operations-actions"><Link className="mpin-button mpin-button-secondary" href="/admin/operations/billing">Kembali ke Invoice</Link><SessionLogoutButton loginPath="/tutor/login"/></div></header>
    <section className="admin-operations-metrics"><article className="admin-operations-metric"><span>Total siswa</span><strong>{rows.length}</strong></article><article className="admin-operations-metric"><span>Tarif sudah diatur</span><strong>{configured}</strong></article><article className="admin-operations-metric"><span>Belum diatur</span><strong>{rows.length-configured}</strong></article></section>
    <p className="admin-operations-note">Perubahan tarif tidak mengubah invoice lama atau pembayaran yang sudah tercatat. Invoice baru tidak dapat dibuat untuk siswa yang belum memiliki tarif.</p>
    <TariffManager rows={rows}/>
  </main>;
}
