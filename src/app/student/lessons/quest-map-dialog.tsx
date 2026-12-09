"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { StudentEnrolledModule, EnrolledModuleTopic } from "@/lib/student/enrolled-modules";
import type { StudentQuestNode } from "@/lib/lesson-engine/quest-map";
import { BEGIN_TO_SCRATCH_MODULE_ID, BEGIN_TO_SCRATCH_TOTAL_TOPICS } from "@/lib/constants/curriculum";

const positions = [
  { x: 14, y: 12 }, { x: 43, y: 10 }, { x: 77, y: 15 }, { x: 86, y: 34 },
  { x: 63, y: 31 }, { x: 29, y: 38 }, { x: 13, y: 55 }, { x: 42, y: 57 },
  { x: 76, y: 53 }, { x: 86, y: 72 }, { x: 60, y: 70 }, { x: 28, y: 78 },
  { x: 13, y: 78 }, { x: 39, y: 80 }, { x: 71, y: 77 }, { x: 86, y: 78 },
] as const;

const labels: Record<EnrolledModuleTopic["state"], string> = {
  locked: "Terkunci", available: "Tersedia", in_progress: "Sedang dikerjakan", completed: "Selesai",
};

function IslandArtwork({ index }: { index: number }) {
  const biome = index % 8;
  const palettes = [
    { top:"#9BCB42", light:"#C4DC69", dark:"#6B9638", front:"#B86F3E", side:"#875033", detail:"#2F7544" },
    { top:"#D9B95D", light:"#F2D88A", dark:"#B88B42", front:"#D58A4B", side:"#9A593A", detail:"#3E8A48" },
    { top:"#B8BCA8", light:"#D9D9C4", dark:"#858D83", front:"#8C7660", side:"#5D5148", detail:"#526C68" },
    { top:"#63BDAF", light:"#9BE0D1", dark:"#368E91", front:"#4D9A91", side:"#316C70", detail:"#E4F5E8" },
    { top:"#D5B36D", light:"#F2D78E", dark:"#A8894D", front:"#C47A45", side:"#8B523A", detail:"#4F8D43" },
    { top:"#D9E5E7", light:"#F4FAF7", dark:"#A9C3CD", front:"#8CAAB5", side:"#647D8D", detail:"#477A87" },
    { top:"#A5B94A", light:"#D0D56A", dark:"#71833B", front:"#A95E3F", side:"#774333", detail:"#3E7041" },
    { top:"#A8B76A", light:"#D3D38B", dark:"#7C8C4D", front:"#9C704C", side:"#644B3B", detail:"#55734A" },
  ] as const;
  const p = palettes[biome];
  return <svg className="quest-island-art" viewBox="0 0 240 176" aria-hidden="true">
    <defs>
      <clipPath id={`quest-island-surface-${index}`}>
        <path d="M17 73 Q17 65 27 60 L111 17 Q120 12 130 17 L216 60 Q226 65 223 75 L128 126 Q120 131 110 126 L25 84 Q17 80 17 73Z"/>
      </clipPath>
    </defs>
    <ellipse cx="121" cy="151" rx="98" ry="14" fill="#164B5A" opacity=".24"/>
    <path d="M17 73 Q17 65 27 60 L111 17 Q120 12 130 17 L216 60 Q226 65 223 75 L128 126 Q120 131 110 126 L25 84 Q17 80 17 73Z" fill="#E9D19A"/>
    <path d="M17 73 110 126 110 153 17 101Z" fill={p.front}/>
    <path d="M110 126 223 75 223 102 110 153Z" fill={p.side}/>
    <path d="M17 91 110 143 110 153 17 101Z" fill="#E9A15C" opacity=".55"/>
    <path d="M110 143 223 92 223 102 110 153Z" fill="#3F3B32" opacity=".45"/>
    <path d="M17 73 Q17 65 27 60 L111 17 Q120 12 130 17 L216 60 Q226 65 223 75 L128 126 Q120 131 110 126 L25 84 Q17 80 17 73Z" fill={p.top}/>
    <g clipPath={`url(#quest-island-surface-${index})`}>
      <path d="M18 74 111 20 120 126Z" fill={p.light} opacity=".68"/>
      <path d="m120 126 103-51-54-30-49 25Z" fill={p.dark} opacity=".25"/>
      <path d="m31 65 47-27 27 13-49 29Z" fill="#FFFFFF" opacity=".16"/>
      <path d="m128 35 76 37-36 19-53-27Z" fill="#FFFFFF" opacity=".12"/>
      <path d="m24 85 55 30 28-15-54-29Z" fill={p.dark} opacity=".18"/>
      {biome === 0 ? <>
        <path d="m52 80 17-34 18 34Z" fill="#236B43"/><path d="m69 46 18 34-18-9Z" fill="#69A84C"/>
        <path d="m119 72 18-39 20 39Z" fill="#246640"/><path d="m137 33 20 39-20-10Z" fill="#79B64D"/>
        <path d="M69 78v15m0-8-11-9m11 13 12-9M137 70v17m0-10-12-9m12 14 12-10" stroke="#795236" strokeWidth="5" strokeLinecap="square"/>
        <path d="m88 91 12-9 12 8-12 9Z" fill="#E5C77A"/>
      </> : biome === 1 ? <>
        <path d="m46 89 16-27 17 27Z" fill="#C58B3E"/><path d="m62 62 17 27-17-8Z" fill="#F1C65D"/>
        <path d="M102 93V59q0-12 9-12t9 12v34M111 72H94V61q0-7-7-7t-7 7v18h20" fill="none" stroke="#43834A" strokeWidth="8" strokeLinecap="square"/>
        <path d="m151 83 13-23 15 23Z" fill="#D9A54E"/>
      </> : biome === 2 ? <>
        <path d="m47 88 34-54 34 54Z" fill="#716D65"/><path d="m81 34 34 54-34-15Z" fill="#A9A89A"/>
        <path d="m65 61 16-27 17 27-17-7Z" fill="#E5E4D6"/>
        <path d="m133 86 25-40 26 40Z" fill="#686B67"/><path d="m158 46 26 40-26-11Z" fill="#A5AAA4"/>
      </> : biome === 3 ? <>
        <path d="m53 88 18-42 19 42Z" fill="#44AAB1"/><path d="m71 46 19 42-19-11Z" fill="#A8E5D8"/>
        <path d="m112 91 27-54 28 54Z" fill="#2C7D9A"/><path d="m139 37 28 54-28-13Z" fill="#9BE0DB"/>
        <path d="M85 84q16 9 10 28" fill="none" stroke="#E2FFF1" strokeWidth="5"/>
      </> : biome === 4 ? <>
        <path d="m50 86 25-38 25 38Z" fill="#D08A47"/><path d="m75 48 25 38-25-9Z" fill="#F0BD62"/>
        <path d="m127 89 28-43 29 43Z" fill="#B96E3E"/><path d="m155 46 29 43-29-12Z" fill="#E5A85A"/>
        <path d="m83 96 14-8 13 8-13 8Z" fill="#E7C17A"/>
      </> : biome === 5 ? <>
        <path d="m48 89 34-57 35 57Z" fill="#8CA9B5"/><path d="m82 32 35 57-35-17Z" fill="#D9EEF0"/>
        <path d="m68 56 14-24 15 24-15-8Z" fill="#FFFFFF"/>
        <path d="m129 88 23-39 25 39Z" fill="#7B9DAF"/><path d="m152 49 25 39-25-12Z" fill="#EAF7F7"/>
      </> : biome === 6 ? <>
        <path d="m47 89 35-57 34 57Z" fill="#754B3E"/><path d="m82 32 34 57-34-15Z" fill="#C76D3C"/>
        <path d="m70 61 12-29 15 29-15-8Z" fill="#F6B34D"/>
        <path d="m129 90 24-42 26 42Z" fill="#854A39"/><path d="m153 48 26 42-26-11Z" fill="#DB7842"/>
        <path d="M82 57 91 73 84 84" fill="none" stroke="#FFCF58" strokeWidth="5"/>
      </> : <>
        <path d="M50 90V58l22-16 22 16v32Z" fill="#B98A55"/><path d="m72 42 22 16v32L72 74Z" fill="#79583D"/>
        <path d="M112 89V53h34v36Z" fill="#D5BC83"/><path d="m112 53 17-17 17 17Z" fill="#A37A51"/>
        <path d="M59 66h11v15H59Z" fill="#51453C"/><path d="M123 63h12v26h-12Z" fill="#866143"/>
      </>}
      <path d="m38 95 28-14 13 8-29 16Z" fill={p.light} opacity=".8"/>
      <path d="m164 94 24-13 15 8-24 14Z" fill={p.dark} opacity=".28"/>
    </g>
    <path d="M17 73 Q17 65 27 60 L111 17 Q120 12 130 17 L216 60 Q226 65 223 75 L128 126 Q120 131 110 126 L25 84 Q17 80 17 73Z" fill="none" stroke="#F6E7B7" strokeWidth="3"/>
    <path d="M17 73 110 126 110 153M110 126 223 75 223 102" fill="none" stroke="#593F35" strokeWidth="2" opacity=".45"/>
  </svg>;
}
function Node({ topic, position, index, canNavigate }: { topic: EnrolledModuleTopic | StudentQuestNode; position: {x:number;y:number}; index:number; canNavigate:boolean }) {
  const state = topic.state;
  const body = <>
    <IslandArtwork index={index} />
    <span className="quest-node-number">{state === "completed" ? "✓" : state === "locked" ? "🔒" : index + 1}</span>
    <span className="quest-node-title">{topic.title}</span>
    <span className="quest-node-state">{labels[state]}</span>
  </>;
  const className = `quest-node quest-node-${state}`;
  const accessibleName = `Topik ${index+1}: ${topic.title}, ${labels[state]}`;
  return <div className={className} style={{left:`${position.x}%`,top:`${position.y}%`,transform:`translate(-50%,-50%) rotate(${[-4,3,-2,4,-3,2,5,-4,2,-3,4,-2,3,-4,2,-3][index]}deg) scale(${[1,.94,1.04,.92,1.02,.96,1.05,.93,1.01,.95,1.04,.94,1.03,.96,1.02,.92][index]})`}}>
    {canNavigate && state !== "locked" ? <Link href={`/student/lessons/${topic.id}`} aria-label={accessibleName}>{body}</Link> : <div role="img" aria-label={accessibleName}>{body}</div>}
  </div>;
}

