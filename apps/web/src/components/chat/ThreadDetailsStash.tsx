import { T, useGT, useMessages } from "gt-react";
import { BookmarkIcon, ChevronDownIcon, CornerDownLeftIcon, Trash2Icon } from "lucide-react";
import { useState, type RefObject } from "react";

import { usePromptStashStore } from "../../promptStashStore";
import { markdownProseDirection } from "../../textDirection";
import { RelativeTime } from "../RelativeTime";
import { Button } from "../ui/button";
import type { ChatComposerHandle } from "./ChatComposer";
import { stashEntrySnippet, stashEntryText } from "./ComposerStashMenu";
import { ThreadDetailsControl } from "./ThreadDetailsControl";
import { ThreadDetailsSection } from "./ThreadDetailsSection";

export function ThreadDetailsStash({
  composerRef,
}: {
  composerRef: RefObject<ChatComposerHandle | null>;
}) {
  const gt = useGT();
  const m = useMessages();
  const entries = usePromptStashStore((state) => state.entries);
  const [expanded, setExpanded] = useState(true);
  const listLabel = gt`Stashed prompts`;
  const deleteLabel = gt`Delete stashed prompt`;

  return (
    <ThreadDetailsSection
      headingId="thread-details-stash-heading"
      title={listLabel}
      showHeading={false}
      separated={false}
    >
      <div>
        <ThreadDetailsControl
          variant="ghost"
          size="sm"
          className="group/stash w-full"
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
        >
          <BookmarkIcon aria-hidden />
          <span className="min-w-0 flex-1 text-start">
            {gt({ context: "noun, saved prompts set aside for later" })`Stash`}
          </span>
          <span className="text-muted-foreground tabular-nums">{entries.length}</span>
          <ChevronDownIcon aria-hidden className="size-3 group-aria-expanded/stash:rotate-180" />
        </ThreadDetailsControl>
        {expanded &&
          (entries.length === 0 ? (
            <p className="px-2.5 py-1.5 text-xs text-muted-foreground">
              <T>Nothing stashed yet.</T>
            </p>
          ) : (
            <ul
              role="list"
              aria-label={listLabel}
              data-thread-details-stash-list
              className="mt-1 max-h-[min(44dvh,24rem)] divide-y divide-border/65 overflow-y-auto"
            >
              {entries.map((entry) => {
                const snippet = stashEntrySnippet(entry, m);
                const text = stashEntryText(entry) || snippet;
                const restoreLabel = gt`Restore stashed prompt: ${{ snippet }}`;
                return (
                  <li key={entry.id} className="px-2.5 py-1.5">
                    <div className="flex items-center justify-between gap-1">
                      <time
                        dateTime={entry.createdAt}
                        className="text-2xs text-muted-foreground tabular-nums"
                      >
                        <RelativeTime timestamp={entry.createdAt} />
                      </time>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <Button
                          variant="ghost-muted"
                          size="icon-xs"
                          aria-label={restoreLabel}
                          title={restoreLabel}
                          onClick={() => void composerRef.current?.restoreStashEntry(entry)}
                        >
                          <CornerDownLeftIcon aria-hidden />
                        </Button>
                        <Button
                          variant="ghost-destructive"
                          size="icon-xs"
                          aria-label={deleteLabel}
                          title={deleteLabel}
                          onClick={() => composerRef.current?.deleteStashEntry(entry)}
                        >
                          <Trash2Icon aria-hidden />
                        </Button>
                      </div>
                    </div>
                    <p
                      dir={markdownProseDirection(text)}
                      className="text-start text-xs/5 wrap-anywhere whitespace-pre-wrap text-foreground"
                    >
                      {text}
                    </p>
                  </li>
                );
              })}
            </ul>
          ))}
      </div>
    </ThreadDetailsSection>
  );
}
