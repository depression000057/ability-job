import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  title: "ABILITY JOB DIAGNOSIS | アビリティジョブ診断",
  description:
    "あなたのスキルをRPG風ジョブで可視化。生年月日とスキルから、あなただけのジョブを診断します。",
  openGraph: {
    title: "ABILITY JOB DIAGNOSIS | アビリティジョブ診断",
    description:
      "あなたのスキルをRPG風ジョブで可視化。生年月日とスキルから、あなただけのジョブを診断します。",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
