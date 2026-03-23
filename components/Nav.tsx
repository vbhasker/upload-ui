import Link from "next/link";

export function Nav() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-gray-900 text-lg tracking-tight">
          🧠 RAG Studio
        </Link>
        <div className="flex gap-6 text-sm">
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Upload
          </Link>
          <Link
            href="/tutorial"
            className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            How It Works
          </Link>
        </div>
      </div>
    </nav>
  );
}
