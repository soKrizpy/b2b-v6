"use client";

import { useEffect, useState } from "react";
import type { StudentUpcomingMeeting } from "@/lib/student/upcoming-meetings";
import { getMeetingAccessState } from "@/lib/student/meeting-access";

type Props = { meeting: StudentUpcomingMeeting; isPrimaryJoinTarget?: boolean };

function countdownLabel(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const clock = [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
  return days ? <><span className="student-countdown-days">{days} hari</span> {clock}</> : clock;
}

export default function UpcomingMeetingCard({ meeting, isPrimaryJoinTarget = false }: Props) {
  const [now, setNow] = useState(() => Date.parse(meeting.serverNow));
  useEffect(() => {
    const offset = Date.parse(meeting.serverNow) - Date.now();
    const update = () => setNow(Date.now() + offset);
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [meeting.serverNow]);

  const access = getMeetingAccessState(meeting.meetingDate, now);

  return (
    <article className="student-upcoming-card">
      <div className="student-upcoming-date">
        <span>{new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long", year: "numeric",
        }).format(new Date(meeting.meetingDate))}</span>
        <strong>
          <time dateTime={meeting.meetingDate}>{new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
          }).format(new Date(meeting.meetingDate))} WIB</time>
        </strong>
      </div>
      <h3>{meeting.topicTitle || "Topik belum ditentukan"}</h3>
      <div className="student-upcoming-meta">
        <span>{meeting.tutorName}</span>
        <span>{meeting.durationMinutes} menit</span>
      </div>
      <div className="student-upcoming-action">
        {access.kind === "finished" ? (
          <span className="student-meeting-finished" role="status">Kelas selesai</span>
        ) : access.kind === "join" ? (
          meeting.linkUrl ? (
            isPrimaryJoinTarget ? (
              <span className="student-meeting-no-link" role="status">Tombol Masuk Kelas tersedia di bagian atas</span>
            ) : (
              <a className="student-meeting-join" href={meeting.linkUrl} target="_blank" rel="noopener noreferrer">Masuk Kelas</a>
            )
          ) : (
            <span className="student-meeting-no-link" role="status">Link kelas belum tersedia. Silakan cek lagi nanti.</span>
          )
        ) : (
          <span className="student-meeting-countdown">Masuk kelas dalam {countdownLabel(access.opensAt - now)}</span>
        )}
      </div>
    </article>
  );
}
