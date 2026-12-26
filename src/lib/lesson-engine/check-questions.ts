export type CheckOption = { id: "A" | "B"; label: string };
export type TopicCheckQuestion = {
  question: string;
  options: [CheckOption, CheckOption];
  correctOption: "A" | "B";
  correctFeedback: string;
  incorrectFeedback: string;
};

// One age-appropriate formative question per published Scratch Beginner topic.
// Separate from the five-question, four-option formal Quiz.
export const TOPIC_CHECK_QUESTIONS: TopicCheckQuestion[] = [
  { question: "Tombol apa yang digunakan untuk menjalankan proyek Scratch?", options: [{ id: "A", label: "Bendera hijau" }, { id: "B", label: "Tombol stop merah" }], correctOption: "A", correctFeedback: "Betul! Bendera hijau menjalankan skrip yang memakai pemicu bendera hijau.", incorrectFeedback: "Belum tepat. Tombol stop merah menghentikan proyek. Bendera hijau digunakan untuk menjalankannya." },
  { question: "Apa yang dilakukan blok go to x: (100) y: (50)?", options: [{ id: "A", label: "Mengubah warna sprite" }, { id: "B", label: "Memindahkan sprite ke posisi x 100 dan y 50" }], correctOption: "B", correctFeedback: "Betul! Blok go to x y memindahkan sprite langsung ke posisi yang ditulis.", incorrectFeedback: "Coba ingat koordinat panggung. Blok go to x y mengatur posisi sprite, bukan warnanya." },
  { question: "Kapan skrip when key [space] pressed mulai berjalan?", options: [{ id: "A", label: "Saat tombol spasi ditekan" }, { id: "B", label: "Saat proyek disimpan" }], correctOption: "A", correctFeedback: "Betul! Pemicu ini menjalankan skrip ketika tombol spasi ditekan.", incorrectFeedback: "Belum tepat. Nama pemicunya memberi petunjuk: skrip berjalan saat tombol spasi ditekan." },
  { question: "Apa arti backdrop di Scratch?", options: [{ id: "A", label: "Kostum milik sprite" }, { id: "B", label: "Gambar latar panggung" }], correctOption: "B", correctFeedback: "Betul! Backdrop adalah gambar latar pada panggung.", incorrectFeedback: "Coba bedakan kostum dan backdrop. Backdrop adalah gambar latar panggung." },
  { question: "Apa fungsi blok repeat (10)?", options: [{ id: "A", label: "Mengulang blok di dalamnya sebanyak 10 kali" }, { id: "B", label: "Menghapus semua sprite" }], correctOption: "A", correctFeedback: "Betul! Repeat mengulang perintah di dalamnya sesuai jumlah yang ditentukan.", incorrectFeedback: "Belum tepat. Repeat berarti mengulang perintah, bukan menghapus sprite." },
  { question: "Apa yang diperiksa oleh blok if touching [Bola]?", options: [{ id: "A", label: "Apakah sprite sedang menyentuh Bola" }, { id: "B", label: "Apakah suara sedang diputar" }], correctOption: "A", correctFeedback: "Betul! Blok sensing itu memeriksa apakah sprite menyentuh Bola.", incorrectFeedback: "Coba perhatikan kata touching. Blok itu memeriksa sentuhan dengan objek." },
  { question: "Untuk apa variabel Skor digunakan dalam permainan?", options: [{ id: "A", label: "Mengganti gambar latar" }, { id: "B", label: "Menyimpan angka nilai yang didapat pemain" }], correctOption: "B", correctFeedback: "Betul! Variabel Skor menyimpan angka nilai pemain.", incorrectFeedback: "Belum tepat. Variabel menyimpan nilai, misalnya jumlah skor pemain." },
  { question: "Apa fungsi pick random (1) to (10)?", options: [{ id: "A", label: "Memilih angka secara acak dari 1 sampai 10" }, { id: "B", label: "Selalu memilih angka 1" }], correctOption: "A", correctFeedback: "Betul! Pick random memilih angka secara acak dalam rentang yang ditentukan.", incorrectFeedback: "Belum tepat. Kata random berarti hasilnya dipilih secara acak." },
  { question: "Apa kegunaan broadcast di Scratch?", options: [{ id: "A", label: "Menghapus pesan dari semua sprite" }, { id: "B", label: "Mengirim pesan agar sprite lain bisa merespons" }], correctOption: "B", correctFeedback: "Betul! Broadcast mengirim pesan yang bisa ditangkap oleh skrip sprite lain.", incorrectFeedback: "Coba ingat fungsi pesan. Broadcast mengirim pesan kepada skrip lain yang menunggunya." },
  { question: "Apa yang dibuat oleh blok create clone of myself?", options: [{ id: "A", label: "Salinan dari sprite yang sedang menjalankan blok" }, { id: "B", label: "Latar panggung yang baru" }], correctOption: "A", correctFeedback: "Betul! Clone adalah salinan sprite yang bisa memiliki perilakunya sendiri.", incorrectFeedback: "Belum tepat. Clone berarti salinan dari sprite, bukan latar panggung." },
  { question: "Jika skrip tidak berjalan, apa langkah awal yang baik?", options: [{ id: "A", label: "Hapus semua blok dan mulai dari nol" }, { id: "B", label: "Periksa pemicu dan sambungan blok" }], correctOption: "B", correctFeedback: "Betul! Periksa pemicu dan pastikan blok tersambung dengan benar.", incorrectFeedback: "Belum tepat. Saat debugging, periksa pemicu dan sambungan blok satu per satu." },
  { question: "Apa yang sebaiknya dilakukan sebelum mulai membuat game?", options: [{ id: "A", label: "Menulis aturan dan tujuan permainan" }, { id: "B", label: "Menambahkan semua efek sekaligus" }], correctOption: "A", correctFeedback: "Betul! Aturan dan tujuan membantu kita tahu game seperti apa yang akan dibuat.", incorrectFeedback: "Belum tepat. Rencanakan aturan dan tujuan dulu agar proses membuat game lebih terarah." },
  { question: "Dalam contoh topik ini, kapan permainan menampilkan Game Over?", options: [{ id: "A", label: "Saat pemain mendapat satu poin" }, { id: "B", label: "Saat Time atau Lives mencapai 0" }], correctOption: "B", correctFeedback: "Betul! Game Over muncul ketika waktu habis atau nyawa mencapai nol.", incorrectFeedback: "Belum tepat. Perhatikan dua batas permainan: waktu dan nyawa." },
  { question: "Apa yang dicatat oleh variabel Level?", options: [{ id: "A", label: "Tahap atau level permainan pemain" }, { id: "B", label: "Nama backdrop yang dipakai" }], correctOption: "A", correctFeedback: "Betul! Variabel Level menyimpan tahap permainan, misalnya Level 1 atau Level 2.", incorrectFeedback: "Belum tepat. Level menunjukkan tahap permainan yang sedang dimainkan." },
  { question: "Apa yang dilakukan saat playtesting?", options: [{ id: "A", label: "Pembuat menjelaskan semua langkah kepada pemain" }, { id: "B", label: "Meminta orang lain mencoba game sambil kita mengamati" }], correctOption: "B", correctFeedback: "Betul! Saat playtesting, amati orang lain mencoba game tanpa banyak memberi petunjuk.", incorrectFeedback: "Belum tepat. Dalam playtesting, pemain mencoba sendiri dan pembuat mengamati." },
  { question: "Bagaimana cara yang baik memulai proyek akhir?", options: [{ id: "A", label: "Membuat versi dasar dulu, lalu menambah fitur satu per satu" }, { id: "B", label: "Menambahkan semua fitur sekaligus" }], correctOption: "A", correctFeedback: "Betul! Mulai dari versi sederhana yang berjalan, lalu kembangkan sedikit demi sedikit.", incorrectFeedback: "Belum tepat. Bangun versi dasar yang berjalan dulu, kemudian tambahkan fitur satu per satu." },
];

