"use client";

import { Bookmark, Heart, MessageCircle, Music, Plus, Share2 } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { cn } from "@/lib/cn";
import type { Post } from "@/lib/posts";

function Stat({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="flex flex-col items-center gap-1">
      <span
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full bg-black/25 backdrop-blur transition active:scale-90",
          active && "text-sponsor",
        )}
      >
        {icon}
      </span>
      <span className="text-[11px] font-semibold text-white drop-shadow">{label}</span>
    </button>
  );
}

export function ActionRail({
  post,
  uniform,
  onOpenComments,
}: {
  post: Post;
  uniform: boolean;
  onOpenComments: () => void;
}) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative mb-1">
        <Avatar handle={post.handle} uniform={uniform} size={46} />
        <span className="absolute -bottom-2 left-1/2 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-sponsor">
          <Plus size={14} strokeWidth={3} className="text-white" />
        </span>
      </div>

      <Stat
        icon={
          <Heart
            size={30}
            fill={liked ? "currentColor" : "none"}
            className={cn(liked && "text-sponsor")}
          />
        }
        label={post.likes}
        active={liked}
        onClick={() => setLiked((v) => !v)}
      />
      <Stat icon={<MessageCircle size={30} />} label={post.comments} onClick={onOpenComments} />
      <Stat icon={<Bookmark size={28} />} label={post.saves} />
      <Stat icon={<Share2 size={28} />} label={post.shares} />

      <span className="mt-1 grid h-11 w-11 animate-[spin-disc_4s_linear_infinite] place-items-center rounded-full bg-gradient-to-br from-zinc-700 to-black ring-2 ring-black">
        <Music size={16} className="text-white" />
      </span>
    </div>
  );
}
