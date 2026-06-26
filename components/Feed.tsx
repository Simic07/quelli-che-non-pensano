"use client";

import { useEffect, useRef, useState } from "react";
import { AmbientAudio } from "@/components/AmbientAudio";
import { BottomNav } from "@/components/BottomNav";
import { CommentsSheet } from "@/components/CommentsSheet";
import { Intro } from "@/components/Intro";
import { PopupLayer } from "@/components/PopupLayer";
import { Post } from "@/components/Post";
import { TopTabs } from "@/components/TopTabs";
import { useActivePost } from "@/hooks/useActivePost";
import { type PopupId, popupForPost } from "@/lib/popups";
import type { Post as PostType } from "@/lib/posts";

export function Feed({ posts }: { posts: PostType[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const active = useActivePost(scrollRef, posts.length);

  const [entered, setEntered] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [popup, setPopup] = useState<PopupId | null>(null);
  const firedRef = useRef<Set<number>>(new Set());

  // Trigger dei pop-up: una sola volta per post, mai sopra i commenti.
  useEffect(() => {
    if (!entered || commentsOpen) return;
    if (firedRef.current.has(active)) return;
    const id = popupForPost(active);
    if (id) {
      firedRef.current.add(active);
      const t = setTimeout(() => setPopup(id), 700);
      return () => clearTimeout(t);
    }
  }, [active, entered, commentsOpen]);

  return (
    <div className="fixed inset-0 grid place-items-center bg-black">
      {/* Alone attorno al "telefono" su desktop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(200,255,30,0.06),transparent_70%)]" />

      <div className="grain scanlines relative h-[100dvh] w-full overflow-hidden bg-bg sm:h-[92vh] sm:w-[min(430px,calc(92vh*9/19.5))] sm:rounded-[2.2rem] sm:shadow-2xl sm:ring-1 sm:ring-white/10">
        <div ref={scrollRef} className="no-scrollbar snap-y-feed h-full w-full overflow-y-scroll">
          {posts.map((post, index) => (
            <div key={post.id} className="h-full w-full">
              <Post
                post={post}
                index={index}
                isActive={entered && index === active}
                onOpenComments={() => setCommentsOpen(true)}
              />
            </div>
          ))}
        </div>

        <TopTabs />
        <BottomNav />
        <AmbientAudio />

        <CommentsSheet
          open={commentsOpen}
          onClose={() => setCommentsOpen(false)}
          count={posts[active]?.comments ?? "0"}
        />

        <PopupLayer id={popup} onClose={() => setPopup(null)} />

        {!entered && <Intro onEnter={() => setEntered(true)} />}
      </div>
    </div>
  );
}
