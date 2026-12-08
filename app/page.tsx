import { indrava } from "@/lib/indrava";
import { Form } from "./form";

export const dynamic = "force-dynamic"; // channels are live data

export default async function Page() {
  const channels = (await indrava().channels.list()).filter((c) => c.status === "active");
  return (
    <main>
      <h1>Schedule a post</h1>
      {channels.length ? (
        <Form channels={channels.map(({ id, name, provider }) => ({ id, name, provider }))} />
      ) : (
        <p>No active channel yet: connect one in the Indrava app.</p>
      )}
    </main>
  );
}
