import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PR Size Enforcer – Block Oversized Pull Requests Automatically",
  description: "GitHub App that prevents merging PRs over configurable line/file limits with team notifications. Built for engineering managers and tech leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="78eb9454-83ca-49df-810a-4887a0578986"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
