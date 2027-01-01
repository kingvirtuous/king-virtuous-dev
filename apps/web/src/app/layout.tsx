import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "King Virtuous — Full-Stack Developer & UI/UX Designer",
  description:
    "Portfolio of King Virtuous, a full-stack developer and UI/UX designer building web applications and websites with thoughtful, user-friendly interfaces.",
  openGraph: {
    title: "King Virtuous — Full-Stack Developer & UI/UX Designer",
    description:
      "Full-stack web applications, websites, and thoughtful UI/UX design by King Virtuous.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var path = window.location.pathname || "/";
    if (path.indexOf("/admin") === 0) {
      document.documentElement.setAttribute("data-theme", "light");
      return;
    }
    var saved = localStorage.getItem("kv-theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
      return;
    }
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="min-h-screen antialiased"
        style={
          {
            "--font-sans": '"Plus Jakarta Sans"',
            "--font-display": '"Space Grotesk"',
            "--font-mono": '"JetBrains Mono"',
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
