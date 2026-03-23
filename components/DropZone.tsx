"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { COLLECTIONS, Collection } from "@/lib/api";

interface Props {
  onUpload: (
    file: File,
    collection: Collection,
    accountId: string,
    sfAccountId: string
  ) => Promise<void>;
  isUploading: boolean;
}

const ACCEPTED_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/plain": [".txt"],
  "text/markdown": [".md"],
};

export function DropZone({ onUpload, isUploading }: Props) {
  const [collection, setCollection] = useState<Collection>("AccountNotes");
  const [accountId, setAccountId] = useState("");
  const [sfAccountId, setSfAccountId] = useState("");

  const onDrop = useCallback(
    async (files: File[]) => {
      if (files[0]) {
        await onUpload(files[0], collection, accountId, sfAccountId);
      }
    },
    [onUpload, collection, accountId, sfAccountId]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    multiple: false,
    disabled: isUploading,
  });

  return (
    <div className="space-y-4">
      {/* Collection + Account fields */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Collection <span className="text-red-500">*</span>
          </label>
          <select
            value={collection}
            onChange={(e) => setCollection(e.target.value as Collection)}
            disabled={isUploading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {COLLECTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account ID <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="text"
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
            placeholder="e.g. ACC-001"
            disabled={isUploading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Salesforce Account ID <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="text"
            value={sfAccountId}
            onChange={(e) => setSfAccountId(e.target.value)}
            placeholder="e.g. 001Dn00000XYZ"
            disabled={isUploading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>
      </div>

      {/* Drop area */}
      <div
        {...getRootProps()}
        className={[
          "border-2 border-dashed rounded-xl p-12 text-center transition-colors",
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-gray-400",
          isUploading ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        ].join(" ")}
      >
        <input {...getInputProps()} />
        <div className="text-4xl mb-3">📄</div>
        <p className="text-gray-600 font-medium">
          {isDragActive ? "Drop the file here…" : "Drag & drop a file, or click to browse"}
        </p>
        <p className="text-sm text-gray-400 mt-2">
          PDF · DOCX · TXT · MD — chunked into 500-token segments
        </p>
      </div>
    </div>
  );
}
