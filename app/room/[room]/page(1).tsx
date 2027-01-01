import Room from "./room";

export default async function RoomPage({ params, searchParams }: {
  params: Promise<{ room: string }>;
  searchParams: Promise<{ name?: string }>;
}) {
  const { room } = await params;
  const { name } = await searchParams;
  return <Room roomName={room} displayName={name || "مېھمان"} />;
}
