import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthorizationError, requireAdmin } from "@/lib/auth/require-admin";
import StudentCreateForm from "./student-create-form";
export const dynamic="force-dynamic";
export default async function NewStudentPage(){
 try{await requireAdmin();}catch(error){if(error instanceof AuthorizationError)redirect("/admin/login");throw error;}
 return <main className="page mpin-page"><Link className="mpin-back-link" href="/admin/students">← Kembali ke daftar siswa</Link><section className="mpin-card"><p className="mpin-eyebrow">BITS2BYTES · ADMIN</p><h1>Tambah Siswa</h1><p className="mpin-description">Buat akun Siswa baru. MPIN akan dienkripsi sebelum disimpan dan hanya dapat dilihat atau diubah oleh Admin.</p><StudentCreateForm/></section></main>;
}
