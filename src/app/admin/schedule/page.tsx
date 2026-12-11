import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import { getAdminScheduleCalendar } from "@/lib/admin/schedule-calendar";
import ScheduleCalendar from "./schedule-calendar";
export const dynamic="force-dynamic";
export default async function AdminSchedulePage({searchParams}:{searchParams:Promise<{month?:string;edit?:string}>}){
 try{await requireAdmin();}catch(error){if(error instanceof AuthorizationError)redirect("/admin/login");throw error;}
 const params=await searchParams;
 const current=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit"}).format(new Date());
 const month=/^\d{4}-(0[1-9]|1[0-2])$/.test(params.month??"")?params.month!:current;
 const data=await getAdminScheduleCalendar(month);
 return <main className="page admin-operations"><header className="admin-operations-header"><div><p className="mpin-eyebrow">BITS2BYTES · ADMIN WORKSPACE</p><h1>Jadwal</h1><p>Kalender kelas, Tutor, dan siswa. Perubahan hanya berlaku untuk sesi yang masih terjadwal.</p></div></header><ScheduleCalendar month={month} initialEditId={params.edit} {...data}/></main>;
}
