"use client";

import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ActionRail } from "@/components/ActionRail";
import { Marquee } from "@/components/Marquee";
import { PostBackground } from "@/components/PostBackground";
import { cn } from "@/lib/cn";
import type { Post as PostType } from "@/lib/posts";

export function Post({
  post,
  index,
  isActive,
  onOpenComments,
}: {
  post: PostType;
  index: number;
  isActive: boolean;
  onOpenComments: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [burst, setBurst] = useState(0);
  const uniform = post.kind === "mass" || post.kind === "void";

  // Riproduce solo il post a schermo; mette in pausa gli altri.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isActive) void v.play().catch(() => {});
    else v.pause();
  }, [isActive]);

  return (
    <section
      data-post-index={index}
      className="snap-item relative h-full w-full overflow-hidden bg-black"
    >
      <PostBackground post={post} isActive={isActive} />

      {post.videoSrc && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={post.videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      {post.videoSrc && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      )}

      {/* Doppio tap = cuore, come su TikTok */}
      <button
        type="button"
        aria-label="metti mi piace"
        className="absolute inset-0 z-10"
        onDoubleClick={() => setBurst((b) => b + 1)}
      />
      {burst > 0 && (
        <Heart
          key={burst}
          size={120}
          fill="currentColor"
          className="-translate-x-1/2 -translate-y-1/2 pointer-events-none absolute top-1/2 left-1/2 z-20 text-sponsor"
          style={{ animation: "heart-burst 0.8s ease-out forwards" }}
        />
      )}

      {/* Colonna azioni */}
      <div className="absolute right-2.5 bottom-28 z-20">
        <ActionRail post={post} uniform={uniform} onOpenComments={onOpenComments} />
      </div>

      {/* Testo: handle, caption, hashtag, suono */}
      <div className="absolute right-20 bottom-24 left-0 z-20 px-4">
        <div className="mb-2 flex items-center gap-2">
          <span className={cn("font-semibold text-white text-base", uniform && "text-white/70")}>
            {post.handle}
          </span>
          {!uniform && (
            <span className="rounded border border-white/40 px-1.5 py-px text-[11px] text-white/80">
              Segui
            </span>
          )}
        </div>

        <p
          className={cn(
            "max-w-[34ch] text-[15px] text-white leading-snug",
            uniform && "glitch font-bold uppercase tracking-wide",
            post.kind === "void" && "text-white/30",
          )}
          data-text={uniform ? post.caption : undefined}
        >
          {post.caption}
        </p>

        <div className="mt-1.5 flex flex-wrap gap-x-2 text-[14px] text-white/85">
          {post.hashtags.map((tag, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: hashtag list is static per post
            <span key={`${post.id}-tag-${i}`} className="font-semibold">
              {tag}
            </span>
          ))}
        </div>

        {/* Ticker del suono */}
        <div className="mt-3 flex w-[60%] items-center gap-2 overflow-hidden text-[13px] text-white/80">
          <span className="shrink-0">♪</span>
          <Marquee text={post.sound} repeat={3} className="text-[13px]" />
        </div>
      </div>
    </section>
  );
}
