import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import { getRoom, rooms } from "@/data/rooms";
import HeroRoom from "@/features/rooms/HeroRoom";
import SidebarRoom from "@/features/rooms/SidebarRoom";

export const generateStaticParams = () => rooms.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const room = getRoom((await params).slug);
  return room ? { title: room.name, description: room.description } : {};
}

async function RoomContent({ params }: Pick<PageProps<"/rooms/[slug]">, "params">) {
  const room = getRoom((await params).slug);
  if (!room) notFound();
  return room.layout === "sidebar" ? <SidebarRoom room={room} /> : <HeroRoom room={room} />;
}

export default function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  return (
    <Suspense fallback={<Box sx={{ minHeight: "100vh" }} />}>
      <RoomContent params={params} />
    </Suspense>
  );
}
