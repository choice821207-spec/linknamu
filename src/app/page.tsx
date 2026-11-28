import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="page">
      <Profile {...profile} />
      <LinkList links={links} />
    </main>
  );
}
