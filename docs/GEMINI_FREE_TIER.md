> **Provenance:** Preview-only setup notes were written for the v5 deployment. Verify the current v6 Vercel project, branch, and environment before applying them. Never copy secret values into this repository.

# Gemini API Free Tier — Monthly Progress Report

## Tujuan
Admin membuat draf Monthly Progress Report dari laporan sesi Tutor menggunakan Gemini API Free Tier. Tidak ada Paid Tier atau billing yang diperlukan selama model dan kuota Free Tier tersedia.

## Privasi — wajib dipahami
- Google menyatakan konten yang dikirim melalui Gemini API Free Tier dapat digunakan untuk meningkatkan produk Google. Jangan gunakan fitur ini bila kebijakan tersebut tidak dapat diterima.
- Nama siswa/Tutor dan ID akun tidak dimasukkan ke prompt; nama yang cocok di teks bebas disamarkan sebelum dikirim.
- Penyaringan nama tidak menjamin anonimisasi sempurna; narasi unik masih mungkin mengidentifikasi seseorang.
- API key hanya berada di server Vercel Preview, tidak pernah di browser atau repository.
- Interactions API memakai `store: false`; ini mengontrol penyimpanan state interaksi, bukan opt-out dari penggunaan data Free Tier untuk peningkatan produk.
- Hasil Gemini hanya draft. Admin wajib meninjau dan secara eksplisit menyimpan/mempublikasikan.

## Setup satu kali — Preview
1. Buat API key di Google AI Studio: https://aistudio.google.com/app/apikey
2. Vercel → project `bits2bytes` → Settings → Environment Variables:
   - Name: `GEMINI_API_KEY`
   - Value: API key dari AI Studio
   - Environment: **Preview saja**, jangan Production
   - Git branch: `preview` bila opsi tersedia
3. Opsional: `GEMINI_MODEL=gemini-3.8-flash` (default sudah sama).
4. Redeploy Preview setelah key ditambahkan.
5. Admin → Operasional → Monthly Progress Report → **Buat Draf dengan Gemini AI**.

## Batas dan kegagalan
- Free Tier memiliki batas kuota/rate dan model yang dapat berubah. HTTP 429 berarti tunggu lalu coba lagi.
- Bila API key belum tersedia, Admin tetap dapat menulis laporan manual.
- Jangan aktifkan billing/Paid Tier untuk mengatasi kuota tanpa persetujuan eksplisit.
- Jangan gunakan `NEXT_PUBLIC_*` untuk API key, dan jangan tempel key ke chat atau GitHub.
- Integrasi tidak mengubah Supabase schema/data, invoice, MPIN, atau akun.
