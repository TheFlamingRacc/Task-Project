"use client";

import dynamic from "next/dynamic";
import { User } from "../page";

const Map = dynamic(() => import("./MapView"), { ssr: false });

type UserMapProps = { users: User[] };

export default function UserMap({ users }: UserMapProps) {
  return <Map users={users} />;
}
