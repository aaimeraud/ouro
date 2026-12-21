"use client";

import { Button } from "@/components/ui/button";
import { quietActionStyles } from "@/views/homepage/sections/about-actions/styles";
import { cn } from "cn";
import { RotateCcw } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** How long the three dots stay before an answer, in ms. */
const TYPING = 700;
/** Suggestions shown at the start, then after each answer. */
const FIRST_SUGGESTIONS = 4;
const NEXT_SUGGESTIONS = 3;

type FaqChatProps = {
  bot: string;
  labels: {
    title: string;
    reset: string;
    you: string;
    greeting: string;
    done: string;
  };
  items: { question: string; answer: string }[];
};

const enter =
  "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 duration-200";

/** Turns the [text](url) links of the content file into real links. */
const withLinks = (text: string): ReactNode[] =>
  // Capturing groups keep the link parts: plain, label, url, plain, label, url…
  text.split(/\[([^\]]+)\]\(([^)]+)\)/).map((part, index, parts) => {
    if (index % 3 === 0) return part;
    if (index % 3 === 2) return null;
    return (
      <a
        key={index}
        href={parts[index + 1]}
        className="text-brand decoration-brand/25 hover:decoration-brand focus-visible:outline-brand rounded-sm font-medium underline underline-offset-4 transition-colors focus-visible:outline-2"
      >
        {part}
      </a>
    );
  });

/** Decorative: the label above each bubble already names aaimebot. */
const Avatar = () => (
  <Image
    src="/images/aaimebot.webp"
    alt=""
    width={32}
    height={32}
    className="ring-line size-8 shrink-0 rounded-lg ring-1"
  />
);

const BotMessage = ({
  className,
  name,
  children,
}: {
  className?: string;
  /** Spoken name shown above the bubble, as in a basic chat app */
  name: string;
  children: ReactNode;
}) => (
  <div className={cn("flex items-end gap-2", className)}>
    <Avatar />
    <div className="flex max-w-[86%] min-w-0 flex-col gap-1">
      <span className="text-ink-muted pl-1 text-xs font-medium">{name}</span>
      <div className="bg-ink/[0.07] min-w-0 rounded-2xl rounded-bl-[5px] px-3.5 py-2 wrap-anywhere">
        {children}
      </div>
    </div>
  </div>
);

/**
 * A FAQ told as a chat: the visitor picks a question, aaimebot answers with a
 * text written in advance. The frame has a fixed height, so the page below
 * never moves.
 */
export default function FaqChat({ bot, labels, items }: FaqChatProps) {
  /** Indexes of the questions asked so far, oldest first. */
  const [asked, setAsked] = useState<number[]>([]);
  /** True while the dots stand in for the latest answer. */
  const [typing, setTyping] = useState(false);
  /** Stays false until the first click, so loading the page moves nothing. */
  const used = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const suggestions = useRef<HTMLDivElement>(null);
  const reset = useRef<HTMLButtonElement>(null);

  // Questions left, starting with the ones listed after the latest answer.
  const from = (asked.at(-1) ?? -1) + 1;
  const next = items
    .map((_, offset) => (from + offset) % items.length)
    .filter((index) => !asked.includes(index))
    .slice(0, asked.length > 0 ? NEXT_SUGGESTIONS : FIRST_SUGGESTIONS);
  // Every question has been asked and the last answer is written
  const done = next.length === 0 && !typing;

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setTyping(false), TYPING);
    return () => clearTimeout(timer);
  }, [typing]);

  // The clicked button disappears: hand its focus over right away, before the
  // answer arrives, so a screen reader reads that answer without interruption.
  useEffect(() => {
    if (!used.current) return;
    const target = suggestions.current?.querySelector("button");
    (target ?? reset.current)?.focus({ preventScroll: true });
  }, [asked]);

  // Scrolls inside the frame only, never the page.
  useEffect(() => {
    if (!used.current) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    log.current?.scrollTo({
      top: log.current.scrollHeight,
      behavior: calm ? "auto" : "smooth",
    });
  }, [asked, typing]);

  const ask = (index: number) => {
    used.current = true;
    setAsked([...asked, index]);
    setTyping(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  const startOver = () => {
    setAsked([]);
    setTyping(false);
  };

  return (
    <div className="border-line flex h-[31rem] flex-col overflow-hidden rounded-lg border text-[15px] leading-normal sm:h-[28rem]">
      {/* role="log" announces each new message once. Focusable, to scroll with the arrow keys.
          relative keeps the screen-reader labels inside, or they would lengthen the page. */}
      <div
        ref={log}
        role="log"
        aria-label={labels.title}
        tabIndex={0}
        className="bg-surface focus-visible:outline-brand relative min-h-0 flex-1 [scrollbar-width:thin] overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <div className="flex min-h-full flex-col justify-end gap-2 p-3.5">
          <BotMessage name={bot}>{labels.greeting}</BotMessage>
          {asked.map((index, position) => {
            const waiting = typing && position === asked.length - 1;
            return (
              <div key={index} className="flex flex-col gap-2">
                <p
                  className={cn(
                    "bg-brand text-paper dark:bg-brand/20 dark:text-brand max-w-[86%] self-end rounded-2xl rounded-br-[5px] px-3.5 py-2 wrap-anywhere",
                    enter,
                  )}
                >
                  <span className="sr-only">{labels.you} : </span>
                  {items[index].question}
                </p>
                {waiting ? (
                  <div key="typing" aria-hidden>
                    <BotMessage name={bot} className={enter}>
                      <span className="flex h-[1.5em] items-center gap-1">
                        {[0, 150, 300].map((delay) => (
                          <span
                            key={delay}
                            className="bg-ink-muted size-1.5 animate-pulse rounded-full [animation-duration:1s]"
                            style={{ animationDelay: `${delay}ms` }}
                          />
                        ))}
                      </span>
                    </BotMessage>
                  </div>
                ) : (
                  // A new element, not the dots' one: it is announced whole
                  <BotMessage key="answer" name={bot} className={enter}>
                    {withLinks(items[index].answer)}
                  </BotMessage>
                )}
              </div>
            );
          })}
          {asked.length > 0 && (
            <button
              ref={reset}
              type="button"
              onClick={startOver}
              className="hover:bg-ink/5 hover:text-ink text-ink-muted focus-visible:outline-brand inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 self-end rounded-md px-2.5 font-mono text-xs transition-colors focus-visible:outline-2"
            >
              <RotateCcw className="size-3" aria-hidden />
              {labels.reset}
            </button>
          )}
        </div>
      </div>

      <div
        ref={suggestions}
        className={cn(
          "border-line flex min-h-24 shrink-0 flex-wrap gap-1.5 border-t p-3",
          // The end message is centred in the box; the suggestions stay at the top
          done ? "content-center" : "content-start",
        )}
      >
        {next.map((index) => (
          <Button
            key={index}
            variant="ghost"
            disabled={typing}
            // Keeps the focus on the suggestion while the dots are showing
            focusableWhenDisabled
            onClick={() => ask(index)}
            className={cn(
              quietActionStyles,
              "h-auto min-h-8 max-w-full rounded-2xl py-1 text-left whitespace-normal",
              "focus-visible:border-brand focus-visible:ring-brand/60 dark:hover:bg-surface focus-visible:ring-2",
            )}
          >
            {items[index].question}
          </Button>
        ))}
        {done && (
          <p className="text-ink-muted w-full px-1 text-center text-sm">
            {withLinks(labels.done)}
          </p>
        )}
      </div>
    </div>
  );
}
