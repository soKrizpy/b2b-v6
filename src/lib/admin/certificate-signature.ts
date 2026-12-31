import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const CERTIFICATE_SIGNATURE_BUCKET = "b2b-certificate-assets";
export const CERTIFICATE_SIGNATURE_PATHS = [
  "admin-signature.png",
  "admin-signature.webp",
] as const;

export async function getAdminCertificateSignatureUrl(): Promise<string | null> {
  const admin = createSupabaseAdminClient();
  for (const path of CERTIFICATE_SIGNATURE_PATHS) {
    const { data, error } = await admin.storage
      .from(CERTIFICATE_SIGNATURE_BUCKET)
      .createSignedUrl(path, 60 * 60);
    if (!error && data?.signedUrl) return data.signedUrl;
  }
  return null;
}