export default function QuestMapPanel({ modules, questNodes, finalBossUnlocked }: { modules: StudentEnrolledModule[]; questNodes: StudentQuestNode[]; finalBossUnlocked: boolean }) {
  const activeModules = useMemo(() => modules.filter((module) => module.status === "active"), [modules]);
  const [selectedId, setSelectedId] = useState("");
  const selected = modules.find((module) => module.id === selectedId) ?? activeModules[0] ?? modules[0] ?? null;
  const isBeginToScratch = Number(selected?.id) === BEGIN_TO_SCRATCH_MODULE_ID;
  const topics: Array<EnrolledModuleTopic | StudentQuestNode> = isBeginToScratch && questNodes.length ? questNodes : selected?.topics ?? [];
  const mapPath = "M140 121 C235 54 340 55 430 88 S670 110 770 165 S940 270 880 374 S720 390 630 341 S390 320 290 418 S55 520 110 605 S290 700 420 627 S650 520 760 583 S960 700 880 803 S720 920 720 847 S500 800 390 880 S190 930 120 858";

  return <section className="quest-map-panel" aria-labelledby="quest-map-panel-title">
    <div className="quest-map-panel-top">
      <div><p className="mpin-eyebrow">PETA PETUALANGANMU</p><h2 id="quest-map-panel-title">Quest Map</h2><p>Setiap topik adalah pulau yang bisa kamu jelajahi. Selesaikan misi untuk membuka perjalanan berikutnya!</p></div>
      {modules.length > 0 ? <label className="quest-map-module-picker" htmlFor="quest-map-module-select">Pilih modul
        <select id="quest-map-module-select" value={selected?.id ?? ""} onChange={(event) => setSelectedId(event.target.value)}>
          {modules.map((module) => <option key={module.id} value={module.id}>{module.title}{module.status === "paused" ? " · Pause" : ""}</option>)}
        </select>
      </label> : null}
    </div>
    {modules.length > 0 ? <>
      {selected ? <div className="quest-map-dialog-summary">
        <div><strong>{selected.title}</strong><span>{selected.status === "active" ? "● Aktif" : "Ⅱ Pause"}</span></div>
        <div className="quest-enrollment-progress"><span style={{width:`${selected.progressPercent}%`}} /></div>
        <small>{selected.completedCount} dari {selected.totalTopics} topik selesai · {selected.progressPercent}%</small>
      </div> : null}
      {selected?.status === "paused" ? <div className="quest-map-empty"><h3>Modul sedang dijeda</h3><p>Peta tetap dapat dilihat, tetapi topik tidak dapat dibuka sampai modul diaktifkan kembali oleh Admin atau Tutor.</p></div> : topics.length === 0 ? <div className="quest-map-empty"><h3>Belum ada topik terbit</h3><p>Peta akan muncul setelah modul memiliki topik yang diterbitkan.</p></div> : <>
        <div className="quest-map-island-heading"><div><p className="mpin-eyebrow">DUNIA PETUALANGAN</p><h3>{isBeginToScratch ? "🌳 Scratch Archipelago" : "🏝️ Pulau Pembelajaran"}</h3><p>{topics.length} pulau · {topics.length} topik</p></div>
          <div className="quest-map-legend"><span><i className="is-available" /> Tersedia</span><span><i className="is-progress" /> Berjalan</span><span><i className="is-completed" /> Selesai</span><span><i className="is-locked" /> Terkunci</span></div>
        </div>
        <div className="quest-map-stage quest-map-inline-stage quest-archipelago-stage" role="region" aria-label={`Peta ${selected.title} dengan ${topics.length} pulau topik`}>
          <svg className="quest-archipelago-sea" viewBox="0 0 1000 1100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0H1000V1100H0Z" fill="#55BFD0"/>
            <path d="M0 220Q180 180 350 225T700 220T1000 215M0 500Q180 460 350 505T700 500T1000 495M0 790Q180 750 350 795T700 790T1000 785" fill="none" stroke="#A8E4DE" strokeWidth="5" opacity=".38"/>
            <path d="M0 80Q200 40 400 80T800 80T1200 80M-100 650Q100 610 300 650T700 650T1100 650" fill="none" stroke="#E2F5D8" strokeWidth="3" opacity=".3"/>
          </svg>
          <svg className="quest-map-path quest-archipelago-path" viewBox="0 0 1000 1100" preserveAspectRatio="none" aria-hidden="true"><path d={mapPath}/></svg>
          {topics.slice(0, BEGIN_TO_SCRATCH_TOTAL_TOPICS).map((topic, index) => <Node key={topic.id} topic={topic} index={index} position={positions[index]} canNavigate={selected?.status === "active" && isBeginToScratch} />)}
          {isBeginToScratch && (finalBossUnlocked && selected?.status === "active" ? <Link className="quest-boss-node is-unlocked" href="/student/lessons/final-boss" aria-label="Mulai Ujian Final Boss Begin to Scratch"><span className="quest-boss-icon">🏆</span><strong>FINAL BOSS</strong><small>Ujian modul terbuka</small></Link> : <div className="quest-boss-node is-locked"><span className="quest-boss-icon">👑</span><strong>FINAL BOSS</strong><small>Selesaikan {BEGIN_TO_SCRATCH_TOTAL_TOPICS} pulau</small></div>)}
        </div>
        {topics.length > BEGIN_TO_SCRATCH_TOTAL_TOPICS ? <p className="quest-map-note">Peta menampilkan {BEGIN_TO_SCRATCH_TOTAL_TOPICS} pulau pertama. {topics.length - BEGIN_TO_SCRATCH_TOTAL_TOPICS} topik tambahan tersedia di panel Modul Saya.</p> : null}
      </>}
    </> : <div className="quest-map-empty"><h3>Belum ada modul</h3><p>Modul akan muncul setelah Admin menambahkan enrollment untukmu.</p></div>}
  </section>;
}
