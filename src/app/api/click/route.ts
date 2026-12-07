import { profile } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

const validIds = new Set(profile.links.map((link) => link.id));

export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const db = await getDb();
  if (!db) {
    // DB 설정 전에도 페이지는 정상 동작하도록 집계만 건너뜁니다.
    return Response.json({ ok: true, stored: false });
  }

  await db.collection("clicks").updateOne(
    { linkId },
    { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
    { upsert: true },
  );

  return Response.json({ ok: true, stored: true });
}
