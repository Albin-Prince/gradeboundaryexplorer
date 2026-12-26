import { drive } from "@googleapis/drive";
import { JWT } from "google-auth-library";

function getJwtAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) {
    throw new Error(
      "Google service account credentials not configured. Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY.",
    );
  }
  return new JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/drive"],
  });
}

type DriveAuth = Parameters<typeof drive>[0]["auth"];

export function getGDriveClient() {
  // @googleapis/drive and google-auth-library can resolve two nominal copies of
  // the same JWT type; the runtime client accepts this instance.
  return drive({ version: "v3", auth: getJwtAuth() as unknown as DriveAuth });
}

/** Returns a short-lived Bearer token for direct Drive REST calls. */
export async function getGDriveAccessToken(): Promise<string> {
  const auth = getJwtAuth();
  const { token } = await auth.getAccessToken();
  if (!token) throw new Error("Failed to obtain Google Drive access token.");
  return token;
}

export async function fetchGDriveContent(gdriveFileId: string): Promise<string> {
  const client = getGDriveClient();
  const response = await client.files.get(
    { fileId: gdriveFileId, alt: "media" },
    { responseType: "text" },
  );
  return (response.data as string) || "";
}

export async function exportGoogleDocAsHtml(docId: string): Promise<string> {
  const client = getGDriveClient();
  const response = await client.files.export(
    { fileId: docId, mimeType: "text/html" },
    { responseType: "text" },
  );
  return (response.data as string) || "";
}
