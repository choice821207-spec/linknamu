"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProfileLink } from "@/data/profile";
import { fetchCounts, isClickTrackingEnabled, recordClick } from "@/lib/clicks";
import LinkIcon from "./LinkIcon";

export default function LinkList({ links }: { links: ProfileLink[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 응답 순서가 뒤바뀌어도 숫자가 줄어들지 않게 한다.
  const updateCount = useCallback((id: string, count: number) => {
    setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, count) }));
  }, []);

  useEffect(() => {
    if (!isClickTrackingEnabled) return;

    const load = () =>
      fetchCounts()
        .then((rows) => rows.forEach((row) => updateCount(row.link_id, row.count)))
        .catch(console.error);

    load();

    // 뒤로 가기로 돌아왔을 때 다시 읽는다.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) load();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [updateCount]);

  const handleClick = (id: string) => {
    if (!isClickTrackingEnabled) return;
    recordClick(id)
      .then((count) => {
        if (count !== null) updateCount(id, count);
      })
      .catch(console.error);
  };

  return (
    <nav className="links" aria-label="링크">
      {links.map((link) => (
        <a
          key={link.id}
          className="link-card"
          href={link.href}
          // 이메일 링크는 빈 탭이 남지 않도록 새 탭을 쓰지 않는다.
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          onClick={() => handleClick(link.id)}
          // 마우스 가운데 버튼으로 새 탭을 여는 경우
          onAuxClick={(event) => {
            if (event.button === 1) handleClick(link.id);
          }}
        >
          <LinkIcon name={link.icon} />
          <span className="label">{link.label}</span>
          <span className="count">
            {counts[link.id] === undefined ? "클릭 –" : `클릭 ${counts[link.id].toLocaleString("ko-KR")}회`}
          </span>
        </a>
      ))}
    </nav>
  );
}
