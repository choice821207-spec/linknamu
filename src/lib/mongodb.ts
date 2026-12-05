// 서버 전용: MONGODB_URI에는 비밀번호가 들어 있으므로 클라이언트 코드에서 불러오지 않는다.
import { MongoClient, type Collection } from "mongodb";

export type LinkClick = { _id: string; count: number };

// 개발 서버가 코드를 다시 불러와도 연결을 하나만 쓰도록 전역에 보관한다.
const globalForMongo = globalThis as unknown as { mongoClient?: Promise<MongoClient> };

function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  globalForMongo.mongoClient ??= new MongoClient(uri).connect().catch((error) => {
    // 연결에 실패하면 다음 요청에서 다시 시도한다.
    globalForMongo.mongoClient = undefined;
    throw error;
  });
  return globalForMongo.mongoClient;
}

/** URI 경로의 데이터베이스(예: /linknamu)에 있는 link_clicks 컬렉션 */
export async function linkClicks(): Promise<Collection<LinkClick>> {
  const client = await getClient();
  return client.db().collection<LinkClick>("link_clicks");
}
