import Link from "next/link";
import React from "react";

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid">
      <nav>
        <Link href="/about">About</Link>
        <Link href="/about/team">Team</Link>
      </nav>
      <h1 className="text-white bg-amber-600 text-4xl py-2.5">
        This is header...
      </h1>
      <aside className="text-2xl">{children}</aside>
    </div>
  );
}
