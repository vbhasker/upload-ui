"use client";

interface Props {
  progress: number; // 0-100
  filename?: string;
}

export function UploadProgress({ progress, filename }: Props) {
  return (
    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-blue-800">
          {filename ? `Uploading ${filename}…` : "Uploading…"}
        </span>
        <span className="text-sm text-blue-600">{progress}%</span>
      </div>
      <div className="w-full bg-blue-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
