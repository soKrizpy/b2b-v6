import type { ReactNode } from "react";

type ScratchCategory =
  | "motion" | "looks" | "sound" | "events" | "control"
  | "sensing" | "operators" | "variables" | "my-blocks" | "pen";

const COMMANDS: Array<{ category: ScratchCategory; pattern: RegExp }> = [
  { category: "events", pattern: /^(?:ketika bendera hijau diklik|when green flag clicked|when .* key pressed|ketika tombol .* ditekan|ketika menerima|when i receive|broadcast|siarkan|kirim pesan)/i },
  { category: "control", pattern: /^(?:wait until|wait|repeat until|repeat|forever|if .* then|if|else|stop|create clone|delete this clone|tunggu sampai|tunggu|ulangi sampai|ulangi|selamanya|jika .* maka|jika|berhenti|buat clone|hapus clone)/i },
  { category: "motion", pattern: /^(?:move|turn|go to|glide|point in direction|change [xy]|set [xy]|if on edge|gerak|putar|pergi ke|meluncur|arah(?:kan)? ke|ubah [xy]|atur [xy]|pantulkan)/i },
  { category: "looks", pattern: /^(?:say|think|show|hide|switch costume|next costume|switch backdrop|change size|set size|change .* effect|clear graphic effects|katakan|pikirkan|tampilkan|sembunyikan|ganti kostum|kostum berikutnya|ganti latar|ubah ukuran|atur ukuran|hapus efek grafis)/i },
  { category: "sound", pattern: /^(?:play sound|start sound|stop all sounds|change volume|set volume|mainkan suara|mulai suara|hentikan semua suara|ubah volume|atur volume)/i },
  { category: "sensing", pattern: /^(?:touching|ask|answer|key .* pressed|mouse [xy]|timer|reset timer|distance to|menyentuh|tanya|jawaban|tombol .* ditekan|posisi mouse|atur ulang timer|jarak ke)/i },
  { category: "operators", pattern: /^(?:pick random|join|letter .* of|length of|contains|round|lebih besar dari|lebih kecil dari|sama dengan|pilih acak|gabungkan|huruf .* dari|panjang dari|memuat|bulatkan|[+−*/])/i },
  { category: "variables", pattern: /^(?:set \[.*?\] to|change \[.*?\] by|show variable|hide variable|atur \[.*?\] ke|ubah \[.*?\] sebesar|tampilkan variabel|sembunyikan variabel)/i },
  { category: "my-blocks", pattern: /^(?:define|definisikan|blok saya)/i },
  { category: "pen", pattern: /^(?:pen down|pen up|erase all|stamp|turunkan pena|angkat pena|hapus semua gambar|cap)/i },
];

function renderLine(line: string, key: number): ReactNode {
  const context = line.match(/^\s*(Sprite|Objek|Karakter)\s+(.+?):\s*$/i);
  if (context) {
    return (
      <span className="scratch-code-context" data-scratch-context={context[1].toLowerCase()}>
        <span className="scratch-code-context-type">{context[1]}</span>
        <span className="scratch-code-context-name">{context[2]}</span>
      </span>
    );
  }

  const indent = line.match(/^\s*/)?.[0] ?? "";
  const body = line.slice(indent.length);
  if (!body) return line;
  // Closing markers are editor notation, not Scratch instructions. Hide them from students.
  if (/^(?:akhir|end)$/i.test(body)) return null;

  const command = COMMANDS.find(({ pattern }) => pattern.test(body));
  if (!command) return line;
  const match = body.match(command.pattern);
  if (!match?.[0]) return line;

  // Color command syntax across the full line, including modifiers after inputs.
  // Bracketed text, parenthesized values, and standalone numbers remain neutral.
  const parts = body.split(/(\[[^\]]*\]|\([^)]*\)|\b\d+(?:\.\d+)?\b|\b(?:kali|detik|langkah|derajat)\b)/gi);
  return (
    <>
      {indent}
      {parts.map((part, index) => {
        if (!part) return null;
        if (/^(?:\[[^\]]*\]|\([^)]*\)|\d+(?:\.\d+)?|kali|detik|langkah|derajat)$/i.test(part)) {
          return <span className="scratch-code-value" key={key + "-value-" + index}>{part}</span>;
        }
        return (
          <span
            className={"scratch-code-command scratch-code-command--" + command.category}
            data-scratch-category={command.category}
            key={key + "-" + index}
          >
            {part}
          </span>
        );
      })}
    </>
  );
}

export default function ScratchCodeHighlight({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <>
      {lines.map((line, index) => (
        <span className="scratch-code-line" key={index}>
          {renderLine(line, index)}
          {index < lines.length - 1 ? "\n" : ""}
        </span>
      ))}
    </>
  );
}
