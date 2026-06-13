import { drive } from "@googleapis/drive";
import { JWT } from "google-auth-library";

export function getGDriveClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) {
    throw new Error(
      "Google service account credentials not configured. Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY.",
    );
  }
  const auth = new JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/drive"],
  });
  return drive({ version: "v3", auth });
}

export async function fetchGDriveContent(gdriveFileId: string): Promise<string> {
  const client = getGDriveClient();
  const response = await client.files.get(
    { fileId: gdriveFileId, alt: "media" },
    { responseType: "text" },
  );
  return (response.data as string) || "";
}
