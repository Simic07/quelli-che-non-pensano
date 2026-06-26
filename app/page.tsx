import { Feed } from "@/components/Feed";
import { POSTS } from "@/lib/posts";

export default function Home() {
  return <Feed posts={POSTS} />;
}
