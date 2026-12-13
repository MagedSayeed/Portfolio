"use client";

import { ArrowUp } from "lucide-react";
import { motion, MotionConfig, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useChat } from "@/lib/use-chat";

const pop = {
  initial: { opacity: 0, y: 14, scale: 0.88 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: "spring", duration: 0.45, bounce: 0.25 },
} as const;

const bubble = "max-w-[82%] rounded-[22px] px-[18px] leading-[1.4]";
const magedBubble = `${bubble} self-start rounded-bl-[6px] bg-[#16264b] origin-bottom-left`;
const visitorBubble = `${bubble} self-end rounded-br-[6px] bg-peach text-night origin-bottom-right`;

export function ContactChat() {
  const { lines, phase, placeholder, suggestions, start, answer, send } = useChat();
  const [draft, setDraft] = useState("");
  const chat = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const mainAction = useRef<HTMLButtonElement>(null);
  const visible = useInView(chat, { once: true, amount: 0.3 });
  const asking = phase === "asking";

  // Maged says hello when the visitor gets here.
  useEffect(() => {
    if (visible) start();
  }, [visible, start]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines, phase]);

  // Keep the keyboard where the next answer goes, but never take focus before the visitor has joined in.
  useEffect(() => {
    if (!lines.some(({ from }) => from === "visitor")) return;
    if (phase === "asking") field.current?.focus({ preventScroll: true });
    if (phase === "ready" || phase === "sent") mainAction.current?.focus({ preventScroll: true });
  }, [lines, phase]);

  const submit = (text: string) => {
    if (!asking || !text.trim()) return;
    answer(text);
    setDraft("");
  };

  const handleKeys = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit(draft);
  };

  const actions =
    phase === "ready"
      ? [
          { label: "Send it", run: () => void send(), main: true },
          { label: "Start again", run: start, main: false },
        ]
      : phase === "sent"
        ? [{ label: "Write another", run: start, main: true }]
        : suggestions.map((label) => ({ label, run: () => submit(label), main: false }));

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={chat}
        className="relative flex h-[min(620px,calc(100svh-170px))] min-h-[470px] flex-col overflow-hidden rounded-[30px] border border-[#1c2c52] bg-panel phone:mt-[46px] phone:h-[560px]"
      >
        <div className="flex items-center gap-3.5 border-b border-[#1c2c52] px-[22px] py-4 leading-[1.3]">
          <Image
            src="/images/maged-face.webp"
            alt=""
            width={56}
            height={56}
            className="size-14 flex-none rounded-full bg-[#16264b] shadow-[0_0_0_2px_var(--color-panel),0_0_0_3.5px_var(--color-edge)]"
          />
          <div>
            <p>Maged Sayed</p>
            <p className="text-[15px] text-muted">Your answers go to my email</p>
          </div>
        </div>

        <div
          ref={log}
          role="log"
          aria-label="Messages"
          tabIndex={0}
          className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-[22px] [scrollbar-color:#34466f_transparent] [scrollbar-width:thin] *:first:mt-auto"
        >
          {lines.map(({ id, from, text }) => (
            <motion.p
              key={id}
              {...pop}
              className={`${from === "maged" ? magedBubble : visitorBubble} py-3 wrap-anywhere whitespace-pre-wrap`}
            >
              {text}
            </motion.p>
          ))}
          {phase === "typing" && (
            <motion.p {...pop} aria-label="Maged is typing" className={`${magedBubble} flex gap-[5px] py-[17px]`}>
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  className="size-[7px] rounded-full bg-muted"
                  animate={{ y: [0, -5, 0, 0] }}
                  transition={{ duration: 1, times: [0, 0.3, 0.6, 1], repeat: Infinity, delay: dot * 0.15 }}
                />
              ))}
            </motion.p>
          )}
        </div>

        {actions.length > 0 && (
          <div className="flex flex-wrap gap-2.5 px-[22px] pb-4">
            {actions.map(({ label, run, main }) => (
              <motion.button
                key={label}
                {...pop}
                ref={main ? mainAction : undefined}
                type="button"
                onClick={run}
                className={`btn min-h-11 px-5 ${main ? "btn-light" : ""}`}
              >
                {label}
              </motion.button>
            ))}
          </div>
        )}

        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit(draft);
          }}
          className="flex items-end gap-2.5 border-t border-[#1c2c52] p-3"
        >
          <textarea
            ref={field}
            rows={1}
            aria-label="Your answer"
            value={draft}
            placeholder={placeholder}
            disabled={!asking}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeys}
            className="field-sizing-content max-h-[130px] min-h-[50px] min-w-0 flex-1 resize-none rounded-[25px] border border-[#24355c] bg-[#030b1f] px-[18px] py-3 leading-[1.4] outline-none transition-colors [scrollbar-width:none] placeholder:text-[#8797b8] focus:border-peach disabled:opacity-50"
          />
          <button
            type="submit"
            aria-label="Send answer"
            disabled={!asking}
            className="grid size-[50px] flex-none place-items-center rounded-full bg-ink text-night transition-colors hover:bg-peach disabled:cursor-default disabled:opacity-40"
          >
            <ArrowUp size={22} aria-hidden="true" />
          </button>
        </form>
      </div>
    </MotionConfig>
  );
}
