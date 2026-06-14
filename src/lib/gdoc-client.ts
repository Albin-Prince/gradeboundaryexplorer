import { extractGoogleDocId, cleanGoogleDocHtml } from "./gdoc-utils";

export async function fetchGDocContent(sourceUrl: string): Promise<string> {
  const docId = extractGoogleDocId(sourceUrl);
  if (!docId) {
    throw new Error("Could not extract Google Doc ID from URL.");
  }

  // Fetch HTML via Google's public export endpoint — no API key needed.
  const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=html`;
  const response = await fetch(exportUrl, { redirect: "follow" });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch Google Doc: ${response.status} ${response.statusText}`,
    );
  }

  const html = await response.text();
  return cleanGoogleDocHtml(html);
}
