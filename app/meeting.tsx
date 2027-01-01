"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

function makeRoom() {
  return "meet-" + Math.random().toString(36).slice(2, 8);
}

export default function Meeting() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  function enter(roomName: string) {
    if (!name.trim() || !roomName.trim()) return;
    setBusy(true);
    router.push(`/room/${encodeURIComponent(roomName.trim())}?name=${encodeURIComponent(name.trim())}`);
  }

  return <div className="join-card">
    <label htmlFor="display-name">ئىسمىڭىز</label>
    <input id="display-name" value={name} onChange={e => setName(e.target.value)} placeholder="ئىسمىڭىزنى كىرگۈزۈڭ" maxLength={40}/>
    <button className="primary" disabled={!name.trim() || busy} onClick={() => enter(makeRoom())}>＋ يېڭى يىغىن ئېچىش</button>
    <div className="or"><span/>ياكى<span/></div>
    <label htmlFor="room-code">يىغىن كودى</label>
    <div className="join-row">
      <input id="room-code" value={room} onChange={e => setRoom(e.target.value)} placeholder="يىغىن كودىنى كىرگۈزۈڭ"/>
      <button className="secondary" disabled={!name.trim() || !room.trim() || busy} onClick={() => enter(room)}>قاتنىشىش</button>
    </div>
    <small className="hint">يىغىنغا قاتنىشىش ئۈچۈن ئىسمىڭىز ۋە يىغىن كودى لازىم.</small>
  </div>;
}
