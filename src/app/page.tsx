import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

/**
 * wireframe.png 레이아웃
 *  ┌──────────────┐
 *  │     (사진)     │  원형 프로필 사진
 *  │     이름       │
 *  │   한 줄 소개    │
 *  │ [ 링크카드 ]   │  세로로 나열
 *  │ [ 링크카드 ]   │
 *  │ [ 링크카드 ]   │
 *  │      ─        │
 *  └──────────────┘
 */
export default function Home() {
  return (
    <main className="flex flex-1 items-start justify-center px-4 py-6 sm:items-center sm:py-12">
      <div className="relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-zinc-300 bg-white px-6 pb-8 pt-12 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-10 flex w-full flex-col gap-6">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <div aria-hidden className="mt-10 h-0.5 w-8 rounded-full bg-zinc-400 dark:bg-zinc-600" />
      </div>
    </main>
  );
}
