import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANIWERTI - Dark Purple Anime Viewer",
  description: "Watch anime with Shikimori catalog and Kodik streams",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-aniwerti-bg text-aniwerti-text">
        {children}
      </body>
    </html>
  );
}
