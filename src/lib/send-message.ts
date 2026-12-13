import { site } from "@/data/site";

export type Message = { name: string; topic: string; message: string; email: string };

/** Sends a message to the inbox behind the Web3Forms key. Throws when it was not accepted. */
export async function sendMessage(message: Message) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...message,
      access_key: site.formKey,
      subject: "New message from your portfolio",
      from_name: "Portfolio",
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const result: { success?: boolean; message?: string } = await response.json();

  if (!response.ok || !result.success) throw new Error(result.message ?? "The message was not accepted.");
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@.]+$/.test(value);
