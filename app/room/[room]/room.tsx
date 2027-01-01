"use client";

import { useEffect, useState } from "react";
import { LiveKitRoom, VideoConference, RoomAudioRenderer, useRoomContext } from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import { useRouter } from "next/navigation";

function MeetingFrame({ roomName }: { roomName: string }) {
  const room = useRoomContext();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [leaving, setLeaving] = useState(false);

  async function copyInvite() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }
  async function leave() {
    setLeaving(true);
    await room.disconnect();
    router.push("/");
  }

  return <div className="meeting-shell">
    <header className="meeting-top">
      <a className="brand" href="/">Meet<span>Pro</span></a>
      <div className="room-meta"><span className="live-dot"/> نەق مەيدان <b>{roomName}</b></div>
      <button className="invite" onClick={copyInvite}>{copied ? "كۆچۈرۈلدى ✓" : "ئۇلانمىنى ئورتاقلىشىش ↗"}</button>
    </header>
    <div className="meeting-body">
      <VideoConference />
      <RoomAudioRenderer />
    </div>
    <div className="meeting-bottom">
      <span>MeetPro · يىغىن</span>
      <button className="leave" disabled={leaving} onClick={leave}>يىغىندىن چىقىش</button>
    </div>
  </div>;
}

export default function Room({ roomName, displayName }: { roomName: string; displayName: string }) {
  const [token, setToken] = useState<string | null>(null);
  const [serverUrl, setServerUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomName, participantName: displayName })
    }).then(async r => {
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "توكن ئېلىنمىدى");
      if (active) {
        setToken(data.token);
        setServerUrl(data.url);
      }
    }).catch(e => {
      if (active) setError(e instanceof Error ? e.message : "نامەلۇم خاتالىق");
    });
    return () => { active = false; };
  }, [roomName, displayName]);

  if (error) return <main className="center-screen"><h2>يىغىنغا ئۇلىنالمىدى</h2><p>{error}</p><a href="/">باش بەتكە قايتىش</a></main>;
  if (!token || !serverUrl) return <main className="center-screen"><div className="spinner"/><p>يىغىنغا ئۇلىنىۋاتىدۇ…</p></main>;

  return <LiveKitRoom token={token} serverUrl={serverUrl} connect={true} video={true} audio={true} onError={e => setError(e.message)} data-lk-theme="default">
    <MeetingFrame roomName={roomName}/>
  </LiveKitRoom>;
}
