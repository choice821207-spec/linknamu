// 브라우저에서 /api/clicks(서버, MongoDB)를 호출한다.

async function request<T>(init: RequestInit = {}): Promise<T> {
  const response = await fetch("/api/clicks", init);
  if (!response.ok) throw new Error(`클릭 수 요청 실패: ${response.status}`);
  return response.json() as Promise<T>;
}

/** 모든 링크의 클릭 수를 한 번에 가져온다. 기록이 없는 링크는 빠져 있다. */
export function fetchCounts() {
  return request<Record<string, number>>({ cache: "no-store" });
}

/** 클릭 수를 1 늘리고 새 값을 돌려준다. */
export async function recordClick(linkId: string) {
  const { count } = await request<{ count: number }>({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // 페이지를 벗어나도 요청이 끝까지 전송된다.
    keepalive: true,
    body: JSON.stringify({ id: linkId }),
  });
  return count;
}
