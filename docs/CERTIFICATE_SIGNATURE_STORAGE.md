# Certificate signature storage

## Purpose

The Admin certificate signature is stored as one optional image in a private Supabase Storage bucket. This does not create a table or change `public.certificates`, certificate issuance, Final Boss RPC, Auth, or MPIN.

## Provisioning

Apply the additive migration:

`supabase/migrations/20261231190000_certificate_signature_storage.sql`

The migration creates bucket `b2b-certificate-assets` as private, limits objects to 1 MiB, and allows only `image/png` and `image/webp`. It adds a Storage object policy for `service_role` only. It does not create or alter application tables. Do not create the bucket manually if the migration has already run.

The migration is committed on `preview` and must be applied through the project's approved Supabase migration workflow before first upload. It is not applied automatically by the application or by Vercel deployment.

## Application access

- The Admin panel is rendered only after `requireAdmin()`.
- GET/POST/DELETE on `/api/admin/certificate-signature` re-check Admin authorization. Mutating requests also require same-origin.
- Upload accepts only PNG/WebP with matching file signatures and a maximum size of 1 MiB. SVG, HTML, and other formats are rejected.
- Storage remains private. Server routes create short-lived signed URLs for authorized Admin preview/print pages.
- Only the existing server-side Supabase key is used; no new secret or environment variable is required.
- The browser never receives service-role credentials and has no Storage write policy.

## Free Tier

The single image is capped at 1 MiB and uses existing Supabase Storage, without an extra database table or paid service. Supabase/Vercel quota and current project plan still apply; this design does not guarantee unlimited storage or bandwidth.
