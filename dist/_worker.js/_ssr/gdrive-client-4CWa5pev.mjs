import process from "node:process";
import { b as buildExports } from "../_libs/googleapis__drive.mjs";
import { s as srcExports } from "../_libs/google-auth-library.mjs";
function getJwtAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) {
    throw new Error(
      "Google service account credentials not configured. Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY."
    );
  }
  return new srcExports.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/drive"]
  });
}
function getGDriveClient() {
  return buildExports.drive({ version: "v3", auth: getJwtAuth() });
}
async function getGDriveAccessToken() {
  const auth = getJwtAuth();
  const { token } = await auth.getAccessToken();
  if (!token) throw new Error("Failed to obtain Google Drive access token.");
  return token;
}
async function fetchGDriveContent(gdriveFileId) {
  const client = getGDriveClient();
  const response = await client.files.get(
    { fileId: gdriveFileId, alt: "media" },
    { responseType: "text" }
  );
  return response.data || "";
}
export {
  getGDriveAccessToken as a,
  fetchGDriveContent as f,
  getGDriveClient as g
};