function parseAuthoredTopicCheck(value: unknown): TopicCheckQuestion | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (typeof input.question !== "string" || !input.question.trim()) return null;
  if (!Array.isArray(input.options) || input.options.length !== 2) return null;
  const options = input.options.map((option) => {
    if (!option || typeof option !== "object" || Array.isArray(option)) return null;
    const item = option as Record<string, unknown>;
    if ((item.id !== "A" && item.id !== "B") || typeof item.label !== "string" || !item.label.trim()) return null;
    return { id: item.id, label: item.label };
  });
  if (!options[0] || !options[1] || options[0].id !== "A" || options[1].id !== "B") return null;
  if (input.correctOption !== "A" && input.correctOption !== "B") return null;
  if (typeof input.correctFeedback !== "string" || !input.correctFeedback.trim()) return null;
  if (typeof input.incorrectFeedback !== "string" || !input.incorrectFeedback.trim()) return null;
  return {
    question: input.question.trim(),
    options: options as [CheckOption, CheckOption],
    correctOption: input.correctOption,
    correctFeedback: input.correctFeedback.trim(),
    incorrectFeedback: input.incorrectFeedback.trim(),
  };
}

/** Prefer module-authored checks; use the index-based legacy list only for Scratch Beginner. */
export function getTopicCheckQuestion(
  topicOrderIndex: number,
  authoredCheck?: unknown,
  allowLegacyScratchFallback = true,
): TopicCheckQuestion | null {
  const authored = parseAuthoredTopicCheck(authoredCheck);
  if (authored) return authored;
  if (!allowLegacyScratchFallback) return null;
  return Number.isInteger(topicOrderIndex) && topicOrderIndex >= 0
    ? TOPIC_CHECK_QUESTIONS[topicOrderIndex] ?? null
    : null;
}
