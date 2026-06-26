"use client";

import { Heart, Send, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { cn } from "@/lib/cn";
import { COMMENTS, type Comment, SUGGESTED_COMMENT } from "@/lib/comments";

function Row({ comment }: { comment: Comment }) {
  return (
    <div className={cn("flex gap-3 px-4 py-3", comment.pinned && "bg-algo/5")}>
      <Avatar handle={comment.handle} size={36} ring={false} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1 text-xs text-muted">
          <span className="font-semibold text-white/80">{comment.handle}</span>
          {comment.verified && <span className="text-cyan">✦</span>}
          {comment.pinned && (
            <span className="ml-1 rounded bg-algo/20 px-1.5 py-0.5 text-[10px] font-semibold text-algo">
              suggerito
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[15px] leading-snug text-white/90">{comment.text}</p>
        <div className="mt-1 text-[11px] text-muted">Rispondi</div>
      </div>
      <div className="flex flex-col items-center gap-0.5 pt-1 text-muted">
        <Heart size={15} />
        <span className="text-[10px]">{comment.likes}</span>
      </div>
    </div>
  );
}

export function CommentsSheet({
  open,
  onClose,
  count,
}: {
  open: boolean;
  onClose: () => void;
  count: string;
}) {
  const [extra, setExtra] = useState<Comment[]>([]);

  // Reset alla chiusura, così ogni post riparte "pulito".
  useEffect(() => {
    if (!open) setExtra([]);
  }, [open]);

  const post = () =>
    setExtra((prev) => [
      { id: `me-${prev.length}`, handle: "@tu", text: SUGGESTED_COMMENT, likes: "0" },
      ...prev,
    ]);

  return (
    <div
      className={cn("absolute inset-0 z-40", open ? "pointer-events-auto" : "pointer-events-none")}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/40 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 flex h-[70%] flex-col rounded-t-2xl bg-surface transition-transform duration-300 ease-out",
          open ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="relative border-white/10 border-b py-3 text-center">
          <span className="font-semibold text-sm text-white">{count} commenti</span>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-2.5 p-1 text-muted"
          >
            <X size={20} />
          </button>
          <span className="absolute left-1/2 top-1.5 h-1 w-9 -translate-x-1/2 rounded-full bg-white/20" />
        </div>

        <div className="no-scrollbar flex-1 divide-y divide-white/5 overflow-y-auto">
          {extra.map((c) => (
            <Row key={c.id} comment={c} />
          ))}
          {COMMENTS.map((c) => (
            <Row key={c.id} comment={c} />
          ))}
        </div>

        {/* Input "finto": puoi inviare solo il commento suggerito, verbatim. */}
        <div className="flex items-center gap-2 border-white/10 border-t bg-surface p-3 pb-5">
          <div className="flex-1 rounded-full bg-white/10 px-4 py-2.5 text-[15px] text-white/55">
            {SUGGESTED_COMMENT}
          </div>
          <button
            type="button"
            onClick={post}
            className="grid h-10 w-10 place-items-center rounded-full bg-algo text-black active:scale-90"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
