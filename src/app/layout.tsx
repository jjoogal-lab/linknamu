import type { Metadata, Viewport } from "next";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
  // 하나의 URL을 SNS에 공유할 때 보이는 미리보기 정보
  openGraph: {
    title: `${profile.name} | 링크나무`,
    description: profile.bio,
    type: "profile",
    locale: "ko_KR",
    siteName: "링크나무",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | 링크나무`,
    description: profile.bio,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 첫 화면이 그려지기 전에 테마를 적용해 깜빡임을 막습니다.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
