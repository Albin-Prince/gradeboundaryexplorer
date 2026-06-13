import { google } from "googleapis";

export function getGDriveClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) {
    throw new Error(
      "Google service account credentials not configured. Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY.",
    );
  }
  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/drive"],
  });
  return google.drive({ version: "v3", auth });
}

export async function fetchGDriveContent(gdriveFileId: string): Promise<string> {
  const drive = getGDriveClient();
  const response = await drive.files.get(
    { fileId: gdriveFileId, alt: "media" },
    { responseType: "text" },
  );
  return (response.data as string) || "";
}
