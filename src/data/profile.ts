export type LinkIconName = "github" | "linkedin" | "blog" | "email";

export type ProfileLink = {
  /** MongoDB link_clicks 컬렉션 문서의 _id로 쓰인다. 바꾸면 기존 클릭 수와 연결이 끊긴다 */
  id: string;
  label: string;
  href: string;
  icon: LinkIconName;
};

export const profile: { name: string; bio: string; photo: string | null } = {
  name: "공동체",
  bio: "풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요.",
  // 실제 사진은 public/에 넣고 "/파일이름"으로 지정. null이면 이니셜 아바타를 표시한다.
  photo: "/profile.jpg",
};

export const links: ProfileLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/choice821207-spec", icon: "github" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/claudecode-gilbut", icon: "linkedin" },
  // TODO: 실제 이메일 주소로 교체
  { id: "email", label: "이메일", href: "mailto:user@example.com", icon: "email" },
];
