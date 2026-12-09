import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

const spaceMono = Space_Mono({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata = {
  title: "BigTom — your AI business assistant",
  description:
    "Connect your data and ask any question about your business. BigTom answers, then exports to PDF or Excel, emails the file, calls or texts.",
};

// Runs before paint so the saved (or OS) theme is applied without a flash.
const themeScript = `try{var t=localStorage.getItem("bigtom-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="ui min-h-screen">{children}</body>
    </html>
  );
}
