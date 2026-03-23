"use client";

import { useState, useEffect, useCallback } from "react";
import { DropZone } from "@/components/DropZone";
import { UploadProgress } from "@/components/UploadProgress";
import { DocumentList } from "@/components/DocumentList";
import { StatsBar } from "@/components/StatsBar";
import {
  Collection,
  fetchAllDocuments,
  fetchStats,
  deleteDocument,
  uploadFile,
  StatsResponse,
} from "@/lib/api";

type DocWithCollection = Awaited<ReturnType<typeof fetchAllDocuments>>[number];

export default function Home() {
  const [docs, setDocs] = useState<DocWithCollection[]>([]);
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadingFilename, setUploadingFilename] = useState<string>();
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isLoadingDocs, setIsLoadingDocs] = useState(true);

  const refresh = useCallback(async () => {
    const [allDocs, allStats] = await Promise.all([
      fetchAllDocuments().catch(() => []),
      fetchStats().catch(() => null),
    ]);
    setDocs(allDocs);
    setStats(allStats);
  }, []);

  useEffect(() => {
    refresh().finally(() => setIsLoadingDocs(false));
  }, [refresh]);

  const handleUpload = useCallback(
    async (file: File, collection: Collection, accountId: string, sfAccountId: string) => {
      setIsUploading(true);
      setProgress(10);
      setUploadingFilename(file.name);
      setMessage(null);

      try {
        setProgress(30);
        const result = await uploadFile(
          file,
          collection,
          accountId || undefined,
          sfAccountId || undefined
        );
        setProgress(90);
        await refresh();
        setProgress(100);
        setMessage({
          text: `✓ "${result.filename}" uploaded to ${result.collection} as ${result.chunks} chunks.${
            result.account_id ? ` Account: ${result.account_id}` : ""
          }`,
          type: "success",
        });
      } catch (err) {
        setMessage({
          text: `✗ ${err instanceof Error ? err.message : "Upload failed"}`,
          type: "error",
        });
      } finally {
        setIsUploading(false);
        setProgress(0);
        setUploadingFilename(undefined);
      }
    },
    [refresh]
  );

  const handleDelete = useCallback(
    async (id: string, collection: Collection) => {
      try {
        await deleteDocument(id, collection);
        await refresh();
      } catch (err) {
        setMessage({
          text: `✗ Delete failed: ${err instanceof Error ? err.message : "Unknown error"}`,
          type: "error",
        });
      }
    },
    [refresh]
  );

  return (
    <main className="max-w-5xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Document Upload</h1>
        <p className="mt-2 text-gray-500">
          Upload documents to the Weaviate knowledge base for RAG retrieval.
        </p>
      </div>

      <StatsBar stats={stats} />

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <DropZone onUpload={handleUpload} isUploading={isUploading} />

        {isUploading && (
          <UploadProgress progress={progress} filename={uploadingFilename} />
        )}

        {message && (
          <div
            className={`mt-4 rounded-lg px-4 py-3 text-sm ${
              message.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {message.text}
          </div>
        )}
      </div>

      <DocumentList
        docs={docs}
        onDelete={handleDelete}
        isLoading={isLoadingDocs}
      />
    </main>
  );
}
