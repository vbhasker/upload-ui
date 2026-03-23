export const COLLECTIONS = ["AccountNotes", "ProductPromos", "Contracts"] as const;
export type Collection = (typeof COLLECTIONS)[number];

export interface DocumentChunk {
  id: string;
  title: string;
  source: string;
  content: string;
  chunk_index: number;
  total_chunks: number;
  account_id?: string;
  salesforce_account_id?: string;
}

export interface DocumentsResponse {
  collection: string;
  documents: DocumentChunk[];
  count: number;
  offset: number;
}

export interface StatsResponse {
  collections: Record<string, number>;
  total: number;
}

export interface UploadResponse {
  filename: string;
  collection: string;
  chunks: number;
  inserted: number;
  failed: number;
  account_id: string | null;
  salesforce_account_id: string | null;
}

export async function fetchDocuments(
  collection: Collection,
  opts?: { accountId?: string; sfAccountId?: string; limit?: number; offset?: number }
): Promise<DocumentsResponse> {
  const params = new URLSearchParams({ collection });
  if (opts?.accountId) params.set("account_id", opts.accountId);
  if (opts?.sfAccountId) params.set("salesforce_account_id", opts.sfAccountId);
  if (opts?.limit != null) params.set("limit", String(opts.limit));
  if (opts?.offset != null) params.set("offset", String(opts.offset));

  const res = await fetch(`/api/documents?${params}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchAllDocuments(): Promise<(DocumentChunk & { collection: Collection })[]> {
  const results = await Promise.all(
    COLLECTIONS.map((col) =>
      fetchDocuments(col, { limit: 100 }).then((r) =>
        r.documents.map((d) => ({ ...d, collection: col }))
      )
    )
  );
  return results.flat();
}

export async function deleteDocument(id: string, collection: Collection): Promise<void> {
  const params = new URLSearchParams({ id, collection });
  const res = await fetch(`/api/documents?${params}`, { method: "DELETE" });
  if (!res.ok) throw new Error(await res.text());
}

export async function fetchStats(): Promise<StatsResponse> {
  const res = await fetch("/api/stats");
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function uploadFile(
  file: File,
  collection: Collection,
  accountId?: string,
  sfAccountId?: string
): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("collection", collection);
  if (accountId) formData.append("account_id", accountId);
  if (sfAccountId) formData.append("salesforce_account_id", sfAccountId);

  const res = await fetch("/api/upload", { method: "POST", body: formData });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Upload failed" }));
    throw new Error(err.error ?? "Upload failed");
  }
  return res.json();
}
