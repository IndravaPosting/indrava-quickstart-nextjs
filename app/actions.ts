"use server";

import { IndravaError } from "@indrava/sdk";
import { indrava } from "@/lib/indrava";

export type Result = { ok: true; message: string } | { ok: false; message: string };

export async function schedulePost(_: Result | null, form: FormData): Promise<Result> {
  const text = String(form.get("text") ?? "").trim();
  const channelId = String(form.get("channelId") ?? "");
  const when = String(form.get("scheduledAt") ?? "");
  if (!text || !channelId) return { ok: false, message: "Write something and pick a channel." };

  try {
    const post = await indrava().posts.save({
      // no date: save a draft, which a key without posts:publish may do
      action: when ? "schedule" : "draft",
      ...(when && { scheduledAt: new Date(when).toISOString() }),
      parts: [{ text }],
      targets: [{ channelId }],
    });
    return { ok: true, message: `Saved post ${post.id}.` };
  } catch (e) {
    if (e instanceof IndravaError) return { ok: false, message: `${e.status}: ${e.message}` };
    throw e;
  }
}
