"use client";

import { useActionState } from "react";
import { type Result, schedulePost } from "./actions";

export function Form({ channels }: { channels: { id: string; name: string; provider: string }[] }) {
  const [result, action, pending] = useActionState<Result | null, FormData>(schedulePost, null);
  return (
    <form action={action} style={{ display: "grid", gap: "0.75rem" }}>
      <textarea name="text" rows={5} placeholder="What do you want to say?" required />
      <select name="channelId" required>
        {channels.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name} ({c.provider})
          </option>
        ))}
      </select>
      <label>
        Publish at (leave empty to save a draft){" "}
        <input type="datetime-local" name="scheduledAt" />
      </label>
      <button disabled={pending}>{pending ? "Saving..." : "Save"}</button>
      {result && <p role="status">{result.message}</p>}
    </form>
  );
}
