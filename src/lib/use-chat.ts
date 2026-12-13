import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { isEmail, sendMessage, type Message } from "./send-message";

type Step = {
  key: keyof Message;
  ask: (answers: Message) => string;
  placeholder: string;
  suggestions?: string[];
};

const steps: Step[] = [
  { key: "name", ask: () => "Hi, I’m Maged. What’s your name?", placeholder: "Your name" },
  {
    key: "topic",
    ask: ({ name }) => `Nice to meet you, ${name}. What would you like to talk about?`,
    placeholder: "Or write your own",
    suggestions: ["A job", "A project", "Just saying hello"],
  },
  { key: "message", ask: () => "Great. Tell me a little about it.", placeholder: "Your message" },
  { key: "email", ask: () => "What’s your email, so I can reply?", placeholder: "Your email" },
];

const noAnswers: Message = { name: "", topic: "", message: "", email: "" };
const typingTime = 750;
const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

/** `waiting`: not started. `typing`: Maged is writing. `asking`: the visitor answers. */
export type Phase = "waiting" | "typing" | "asking" | "ready" | "sent";
export type ChatLine = { id: number; from: "maged" | "visitor"; text: string };

/** A short conversation that collects a message, one question at a time, and sends it. */
export function useChat() {
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [phase, setPhase] = useState<Phase>("waiting");
  const [stepIndex, setStepIndex] = useState(0);
  const answers = useRef<Message>(noAnswers);
  const nextId = useRef(0);
  // Changes when the conversation restarts or leaves the page, so that late replies are dropped.
  const run = useRef(0);

  const add = useCallback((from: ChatLine["from"], text: string) => {
    const id = nextId.current++;
    setLines((current) => [...current, { id, from, text }]);
  }, []);

  /** Types for a moment, says something, then moves on. */
  const say = useCallback(
    async (text: string, then: Phase) => {
      const id = run.current;
      setPhase("typing");
      await wait(typingTime);
      if (id !== run.current) return;
      add("maged", text);
      setPhase(then);
    },
    [add],
  );

  const goTo = useCallback(
    (index: number) => {
      const step = steps[index];
      if (!step) return say(`Thank you, ${answers.current.name}. Ready to send it to me?`, "ready");

      setStepIndex(index);
      return say(step.ask(answers.current), "asking");
    },
    [say],
  );

  const start = useCallback(() => {
    run.current++;
    answers.current = noAnswers;
    setLines([]);
    void goTo(0);
  }, [goTo]);

  const answer = (value: string) => {
    const text = value.trim();
    const step = steps[stepIndex];
    if (!text || !step || phase !== "asking") return;

    add("visitor", text);
    if (step.key === "email" && !isEmail(text)) {
      void say("That email doesn’t look right. Can you check it?", "asking");
      return;
    }
    answers.current = { ...answers.current, [step.key]: text };
    void goTo(stepIndex + 1);
  };

  const send = async () => {
    const id = run.current;
    add("visitor", "Send it");
    setPhase("typing");

    const sent = await sendMessage(answers.current).then(
      () => true,
      () => false,
    );
    if (id !== run.current) return;
    add(
      "maged",
      sent
        ? "Your message was sent. Thank you!"
        : `Your message was not sent. Please try again, or email me at ${site.email}.`,
    );
    setPhase(sent ? "sent" : "ready");
  };

  useEffect(
    () => () => {
      run.current++;
    },
    [],
  );

  const step = phase === "asking" ? steps[stepIndex] : undefined;

  return { lines, phase, placeholder: step?.placeholder ?? "", suggestions: step?.suggestions ?? [], start, answer, send };
}
