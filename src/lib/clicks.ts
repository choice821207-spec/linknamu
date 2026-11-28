// Supabase REST API로 클릭 수를 읽고 기록한다. DB 설정은 supabase.sql 참고.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isClickTrackingEnabled = Boolean(url && key);

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key!, "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error(`Supabase 요청 실패: ${response.status}`);
  return response.json() as Promise<T>;
}

export function fetchCounts() {
  return request<{ link_id: string; count: number }[]>("link_clicks?select=link_id,count", {
    cache: "no-store",
  });
}

/** 등록되지 않은 링크면 null을 돌려준다. */
export function recordClick(linkId: string) {
  return request<number | null>("rpc/increment_click", {
    method: "POST",
    // 페이지를 벗어나도 요청이 끝까지 전송된다.
    keepalive: true,
    body: JSON.stringify({ p_link_id: linkId }),
  });
}
