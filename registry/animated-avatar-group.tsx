"use client";

// Inspired by https://beui.dev/components/motion/avatar-group
import { motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { twMerge } from "tailwind-merge";

export interface AvatarGroupPerson {
  id: string;
  name: string;
  initials: string;
  imageUrl?: string;
}

export interface AnimatedAvatarGroupProps {
  people: readonly AvatarGroupPerson[];
  maxVisible?: number;
  label?: string;
  className?: string;
}

export function AnimatedAvatarGroup({
  people,
  maxVisible = 3,
  label = "Team members",
  className,
}: AnimatedAvatarGroupProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  if (!people.length) return null;

  const limit = Number.isFinite(maxVisible)
    ? Math.max(1, Math.floor(maxVisible))
    : 3;
  const overflow = people.length - limit;
  const visible = expanded ? people : people.slice(0, limit);

  return (
    <div
      className={twMerge(
        "flex min-w-0 flex-wrap items-center gap-2",
        className,
      )}
    >
      <ul
        id={id}
        aria-label={label}
        className="flex min-w-0 flex-wrap items-center gap-y-1 pe-2"
      >
        {visible.map((person) => (
          <motion.li
            key={person.id}
            layout={reduceMotion ? false : "position"}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ type: "spring", duration: 0.22, bounce: 0.1 }}
            className="relative -me-2 grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-surface bg-fill text-xs font-semibold text-label hover:z-10"
            title={person.name}
          >
            <span aria-hidden="true">{person.initials}</span>
            <span className="sr-only">{person.name}</span>
            {person.imageUrl && (
              <img
                key={person.imageUrl}
                alt=""
                loading="lazy"
                src={person.imageUrl}
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
                className="absolute inset-0 size-full object-cover"
              />
            )}
          </motion.li>
        ))}
      </ul>
      {overflow > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          aria-label={
            expanded ? "Show fewer people" : `Show ${overflow} more people`
          }
          onClick={() => setExpanded(!expanded)}
          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-separator bg-surface px-3 text-sm/5 font-medium text-label hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          {expanded ? "Less" : `+${overflow}`}
        </button>
      )}
    </div>
  );
}
