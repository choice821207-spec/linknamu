export type LinkIconName = "github" | "linkedin" | "blog";

export type ProfileLink = {
  /** supabase.sql의 link_clicks.link_id와 같아야 한다 */
  id: string;
  label: string;
  href: string;
  icon: LinkIconName;
};

// TODO: 프로필 사진(더미 이미지)과 Blog 주소를 실제 값으로 교체한다.
export const profile: { name: string; bio: string; photo: string | null } = {
  name: "공동체",
  bio: "세계 최강 바이브코더",
  // 실제 사진은 public/에 넣고 "/파일이름"으로 지정. null이면 이니셜 아바타를 표시한다.
  photo: "/avatar-placeholder.svg",
};

export const links: ProfileLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/choice821207-spec", icon: "github" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/claudecode-gilbut", icon: "linkedin" },
  { id: "blog", label: "Blog", href: "#", icon: "blog" },
];
