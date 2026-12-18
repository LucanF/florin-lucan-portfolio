import type { Metadata } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const body = Public_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Florin Lucan | Front-end developer for agencies",
  description:
    "Front-end developer with a QA background. Next.js and TypeScript sites, booking products and e-commerce, delivered tested and ready for your clients.",
};

// Sets the saved theme before first paint, so the page never flashes the wrong colours.
const themeScript = `try{var q=new URLSearchParams(location.search).get('tema');var s=q||localStorage.getItem('tema');if(['grafit','hartie','cerneala','retea'].indexOf(s)>-1)document.documentElement.dataset.theme=s;}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="grafit" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
