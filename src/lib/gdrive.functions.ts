import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getGDriveClient } from "./gdrive-client";

const ERR = "Operation failed. Please try again.";

async function assertAdmin(supabaseClient: any, userId: string) {
  const { data, error } = await supabaseClient
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) throw new Error(ERR);
  if (!data) throw new Error("Unauthorized");
}

export const fetchNoteContentFromServer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { gdrive_file_id: string }) =>
    z.object({ gdrive_file_id: z.string().min(1).max(200) }).parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const client = getGDriveClient();
    const response = await client.files.get(
      { fileId: data.gdrive_file_id, alt: "media" },
      { responseType: "text" },
    );
    return { content: (response.data as string) || "" };
  });

export const updateNoteContentOnServer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { gdrive_file_id: string; content: string }) =>
    z
      .object({
        gdrive_file_id: z.string().min(1).max(200),
        content: z.string().max(2000000),
      })
      .parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const client = getGDriveClient();
    const { Readable } = await import("stream");
    const body = Readable.from([Buffer.from(data.content, "utf8")]);
    await client.files.update({
      fileId: data.gdrive_file_id,
      requestBody: {},
      media: {
        mimeType: "text/plain",
        body,
      },
    });
    return { ok: true };
  });

export const triggerCloudflarePublish = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const webhookUrl = process.env.CLOUDFLARE_DEPLOY_WEBHOOK_URL;
    if (!webhookUrl) {
      throw new Error("CLOUDFLARE_DEPLOY_WEBHOOK_URL is not configured.");
    }
    const res = await fetch(webhookUrl, { method: "POST" });
    if (!res.ok) {
      throw new Error(`Cloudflare deploy webhook returned ${res.status}: ${res.statusText}`);
    }
    return { ok: true };
  });
