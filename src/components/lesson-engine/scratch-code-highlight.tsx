"use client";

import type { ReactNode } from "react";

type ScratchCategory =
  | "motion" | "looks" | "sound" | "events" | "control"
  | "sensing" | "operators" | "variables" | "my-blocks" | "pen";

const COMMANDS: Array<{ category: ScratchCategory; pattern: RegExp }> = [
  { category: "events", pattern: /^(?:when\b|ketika\b|saat menerima\b|broadcast\b|siarkan\b|kirim pesan\b)/i },
  { category: "control", pattern: /^(?:wait\b|repeat\b|forever\b|if\b|else\b|stop\b|create clone\b|delete this clone\b|tunggu\b|ulangi\b|selamanya\b|jika\b|berhenti\b|buat clone\b|hapus clone\b)/i },
  { category: "motion", pattern: /^(?:move\b|turn\b|go to\b|glide\b|point in direction\b|change [xy]\b|set [xy]\b|if on edge\b|gerak\b|putar\b|pergi ke\b|meluncur\b|arah(?:kan)? ke\b|ubah [xy]\b|atur [xy]\b|pantulkan\b)/i },
  { category: "looks", pattern: /^(?:say\b|think\b|show\b|hide\b|switch costume\b|next costume\b|switch backdrop\b|change size\b|set size\b|change .* effect\b|clear graphic effects\b|katakan\b|pikirkan\b|tampilkan\b|sembunyikan\b|ganti kostum\b|kostum berikutnya\b|ganti latar\b|ubah ukuran\b|atur ukuran\b|hapus efek grafis\b)/i },
  { category: "sound", pattern: /^(?:play sound\b|start sound\b|stop all sounds\b|change volume\b|set volume\b|mainkan suara\b|mulai suara\b|hentikan semua suara\b|ubah volume\b|atur volume\b)/i },
  { category: "sensing", pattern: /^(?:touching\b|ask\b|answer\b|key .* pressed\b|mouse [xy]\b|timer\b|reset timer\b|distance to\b|menyentuh\b|tanya\b|jawaban\b|tombol .* ditekan\b|posisi mouse\b|atur ulang timer\b|jarak ke\b)/i },
  { category: "operators", pattern: /^(?:pick random\b|join\b|letter .* of\b|length of\b|contains\b|round\b|\+\s|−\s|-\s|\*\s|\/\s|lebih besar dari\b|lebih kecil dari\b|sama dengan\b|pilih acak\b|gabungkan\b|huruf .* dari\b|panjang dari\b|memuat\b|bulatkan\b)/i },
  { category: "variables", pattern: /^(?:set \[.*?\] to\b|change \[.*?\] by\b|show variable\b|hide variable\b|atur \[.*?\] ke\b|ubah \[.*?\] sebesar\b|tampilkan variabel\b|sembunyikan variabel\b)/i },
  { category: "my-blocks", pattern: /^(?:define\b|definisikan\b|blok saya\b)/i },
  { category: "pen", pattern: /^(?:pen down\b|pen up\b|erase all\b|stamp\b|turunkan pena\b|angkat pena\b|hapus semua gambar\b|cap\b)/i },
];

function highlightLine(line: string, key: number): ReactNode {
  const indent = line.match(/^\s*/)?.[0] ?? "";
  const body = line.slice(indent.length);
  if (!body) return line;
  const command = COMMANDS.find(({ pattern }) => pattern.test(body));
  if (!command) return line;
  const match = body.match(command.pattern);
  if (!match?.[0]) return line;
  return (
    <>
      {indent}
      <span className={`scratch-code-command scratch-code-command--${command.category}`} data-scratch-category={command.category} key={key}>
        {match[0]}
      </span>
      {body.slice(match[0].length)}
    </>
  );
}

export default function ScratchCodeHighlight({ code }: { code: string }) {
  return (
    <>
      {code.split("\n").map((line, index) => (
        <span className="scratch-code-line" key={index}>
          {highlightLine(line, index)}
          {index < code.split("\n").length - 1 ? "\n" : ""}
        </span>
      ))}
    </>
  );
}
