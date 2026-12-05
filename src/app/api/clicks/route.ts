import { links } from "@/data/profile";
import { linkClicks } from "@/lib/mongodb";

const linkIds = new Set(links.map((link) => link.id));

/** 모든 링크의 클릭 수를 { [id]: count } 형태로 돌려준다. */
export async function GET() {
  try {
    const docs = await (await linkClicks()).find({ _id: { $in: [...linkIds] } }).toArray();
    const counts = Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** body: { id } — 해당 링크의 클릭 수를 1 늘리고 새 값을 돌려준다. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const id = typeof body === "object" && body !== null && "id" in body ? body.id : null;
  // profile.ts에 있는 링크만 집계해 임의의 문서가 생기지 않게 한다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const doc = await (await linkClicks()).findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 0 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "클릭 수를 기록하지 못했습니다." }, { status: 500 });
  }
}
