// Maps Quiz submit RPC failures to safe, actionable HTTP responses.
// Server remains authoritative: nothing here weakens validation or grants access.
export type QuizSubmitErrorResponse = {
  status: number;
  error: string;
  reload: boolean;
};

export function mapQuizSubmitRpcError(message: string): QuizSubmitErrorResponse {
  if (/Maximum of two Quiz attempts/i.test(message)) {
    return { status: 409, error: "Kesempatan Quiz sudah habis.", reload: true };
  }
  if (/Tutor report|Main project|Topic has not been released|Topic is not published/i.test(message)) {
    return {
      status: 409,
      error: "Syarat Quiz belum terpenuhi. Periksa pengumpulan proyek dan laporan tutor.",
      reload: true,
    };
  }
  // Raised when the attempt's progress is already completed (for example after a
  // successful submit whose response was lost) or when answers are not sequential.
  // Attempts are never duplicated; the client must reload to show the saved state.
  if (/All five Quiz questions must be answered sequentially/i.test(message)) {
    return {
      status: 409,
      error: "Jawaban Quiz untuk percobaan ini sudah diproses atau belum lengkap. Muat ulang halaman untuk melihat hasil terbaru.",
      reload: true,
    };
  }
  return { status: 503, error: "Jawaban Quiz belum dapat disimpan.", reload: true };
}
