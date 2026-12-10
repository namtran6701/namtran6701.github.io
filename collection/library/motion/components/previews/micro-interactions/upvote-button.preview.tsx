// @ts-nocheck
"use client";

import { useState } from "react";
import { UpvoteButton } from "../../motion/upvote-button.tsx";
import { useAutoplay } from "./autoplay.ts";

export function UpvoteButtonPreview() {
  const [voted, setVoted] = useState(false);
  const stage = useAutoplay(() => setVoted((value) => !value), 2200);

  return (
    <div {...stage}>
      <UpvoteButton sound count={482} voted={voted} onVotedChange={setVoted} />
    </div>
  );
}
