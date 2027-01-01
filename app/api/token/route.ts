import { AccessToken } from "livekit-server-sdk";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { roomName, participantName } = await req.json();
    if (typeof roomName !== "string" || !/^[a-zA-Z0-9_-]{3,80}$/.test(roomName)) {
      return NextResponse.json({ error: "يىغىن كودى توغرا ئەمەس." }, { status: 400 });
    }
    if (typeof participantName !== "string" || !participantName.trim() || participantName.length > 40) {
      return NextResponse.json({ error: "ئىسمىڭىزنى توغرا كىرگۈزۈڭ." }, { status: 400 });
    }
    const url = process.env.LIVEKIT_URL;
    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;
    if (!url || !apiKey || !apiSecret) {
      return NextResponse.json({ error: "LiveKit مۇلازىمەت تەڭشىكى تېخى تولدۇرۇلمىغان." }, { status: 503 });
    }
    const identity = `${participantName.trim().replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 24)}-${crypto.randomUUID().slice(0, 8)}`;
    const at = new AccessToken(apiKey, apiSecret, { identity, name: participantName.trim(), ttl: "2h" });
    at.addGrant({ room: roomName, roomJoin: true, canPublish: true, canSubscribe: true, canPublishData: true });
    return NextResponse.json({ token: await at.toJwt(), url });
  } catch {
    return NextResponse.json({ error: "توكن تەييارلاش جەريانىدا خاتالىق كۆرۈلدى." }, { status: 500 });
  }
}
