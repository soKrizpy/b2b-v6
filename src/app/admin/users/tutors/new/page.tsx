import Link from "next/link";
import {redirect} from "next/navigation";
import {AuthorizationError,requireAdmin} from "@/lib/auth/require-admin";
import TutorCreateForm from "./tutor-create-form";
export const dynamic="force-dynamic";
export default async function NewTutorPage(){
 try{await requireAdmin();}catch(error){if(error instanceof AuthorizationError)redirect("/admin/login");throw error;}
 return <main className="page mpin-page"><Link className="mpin-back-link" href="/admin/users/tutors">← Kembali ke daftar Tutor</Link><section className="mpin-card"><p className="mpin-eyebrow">BITS2BYTES · ADMIN</p><h1>Tambah Tutor</h1><p className="mpin-description">Buat akun Tutor dengan email dan password awal. Password dienkripsi dan hanya dapat dilihat atau diubah oleh Admin.</p><TutorCreateForm/></section></main>;
}
