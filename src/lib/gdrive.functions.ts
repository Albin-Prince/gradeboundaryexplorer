import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getGDriveClient, getGDriveAccessToken } from "./gdrive-client";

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

/**
 * Accept either a bare file ID or any Google Drive/Docs URL that contains
 * the ID in the path segment after /d/.
 *   https://drive.google.com/file/d/FILE_ID/view
 *   https://docs.google.com/document/d/FILE_ID/edit
 *   FILE_ID (bare)
 */
function resolveFileId(input: string): string {
  const match = input.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : input.trim();
}

export const fetchNoteContentFromServer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { gdrive_file_id: string }) =>
    z.object({ gdrive_file_id: z.string().min(1).max(500) }).parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const fileId = resolveFileId(data.gdrive_file_id);
    const client = getGDriveClient();
    const response = await client.files.get(
      { fileId, alt: "media" },
      { responseType: "text" },
    );
    return { content: (response.data as string) || "" };
  });

export const updateNoteContentOnServer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { gdrive_file_id: string; content: string }) =>
    z
      .object({
        gdrive_file_id: z.string().min(1).max(500),
        content: z.string().max(2000000),
      })
      .parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const fileId = resolveFileId(data.gdrive_file_id);
    // Use the Drive REST API directly with fetch instead of the googleapis
    // client — the googleapis multipart stream uploader is unreliable in this
    // SSR runtime and produces "Missing end boundary" / "pipe is not a function"
    // errors regardless of stream type used.
    const token = await getGDriveAccessToken();
    const res = await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "text/plain; charset=utf-8",
        },
        body: data.content,
      },
    );
    if (!res.ok) {
      const msg = await res.text().catch(() => res.statusText);
      throw new Error(`Drive upload failed (${res.status}): ${msg}`);
    }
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
