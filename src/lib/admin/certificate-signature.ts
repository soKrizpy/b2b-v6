import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const CERTIFICATE_SIGNATURE_BUCKET = "b2b-certificate-assets";
export const CERTIFICATE_SIGNATURE_PATH = "admin-signature";

export async function getAdminCertificateSignatureUrl(): Promise<string | null> {
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin.storage
    .from(CERTIFICATE_SIGNATURE_BUCKET)
    .createSignedUrl(CERTIFICATE_SIGNATURE_PATH, 60 * 60);
  return !error && data?.signedUrl ? data.signedUrl : null;
}
