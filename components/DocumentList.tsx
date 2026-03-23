"use client";

import { Collection } from "@/lib/api";

interface Document {
  id: string;
  title: string;
  source: string;
  chunk_index: number;
  total_chunks: number;
  account_id?: string;
  salesforce_account_id?: string;
  collection: Collection;
}

interface Props {
  docs: Document[];
  onDelete: (id: string, collection: Collection) => Promise<void>;
  isLoading?: boolean;
}

const COLLECTION_COLORS: Record<Collection, string> = {
  AccountNotes: "bg-blue-100 text-blue-800",
  ProductPromos: "bg-green-100 text-green-800",
  Contracts: "bg-purple-100 text-purple-800",
};

function groupBySource(docs: Document[]): Document[] {
  const seen = new Set<string>();
  return docs.filter((d) => {
    const key = `${d.collection}::${d.source}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function DocumentList({ docs, onDelete, isLoading }: Props) {
  const grouped = groupBySource(docs);

  if (isLoading) {
    return (
      <div className="mt-8 text-center text-gray-500 text-sm">Loading documents…</div>
    );
  }

  if (grouped.length === 0) {
    return (
      <div className="mt-8 text-center text-gray-400 text-sm py-12 border-2 border-dashed border-gray-200 rounded-xl">
        No documents uploaded yet. Drop a file above to get started.
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        Documents ({grouped.length})
      </h2>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Collection</th>
              <th className="px-4 py-3 text-left">Filename</th>
              <th className="px-4 py-3 text-left">Account ID</th>
              <th className="px-4 py-3 text-left">SF Account ID</th>
              <th className="px-4 py-3 text-right">Chunks</th>
              <th className="px-4 py-3 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {grouped.map((doc) => (
              <tr key={`${doc.collection}::${doc.source}`} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                      COLLECTION_COLORS[doc.collection]
                    }`}
                  >
                    {doc.collection}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-gray-800 max-w-xs truncate">
                  {doc.source}
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {doc.account_id || <span className="text-gray-300">—</span>}
                </td>
                <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                  {doc.salesforce_account_id || <span className="text-gray-300">—</span>}
                </td>
                <td className="px-4 py-3 text-right text-gray-600">
                  {doc.total_chunks}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onDelete(doc.id, doc.collection)}
                    className="text-red-400 hover:text-red-600 text-xs font-medium transition-colors"
                    title="Delete this document"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
