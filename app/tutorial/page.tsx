import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works — RAG Studio",
  description: "A complete guide to how documents are stored, retrieved, and used by the AI agent.",
};

/* ─────────────────────────────────────────────
   Small reusable layout pieces
───────────────────────────────────────────── */

function Section({
  id,
  emoji,
  title,
  subtitle,
  children,
}: {
  id: string;
  emoji: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 mb-16">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{emoji}</span>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      {subtitle && <p className="text-gray-500 mb-6 ml-10">{subtitle}</p>}
      <div className="ml-10">{children}</div>
    </section>
  );
}

function Callout({
  icon,
  color,
  title,
  children,
}: {
  icon: string;
  color: string;
  title: string;
  children: React.ReactNode;
}) {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 border-blue-200 text-blue-900",
    green: "bg-green-50 border-green-200 text-green-900",
    purple: "bg-purple-50 border-purple-200 text-purple-900",
    orange: "bg-orange-50 border-orange-200 text-orange-900",
    gray: "bg-gray-50 border-gray-200 text-gray-900",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-900",
  };
  return (
    <div className={`border rounded-xl p-4 mb-4 ${colors[color]}`}>
      <p className="font-semibold mb-1">
        {icon} {title}
      </p>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="bg-gray-900 text-gray-100 rounded-xl p-4 text-sm overflow-x-auto mb-4 leading-relaxed font-mono">
      {children}
    </pre>
  );
}

function Param({
  name,
  value,
  where,
  effect,
}: {
  name: string;
  value: string;
  where: string;
  effect: string;
}) {
  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="py-3 pr-4 font-mono text-sm text-purple-700 whitespace-nowrap">{name}</td>
      <td className="py-3 pr-4 font-mono text-sm text-blue-700 whitespace-nowrap">{value}</td>
      <td className="py-3 pr-4 text-sm text-gray-500 whitespace-nowrap">{where}</td>
      <td className="py-3 text-sm text-gray-700">{effect}</td>
    </tr>
  );
}

function FlowStep({
  step,
  label,
  sub,
  color,
}: {
  step: string;
  label: string;
  sub: string;
  color: string;
}) {
  const colors: Record<string, string> = {
    blue: "bg-blue-100 border-blue-300 text-blue-900",
    green: "bg-green-100 border-green-300 text-green-900",
    purple: "bg-purple-100 border-purple-300 text-purple-900",
    orange: "bg-orange-100 border-orange-300 text-orange-900",
    teal: "bg-teal-100 border-teal-300 text-teal-900",
    rose: "bg-rose-100 border-rose-300 text-rose-900",
  };
  return (
    <div className="flex flex-col items-center text-center w-28 shrink-0">
      <div
        className={`w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center mb-2 ${colors[color]}`}
      >
        <span className="text-xs font-bold uppercase tracking-wide opacity-60 mb-0.5">{step}</span>
        <span className="text-xl">{label}</span>
      </div>
      <span className="text-xs text-gray-500 leading-tight">{sub}</span>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center self-start mt-8 shrink-0">
      <div className="text-gray-400 text-xl">→</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Table of contents
───────────────────────────────────────────── */
const TOC = [
  { id: "big-picture", label: "The Big Picture" },
  { id: "upload", label: "Step 1 — Uploading a Document" },
  { id: "parse", label: "Step 2 — Parsing the File" },
  { id: "chunking", label: "Step 3 — Chunking" },
  { id: "embedding", label: "Step 4 — Embedding (text → numbers)" },
  { id: "weaviate", label: "Step 5 — Storing in Weaviate" },
  { id: "question", label: "Step 6 — Asking a Question" },
  { id: "agent", label: "Step 7 — The AI Agent & MCP" },
  { id: "mcp-tools", label: "MCP Tools Reference" },
  { id: "parameters", label: "All the Key Parameters" },
  { id: "apis", label: "The APIs Powering Everything" },
];

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function TutorialPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* ── Hero ── */}
      <div className="mb-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-3">
          Complete Technical Guide
        </p>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          How Does RAG Actually Work?
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          From dropping a PDF to getting a smart, sourced answer from the AI — every step
          explained clearly, with all the technical details.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-block text-sm text-blue-600 hover:underline"
          >
            ← Back to Upload
          </Link>
        </div>
      </div>

      {/* ── Table of Contents ── */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-14">
        <h2 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
          On this page
        </h2>
        <ol className="grid sm:grid-cols-2 gap-1">
          {TOC.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-sm text-blue-600 hover:underline flex gap-2 items-start"
              >
                <span className="text-gray-400 shrink-0">{i + 1}.</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </div>

      {/* ═══════════════════════════════════════
          SECTION 1 — Big Picture
      ═══════════════════════════════════════ */}
      <Section
        id="big-picture"
        emoji="🗺️"
        title="The Big Picture"
        subtitle="Before diving in — here's what the whole system does in one sentence."
      >
        <Callout icon="💡" color="blue" title="The core idea">
          <p>
            <strong>RAG = Retrieval Augmented Generation.</strong> Instead of an AI trying to remember
            everything in its training data, we give it a private library of <em>your</em> documents,
            let it search that library for relevant pieces, and then use those pieces to write a
            precise, sourced answer.
          </p>
        </Callout>

        <Callout icon="📚" color="yellow" title="The librarian analogy">
          <p>
            Imagine the world&apos;s smartest librarian. You walk in and ask: <em>&quot;What were the
            contract terms for Acme Corp?&quot;</em> The librarian doesn&apos;t guess — they walk to
            the filing cabinet, pull out the exact pages, read them, and then explain the answer
            to you in plain English. That&apos;s RAG.
          </p>
        </Callout>

        {/* Big flow diagram */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-6">
            Full system flow
          </p>

          <div className="mb-6">
            <p className="text-xs font-bold text-gray-500 uppercase mb-3">📥 Ingestion path (one-time, when you upload)</p>
            <div className="flex flex-wrap gap-3 items-start">
              <FlowStep step="1" label="📄" sub="Your file (PDF, DOCX…)" color="blue" />
              <Arrow />
              <FlowStep step="2" label="📝" sub="Parse to plain text" color="blue" />
              <Arrow />
              <FlowStep step="3" label="✂️" sub="Split into 500-token chunks" color="blue" />
              <Arrow />
              <FlowStep step="4" label="🔢" sub="Embed each chunk → 1536 numbers" color="blue" />
              <Arrow />
              <FlowStep step="5" label="🗄️" sub="Store in Weaviate" color="blue" />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-500 uppercase mb-3">💬 Query path (every time you ask a question)</p>
            <div className="flex flex-wrap gap-3 items-start">
              <FlowStep step="6" label="❓" sub="User question" color="purple" />
              <Arrow />
              <FlowStep step="7" label="🔢" sub="Embed the question" color="purple" />
              <Arrow />
              <FlowStep step="8" label="🔍" sub="Hybrid search Weaviate" color="purple" />
              <Arrow />
              <FlowStep step="9" label="📋" sub="Top-5 relevant chunks" color="purple" />
              <Arrow />
              <FlowStep step="10" label="🤖" sub="GPT-4o writes the answer" color="purple" />
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 2 — Upload
      ═══════════════════════════════════════ */}
      <Section
        id="upload"
        emoji="📤"
        title="Step 1 — Uploading a Document"
        subtitle="What happens the moment you drop a file into the upload box."
      >
        <p className="text-gray-700 mb-4 leading-relaxed">
          When you drop a file on the upload page, your browser sends it as a{" "}
          <code className="bg-gray-100 px-1 rounded text-sm font-mono">multipart/form-data</code>{" "}
          HTTP POST request to the Next.js app running at{" "}
          <code className="bg-gray-100 px-1 rounded text-sm font-mono">localhost:3000</code>. Along
          with the file, it also sends the <strong>collection name</strong> (AccountNotes,
          ProductPromos, or Contracts) and any <strong>account identifiers</strong> you filled in.
        </p>

        <p className="text-gray-700 mb-4 leading-relaxed">
          Next.js is just a pass-through here — its API route immediately forwards the entire
          request to the Python FastAPI server at{" "}
          <code className="bg-gray-100 px-1 rounded text-sm font-mono">localhost:8001</code>. The
          Python side does the real work.
        </p>

        <Code>{`# What the browser sends to /api/upload
POST /api/upload
Content-Type: multipart/form-data

file=<binary file data>
collection=AccountNotes
account_id=ACC-001                    # optional
salesforce_account_id=001Dn00000XYZ  # optional

# Next.js forwards it to:
POST http://localhost:8001/upload`}</Code>

        <Callout icon="🐍" color="green" title="Why Python handles the real work">
          <p>
            Python has much better libraries for reading PDFs and Word documents than JavaScript.
            The Python server uses <strong>PyMuPDF</strong> (one of the fastest PDF libraries
            available) and <strong>python-docx</strong> for Word files. JavaScript libraries for
            this are less reliable, especially for complex PDFs with tables, columns, or special
            fonts.
          </p>
        </Callout>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 3 — Parsing
      ═══════════════════════════════════════ */}
      <Section
        id="parse"
        emoji="📝"
        title="Step 2 — Parsing the File"
        subtitle="Turning a binary file into readable text."
      >
        <p className="text-gray-700 mb-4 leading-relaxed">
          A PDF or Word document is <em>not</em> plain text — it&apos;s a complex binary format
          full of layout instructions, fonts, images, and metadata. Before we can do anything with
          the content, we need to extract just the words.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {[
            {
              ext: ".pdf",
              lib: "PyMuPDF (fitz)",
              how: "Opens each page, extracts text in reading order. Handles multi-column layouts, headers/footers.",
              color: "red",
            },
            {
              ext: ".docx",
              lib: "python-docx",
              how: "Reads each paragraph object in sequence. Preserves paragraph breaks, skips empty lines.",
              color: "blue",
            },
            {
              ext: ".txt / .md",
              lib: "Built-in decode",
              how: "Direct UTF-8 decode. No parsing needed — it's already plain text.",
              color: "green",
            },
          ].map((f) => (
            <div key={f.ext} className="bg-white rounded-xl border border-gray-200 p-4">
              <p className="font-mono font-bold text-gray-800 mb-1">{f.ext}</p>
              <p className="text-xs text-gray-400 mb-2">{f.lib}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{f.how}</p>
            </div>
          ))}
        </div>

        <Code>{`# weaviate_mcp/parsers.py
import fitz          # PyMuPDF
import docx, io

def parse(content: bytes, filename: str) -> str:
    ext = filename.lower().rsplit(".", 1)[-1]

    if ext == "pdf":
        doc = fitz.open(stream=content, filetype="pdf")
        pages = [page.get_text() for page in doc]   # one string per page
        doc.close()
        return "\\n".join(pages)

    if ext == "docx":
        doc = docx.Document(io.BytesIO(content))
        return "\\n".join(
            p.text for p in doc.paragraphs if p.text.strip()
        )

    return content.decode("utf-8", errors="replace")  # txt, md`}</Code>

        <p className="text-gray-600 text-sm leading-relaxed">
          The result is one big string of plain text — the full document content, ready for
          the next step.
        </p>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 4 — Chunking
      ═══════════════════════════════════════ */}
      <Section
        id="chunking"
        emoji="✂️"
        title="Step 3 — Chunking"
        subtitle="Splitting a big document into bite-sized pieces."
      >
        <Callout icon="🤔" color="yellow" title="Why can't we just store the whole document?">
          <p>
            Two reasons: <strong>(1) Precision.</strong> If you search a 50-page contract, you
            don&apos;t want all 50 pages back — you want the exact paragraph that answers your
            question. <strong>(2) Context window limits.</strong> AI models can only read a certain
            amount of text at once (like a page limit). Chunks keep things focused and fast.
          </p>
        </Callout>

        <p className="text-gray-700 mb-4 leading-relaxed">
          We split the text using <strong>tokens</strong>, not words. A token is roughly ¾ of a
          word on average — the word &quot;chocolate&quot; is 1 token, &quot;unbelievable&quot; is
          2 tokens. We use OpenAI&apos;s <strong>tiktoken</strong> library with the{" "}
          <code className="bg-gray-100 px-1 rounded text-sm font-mono">cl100k_base</code> encoding
          (the same tokeniser used by GPT-4) to count tokens precisely.
        </p>

        {/* Visual chunk diagram */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5">
          <p className="text-xs text-gray-400 font-semibold uppercase mb-3">
            A 1,100-token document split into chunks (size=500, overlap=50)
          </p>
          <div className="flex gap-1 flex-wrap">
            {[
              { label: "Chunk 0", range: "tokens 0–499", color: "bg-blue-200 text-blue-800" },
              { label: "Chunk 1", range: "tokens 450–949", color: "bg-green-200 text-green-800" },
              { label: "Chunk 2", range: "tokens 900–1099", color: "bg-orange-200 text-orange-800" },
            ].map((c) => (
              <div key={c.label} className={`rounded-lg px-3 py-2 text-xs font-medium ${c.color}`}>
                <p className="font-bold">{c.label}</p>
                <p className="opacity-70">{c.range}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">
            The 50-token <strong>overlap</strong> means consecutive chunks share some text, so ideas
            that span a boundary don&apos;t get split apart and lose their meaning.
          </p>
        </div>

        <Code>{`# weaviate_mcp/chunker.py
import tiktoken

_enc = tiktoken.get_encoding("cl100k_base")  # GPT-4 tokeniser

def chunk(text: str, size: int = 500, overlap: int = 50) -> list[str]:
    tokens = _enc.encode(text)     # text → list of token IDs
    chunks = []
    start = 0

    while start < len(tokens):
        end = min(start + size, len(tokens))
        chunks.append(_enc.decode(tokens[start:end]))  # IDs → text
        if end == len(tokens):
            break
        start += size - overlap    # slide window, keeping overlap

    return chunks`}</Code>

        <p className="text-gray-600 text-sm">
          Each chunk becomes one <em>row</em> in Weaviate, with its own embedding vector. A
          100-page contract might produce ~300 chunks; a short note might produce just 1.
        </p>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 5 — Embedding
      ═══════════════════════════════════════ */}
      <Section
        id="embedding"
        emoji="🔢"
        title="Step 4 — Embedding (Text → Numbers)"
        subtitle="The magic step that lets computers understand meaning."
      >
        <Callout icon="🗺️" color="blue" title="The map analogy">
          <p>
            Imagine a giant map where every sentence in every language in the world has a spot.
            Sentences with similar <em>meanings</em> end up close together on the map, even if
            they use different words. &quot;The agreement was signed&quot; and &quot;The contract
            was executed&quot; land very near each other. &quot;My cat is orange&quot; lands far
            away.
          </p>
          <p className="mt-2">
            An <strong>embedding</strong> is just the GPS coordinates of a piece of text on that
            map — a list of 1,536 decimal numbers. That&apos;s it.
          </p>
        </Callout>

        <p className="text-gray-700 mb-4 leading-relaxed">
          We use <strong>OpenAI&apos;s text-embedding-3-small</strong> model. For each chunk of
          text, Weaviate automatically calls the OpenAI Embeddings API and gets back a vector of
          1,536 numbers. This vector is stored alongside the text in Weaviate.
        </p>

        <Code>{`# This happens automatically inside Weaviate — you don't call it yourself.
# Weaviate sends this HTTP request to OpenAI on your behalf:

POST https://api.openai.com/v1/embeddings
Authorization: Bearer sk-...
{
  "input": "The agreement shall remain in effect for 24 months...",
  "model": "text-embedding-3-small"   # produces 1,536 numbers
}

# OpenAI responds with:
{
  "data": [{
    "embedding": [0.0023, -0.0198, 0.0471, ... ]   # 1,536 numbers
  }]
}`}</Code>

        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          {[
            { label: "Model", value: "text-embedding-3-small", note: "OpenAI's fast, cost-efficient model" },
            { label: "Dimensions", value: "1,536 numbers", note: "Each number is a float32 (4 bytes)" },
            { label: "Total bytes", value: "~6 KB per chunk", note: "Stored alongside the text in Weaviate" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-400 mb-1">{s.label}</p>
              <p className="font-bold text-gray-900 text-sm mb-1">{s.value}</p>
              <p className="text-xs text-gray-500">{s.note}</p>
            </div>
          ))}
        </div>

        <Callout icon="⚙️" color="gray" title="Who controls the embedding model?">
          <p>
            The embedding model is configured in <strong>Weaviate&apos;s collection schema</strong>{" "}
            (in <code className="font-mono text-xs">weaviate_mcp/schema.py</code>) and in the{" "}
            <strong>Docker container</strong> via the{" "}
            <code className="font-mono text-xs">text2vec-openai</code> module. Weaviate intercepts
            every write (insert) and every read (search query) and calls OpenAI automatically.
            Your code never has to call the Embeddings API directly.
          </p>
        </Callout>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 6 — Weaviate
      ═══════════════════════════════════════ */}
      <Section
        id="weaviate"
        emoji="🗄️"
        title="Step 5 — Storing in Weaviate"
        subtitle="The vector database that holds all your document knowledge."
      >
        <p className="text-gray-700 mb-4 leading-relaxed">
          Weaviate is a <strong>vector database</strong>. Unlike a regular database that stores
          rows of data and searches by exact values (like SQL), Weaviate can search by{" "}
          <em>meaning</em>. When you search for &quot;contract termination clause&quot;, Weaviate
          finds chunks about ending agreements even if none of them use those exact words.
        </p>

        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5">
          <p className="text-xs text-gray-400 font-semibold uppercase mb-3">
            What one stored object looks like in Weaviate
          </p>
          <Code>{`{
  "id": "f3a1b2c4-...",          # UUID — unique ID for this chunk
  "collection": "Contracts",

  # ── Text properties ──────────────────────────────────
  "title": "acme_corp_agreement_2024.pdf",
  "source": "acme_corp_agreement_2024.pdf",
  "content": "The agreement shall remain in effect for 24 months
               from the effective date, unless terminated earlier
               by either party with 30 days written notice...",
  "chunk_index": 4,              # this is the 5th chunk (0-indexed)
  "total_chunks": 12,            # the full doc has 12 chunks

  # ── Account identifiers (filter fields, not vectorised) ──
  "account_id": "ACC-001",
  "salesforce_account_id": "001Dn00000XYZ",

  # ── Vector (added automatically by Weaviate) ──────────
  "_vector": [0.0023, -0.0198, 0.0471, ...]  # 1,536 numbers
}`}</Code>
        </div>

        <p className="text-gray-700 mb-4 leading-relaxed">
          We have three separate <strong>collections</strong> (like tables in a SQL database,
          but each has its own vector index):
        </p>
        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          {[
            { name: "AccountNotes", desc: "Internal notes about a specific account", color: "bg-blue-50 border-blue-200 text-blue-800" },
            { name: "ProductPromos", desc: "Product promotional materials and brochures", color: "bg-green-50 border-green-200 text-green-800" },
            { name: "Contracts", desc: "Account contracts and legal agreements", color: "bg-purple-50 border-purple-200 text-purple-800" },
          ].map((c) => (
            <div key={c.name} className={`rounded-xl border p-4 ${c.color}`}>
              <p className="font-bold text-sm mb-1">{c.name}</p>
              <p className="text-xs opacity-80">{c.desc}</p>
            </div>
          ))}
        </div>

        <Callout icon="🔑" color="orange" title="Why are account_id and salesforce_account_id special?">
          <p>
            These two fields are marked <code className="font-mono text-xs">skip_vectorization=True</code>.
            This means Weaviate does <strong>not</strong> include them when generating the embedding
            vector — they are pure filter fields. When searching, you can add a filter like{" "}
            <em>&quot;only return chunks where salesforce_account_id = 001Dn00000XYZ&quot;</em>, and
            Weaviate applies it as an exact-match pre-filter before the vector search. This is much
            faster than embedding the ID and searching for it semantically (which wouldn&apos;t work
            anyway — IDs have no semantic meaning).
          </p>
        </Callout>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 7 — Asking a Question
      ═══════════════════════════════════════ */}
      <Section
        id="question"
        emoji="❓"
        title="Step 6 — Asking a Question"
        subtitle="How a user's question becomes a smart, sourced answer."
      >
        <p className="text-gray-700 mb-6 leading-relaxed">
          When you type a question in the agent&apos;s chat interface, a six-step process runs in
          about 2–5 seconds:
        </p>

        <div className="space-y-4">
          {[
            {
              n: "1",
              title: "Query embedding",
              color: "bg-blue-50 border-blue-200",
              body: (
                <>
                  Your question (&quot;What is the notice period in the Acme contract?&quot;) is
                  sent to OpenAI&apos;s Embeddings API and turned into a 1,536-number vector — just
                  like the chunks were. Now we have numbers that represent the{" "}
                  <em>meaning of the question</em>.
                </>
              ),
            },
            {
              n: "2",
              title: "Hybrid search in Weaviate",
              color: "bg-purple-50 border-purple-200",
              body: (
                <>
                  The query vector is compared against every stored chunk vector using{" "}
                  <strong>cosine similarity</strong> (measuring the angle between two vectors —
                  small angle = similar meaning). Simultaneously, a{" "}
                  <strong>keyword search (BM25)</strong> ranks chunks by how often the exact query
                  words appear. The two scores are blended using the{" "}
                  <code className="font-mono text-xs bg-gray-100 px-1 rounded">alpha</code>{" "}
                  parameter (default: 0.5 = 50% vector, 50% keyword).
                </>
              ),
            },
            {
              n: "3",
              title: "Top-k results returned",
              color: "bg-green-50 border-green-200",
              body: (
                <>
                  The top 5 chunks (controlled by{" "}
                  <code className="font-mono text-xs bg-gray-100 px-1 rounded">limit=5</code>) are
                  returned, each with a relevance score. If you specified an account ID, Weaviate
                  filtered the entire collection to only that account&apos;s documents before
                  searching.
                </>
              ),
            },
            {
              n: "4",
              title: "Context assembly",
              color: "bg-orange-50 border-orange-200",
              body: (
                <>
                  The agent collects the 5 chunk texts and assembles them into a prompt for GPT-4o:
                  <Code>{`System: You are a research assistant...
Retrieved context:
[Chunk from acme_contract.pdf, chunk 4/12]:
"The agreement shall remain in effect for 24 months..."

[Chunk from acme_contract.pdf, chunk 5/12]:
"Either party may terminate with 30 days written notice..."

User: What is the notice period in the Acme contract?`}</Code>
                </>
              ),
            },
            {
              n: "5",
              title: "GPT-4o generates the answer",
              color: "bg-teal-50 border-teal-200",
              body: (
                <>
                  GPT-4o reads the context and the question, and writes an answer that draws
                  directly from the retrieved text. It is instructed to cite the source document
                  and chunk index so you always know where the answer came from.
                </>
              ),
            },
            {
              n: "6",
              title: "Answer returned to you",
              color: "bg-rose-50 border-rose-200",
              body: (
                <>
                  The answer is streamed back through the ADK web UI. You see it appear word by
                  word, and the agent includes citations like &quot;Source: acme_contract.pdf,
                  chunk 4 of 12 (Account: ACC-001)&quot;.
                </>
              ),
            },
          ].map((step) => (
            <div key={step.n} className={`rounded-xl border p-5 ${step.color}`}>
              <p className="font-bold text-gray-800 mb-2">
                <span className="inline-flex w-6 h-6 rounded-full bg-white border border-gray-300 items-center justify-center text-xs font-bold mr-2">
                  {step.n}
                </span>
                {step.title}
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 8 — Agent & MCP
      ═══════════════════════════════════════ */}
      <Section
        id="agent"
        emoji="🤖"
        title="Step 7 — The AI Agent & MCP"
        subtitle="How Google ADK and the Model Context Protocol connect everything."
      >
        <p className="text-gray-700 mb-4 leading-relaxed">
          The AI you chat with isn&apos;t just GPT-4o in a text box. It&apos;s a{" "}
          <strong>Google ADK Agent</strong> — a reasoning engine that can decide to call tools,
          inspect their results, and plan multi-step actions.
        </p>

        <Callout icon="🔧" color="blue" title="What is Google ADK?">
          <p>
            ADK (Agent Development Kit) is Google&apos;s open-source Python framework for building
            AI agents. It wraps an LLM (in our case GPT-4o via LiteLLM) and gives it the ability
            to call <strong>tools</strong> — functions it can invoke, inspect results from, and
            reason about before writing a final answer. The agent decides <em>which</em> tool to
            call, <em>what arguments</em> to pass, and whether to call it again with different
            parameters if the first result wasn&apos;t helpful enough.
          </p>
        </Callout>

        <p className="text-gray-700 mb-4 leading-relaxed">
          The agent&apos;s tools are provided by the <strong>MCP server</strong> — a separate
          Python process running <code className="bg-gray-100 px-1 rounded text-sm font-mono">server.py</code>.
        </p>

        <Callout icon="🔌" color="purple" title="What is MCP (Model Context Protocol)?">
          <p>
            MCP is an open standard (created by Anthropic) that separates the AI&apos;s reasoning
            from its tools. Think of it like a USB standard — any AI can plug into any MCP server
            and use its tools, regardless of who built them.
          </p>
          <p className="mt-2">
            Our MCP server exposes four tools:{" "}
            <code className="font-mono text-xs">search</code>,{" "}
            <code className="font-mono text-xs">retrieve</code>,{" "}
            <code className="font-mono text-xs">list_documents</code>, and{" "}
            <code className="font-mono text-xs">get_stats</code>. Each tool&apos;s parameters and
            return types are automatically documented from Python type annotations, so the agent
            knows exactly how to call them.
          </p>
        </Callout>

        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5">
          <p className="text-xs text-gray-400 font-semibold uppercase mb-3">
            How ADK and MCP communicate
          </p>
          <Code>{`# rag-agent/rag_agent/agent.py

# ADK launches the MCP server as a child process on your machine.
# They communicate over stdin/stdout (the "stdio" transport).
# It's like two programs whispering to each other through a pipe.

MCPToolset(
  connection_params=StdioConnectionParams(
    server_params=StdioServerParameters(
      command="uv",                        # run with uv
      args=["--directory",
            "/path/to/weaviate-mcp",
            "run", "python", "server.py"], # launch this script
      env={**os.environ},                  # pass API keys through
    )
  )
)`}</Code>

          <Code>{`# weaviate-mcp/server.py  (the MCP server)

mcp = FastMCP("weaviate-mcp")

@mcp.tool()   # ← this decorator registers the function as a tool
def search(query: str, collection: str, limit: int = 5,
           alpha: float = 0.5,
           account_id: str | None = None,
           salesforce_account_id: str | None = None) -> dict:
    """Hybrid search over a Weaviate collection."""
    ...

mcp.run(transport="stdio")  # wait for the agent to call tools`}</Code>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="font-bold text-gray-800 mb-2 text-sm">MCP Tools available to the agent</p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li><code className="font-mono text-xs bg-gray-100 px-1 rounded">search()</code> — semantic + keyword search with optional account filter</li>
              <li><code className="font-mono text-xs bg-gray-100 px-1 rounded">retrieve()</code> — fetch one chunk by UUID</li>
              <li><code className="font-mono text-xs bg-gray-100 px-1 rounded">list_documents()</code> — paginate through stored docs</li>
              <li><code className="font-mono text-xs bg-gray-100 px-1 rounded">get_stats()</code> — how many docs are in each collection</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="font-bold text-gray-800 mb-2 text-sm">How the agent reasons</p>
            <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
              <li>Reads your question</li>
              <li>Decides which tool to call and with what args</li>
              <li>Reads the tool&apos;s results</li>
              <li>Decides if more tool calls are needed</li>
              <li>Writes a final answer citing the sources</li>
            </ol>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 8b — MCP Tools Reference
      ═══════════════════════════════════════ */}
      <Section
        id="mcp-tools"
        emoji="🔧"
        title="MCP Tools Reference"
        subtitle="Every tool the AI agent can call — parameters, return shape, and example usage."
      >
        <p className="text-gray-700 mb-6 leading-relaxed">
          The MCP server (<code className="bg-gray-100 px-1 rounded text-sm font-mono">server.py</code>)
          exposes four tools to the agent. The agent sees their names, descriptions, and typed
          parameter schemas automatically — it decides which tool to call and what arguments to
          pass based on your question.
        </p>

        <div className="space-y-8">

          {/* ── search ── */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-blue-50 border-b border-blue-100 px-5 py-4 flex items-center gap-3">
              <code className="font-mono font-bold text-blue-800 text-base">search()</code>
              <span className="text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 font-medium">Most-used tool</span>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Runs a <strong>hybrid search</strong> (vector + keyword) over a single collection.
                The agent calls this first whenever you ask a question — it finds the most relevant
                document chunks and returns them as context for writing the answer.
              </p>

              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Parameters</h4>
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-400">
                    <tr>
                      <th className="px-4 py-2 text-left">Name</th>
                      <th className="px-4 py-2 text-left">Type</th>
                      <th className="px-4 py-2 text-left">Required</th>
                      <th className="px-4 py-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "query", type: "str", req: "Yes", desc: "The search query — a natural-language question or phrase." },
                      { name: "collection", type: "str", req: "Yes", desc: "Which collection to search: AccountNotes, ProductPromos, or Contracts." },
                      { name: "limit", type: "int", req: "No (default 5)", desc: "Max number of chunks to return. More chunks = more context but more tokens." },
                      { name: "alpha", type: "float", req: "No (default 0.5)", desc: "Blend of vector vs. keyword search. 1.0 = pure vector, 0.0 = pure keyword." },
                      { name: "account_id", type: "str | None", req: "No", desc: "Filter to only chunks from this internal account ID (exact match)." },
                      { name: "salesforce_account_id", type: "str | None", req: "No", desc: "Filter to only chunks from this Salesforce account ID (exact match)." },
                    ].map((p) => (
                      <tr key={p.name} className="border-t border-gray-100">
                        <td className="px-4 py-2.5 font-mono text-blue-700 whitespace-nowrap text-xs">{p.name}</td>
                        <td className="px-4 py-2.5 font-mono text-purple-600 whitespace-nowrap text-xs">{p.type}</td>
                        <td className="px-4 py-2.5 text-xs text-gray-500 whitespace-nowrap">{p.req}</td>
                        <td className="px-4 py-2.5 text-xs text-gray-700">{p.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Example call</h4>
                  <Code>{`search(
  query="notice period termination",
  collection="Contracts",
  account_id="ACC-001",
  limit=5,
  alpha=0.6
)`}</Code>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Returns</h4>
                  <Code>{`{
  "results": [
    {
      "id": "f3a1b2c4-...",
      "content": "Either party may terminate...",
      "source": "acme_contract.pdf",
      "chunk_index": 4,
      "total_chunks": 12,
      "account_id": "ACC-001",
      "score": 0.87
    },
    ...
  ],
  "count": 3
}`}</Code>
                </div>
              </div>
            </div>
          </div>

          {/* ── retrieve ── */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-green-50 border-b border-green-100 px-5 py-4 flex items-center gap-3">
              <code className="font-mono font-bold text-green-800 text-base">retrieve()</code>
              <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5 font-medium">Fetch by UUID</span>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Fetches a <strong>single chunk by its UUID</strong>. The agent uses this when it
                already knows the exact object ID (e.g. from a previous <code className="font-mono text-xs bg-gray-100 px-1 rounded">search()</code> result)
                and wants to re-read the full text of that specific chunk without running another search.
              </p>

              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Parameters</h4>
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-400">
                    <tr>
                      <th className="px-4 py-2 text-left">Name</th>
                      <th className="px-4 py-2 text-left">Type</th>
                      <th className="px-4 py-2 text-left">Required</th>
                      <th className="px-4 py-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "id", type: "str", req: "Yes", desc: "The UUID of the Weaviate object to fetch (e.g. from a search result)." },
                      { name: "collection", type: "str", req: "Yes", desc: "The collection the object lives in. Must match the original ingestion collection." },
                    ].map((p) => (
                      <tr key={p.name} className="border-t border-gray-100">
                        <td className="px-4 py-2.5 font-mono text-blue-700 whitespace-nowrap text-xs">{p.name}</td>
                        <td className="px-4 py-2.5 font-mono text-purple-600 whitespace-nowrap text-xs">{p.type}</td>
                        <td className="px-4 py-2.5 text-xs text-gray-500 whitespace-nowrap">{p.req}</td>
                        <td className="px-4 py-2.5 text-xs text-gray-700">{p.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Example call</h4>
                  <Code>{`retrieve(
  id="f3a1b2c4-7e8d-4a2b-9c1f-0d3e5f6a7b8c",
  collection="Contracts"
)`}</Code>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Returns</h4>
                  <Code>{`{
  "id": "f3a1b2c4-...",
  "content": "Either party may terminate...",
  "source": "acme_contract.pdf",
  "title": "acme_contract.pdf",
  "chunk_index": 4,
  "total_chunks": 12,
  "account_id": "ACC-001",
  "salesforce_account_id": "001Dn00000XYZ"
}`}</Code>
                </div>
              </div>
            </div>
          </div>

          {/* ── list_documents ── */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-orange-50 border-b border-orange-100 px-5 py-4 flex items-center gap-3">
              <code className="font-mono font-bold text-orange-800 text-base">list_documents()</code>
              <span className="text-xs bg-orange-100 text-orange-700 rounded-full px-2 py-0.5 font-medium">Browse & paginate</span>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Returns a <strong>paginated list of documents</strong> stored in a collection,
                optionally filtered by account. The agent calls this when the user asks something
                like &quot;What documents do we have for account ACC-001?&quot; or &quot;List all
                contracts in the database.&quot; Unlike <code className="font-mono text-xs bg-gray-100 px-1 rounded">search()</code>,
                this does not rank by relevance — it lists everything.
              </p>

              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Parameters</h4>
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-400">
                    <tr>
                      <th className="px-4 py-2 text-left">Name</th>
                      <th className="px-4 py-2 text-left">Type</th>
                      <th className="px-4 py-2 text-left">Required</th>
                      <th className="px-4 py-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "collection", type: "str", req: "Yes", desc: "Which collection to list: AccountNotes, ProductPromos, or Contracts." },
                      { name: "account_id", type: "str | None", req: "No", desc: "Filter results to only documents belonging to this account ID." },
                      { name: "salesforce_account_id", type: "str | None", req: "No", desc: "Filter results to only documents belonging to this Salesforce account ID." },
                      { name: "limit", type: "int", req: "No (default 20)", desc: "Maximum number of document records to return per page." },
                      { name: "offset", type: "int", req: "No (default 0)", desc: "Number of records to skip — use with limit to paginate through large collections." },
                    ].map((p) => (
                      <tr key={p.name} className="border-t border-gray-100">
                        <td className="px-4 py-2.5 font-mono text-blue-700 whitespace-nowrap text-xs">{p.name}</td>
                        <td className="px-4 py-2.5 font-mono text-purple-600 whitespace-nowrap text-xs">{p.type}</td>
                        <td className="px-4 py-2.5 text-xs text-gray-500 whitespace-nowrap">{p.req}</td>
                        <td className="px-4 py-2.5 text-xs text-gray-700">{p.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Example call</h4>
                  <Code>{`list_documents(
  collection="AccountNotes",
  account_id="ACC-001",
  limit=10,
  offset=0
)`}</Code>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Returns</h4>
                  <Code>{`{
  "documents": [
    {
      "id": "a1b2c3d4-...",
      "source": "acme_notes_q1.pdf",
      "title": "acme_notes_q1.pdf",
      "chunk_index": 0,
      "total_chunks": 3,
      "account_id": "ACC-001"
    },
    ...
  ],
  "total": 7,
  "limit": 10,
  "offset": 0
}`}</Code>
                </div>
              </div>
            </div>
          </div>

          {/* ── get_stats ── */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-purple-50 border-b border-purple-100 px-5 py-4 flex items-center gap-3">
              <code className="font-mono font-bold text-purple-800 text-base">get_stats()</code>
              <span className="text-xs bg-purple-100 text-purple-700 rounded-full px-2 py-0.5 font-medium">Collection counts</span>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                Returns the <strong>total chunk count for every collection</strong> in Weaviate.
                Takes no parameters. The agent calls this when the user asks how many documents
                are in the system, or to orient itself before deciding which collection to search.
                It&apos;s also used by the stats bar on the upload page.
              </p>

              <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Parameters</h4>
              <p className="text-sm text-gray-500 mb-4 italic">None — this tool takes no arguments.</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Example call</h4>
                  <Code>{`get_stats()`}</Code>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">Returns</h4>
                  <Code>{`{
  "collections": {
    "AccountNotes": {
      "count": 42,
      "description": "Internal account notes"
    },
    "ProductPromos": {
      "count": 15,
      "description": "Product promotional materials"
    },
    "Contracts": {
      "count": 87,
      "description": "Account contracts"
    }
  },
  "total_chunks": 144
}`}</Code>
                </div>
              </div>
            </div>
          </div>

        </div>

        <Callout icon="🧠" color="purple" title="How the agent picks which tool to call">
          <p>
            The agent doesn&apos;t follow a hard-coded script. It reads your question and reasons
            about which tool will answer it. A question like <em>&quot;What does the Acme contract
            say about payment terms?&quot;</em> → calls <code className="font-mono text-xs">search()</code>.
            A question like <em>&quot;How many documents do we have?&quot;</em> → calls{" "}
            <code className="font-mono text-xs">get_stats()</code>. It may chain multiple tool
            calls — e.g. calling <code className="font-mono text-xs">get_stats()</code> first to
            confirm a collection exists, then <code className="font-mono text-xs">search()</code>
            to find the answer.
          </p>
        </Callout>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 9 — Parameters
      ═══════════════════════════════════════ */}
      <Section
        id="parameters"
        emoji="🎛️"
        title="All the Key Parameters"
        subtitle="Every number that controls how the system behaves, and what changing it does."
      >
        <div className="space-y-8">

          {/* Chunking */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3 text-base">
              ✂️ Chunking Parameters
              <span className="ml-2 text-xs font-normal text-gray-400">weaviate_mcp/chunker.py</span>
            </h3>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-2 text-left">Parameter</th>
                    <th className="px-4 py-2 text-left">Default</th>
                    <th className="px-4 py-2 text-left">Where set</th>
                    <th className="px-4 py-2 text-left">What it controls</th>
                  </tr>
                </thead>
                <tbody className="px-4">
                  <Param name="size" value="500 tokens" where="chunker.py" effect="How many tokens per chunk. Larger = more context per chunk but less precise retrieval. Smaller = more precise but may split ideas across chunks." />
                  <Param name="overlap" value="50 tokens" where="chunker.py" effect="How many tokens the next chunk shares with the previous one. Prevents ideas at boundaries from being lost. Higher overlap = safer but more storage." />
                  <Param name="encoding" value="cl100k_base" where="chunker.py" effect="The tokeniser (same as GPT-4). Ensures chunk sizes match exactly what the embedding and generation models see." />
                </tbody>
              </table>
            </div>
          </div>

          {/* Embedding */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3 text-base">
              🔢 Embedding Parameters
              <span className="ml-2 text-xs font-normal text-gray-400">weaviate_mcp/schema.py + docker-compose.yml</span>
            </h3>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-2 text-left">Parameter</th>
                    <th className="px-4 py-2 text-left">Default</th>
                    <th className="px-4 py-2 text-left">Where set</th>
                    <th className="px-4 py-2 text-left">What it controls</th>
                  </tr>
                </thead>
                <tbody>
                  <Param name="model" value="text-embedding-3-small" where="schema.py" effect="The OpenAI embedding model. 'small' = 1,536 dimensions, fast and cheap. 'large' = 3,072 dimensions, more accurate but ~2× slower and more expensive." />
                  <Param name="dimensions" value="1,536" where="model default" effect="The length of the vector. More dimensions = finer semantic distinctions. Changing the model changes this." />
                  <Param name="vectorizer" value="text2vec-openai" where="docker-compose.yml" effect="The Weaviate module that calls OpenAI automatically on insert/query. Swap this to use Cohere, Hugging Face, or local models instead." />
                  <Param name="skip_vectorization" value="true (account IDs)" where="schema.py" effect="Prevents account_id and salesforce_account_id from being embedded. They are exact-match filter fields only, not semantic search fields." />
                </tbody>
              </table>
            </div>
          </div>

          {/* Search */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3 text-base">
              🔍 Search Parameters
              <span className="ml-2 text-xs font-normal text-gray-400">weaviate_mcp/tools/search.py</span>
            </h3>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-2 text-left">Parameter</th>
                    <th className="px-4 py-2 text-left">Default</th>
                    <th className="px-4 py-2 text-left">Where set</th>
                    <th className="px-4 py-2 text-left">What it controls</th>
                  </tr>
                </thead>
                <tbody>
                  <Param name="alpha" value="0.5" where="search() tool" effect="Blend ratio for hybrid search. 1.0 = pure vector (semantic meaning). 0.0 = pure BM25 keyword. 0.5 = equal blend. Increase toward 1.0 for conceptual questions; decrease for exact-phrase lookups." />
                  <Param name="limit" value="5" where="search() tool" effect="How many chunks to return. More = more context for GPT-4o but uses more of the context window and costs more tokens. Fewer = faster and cheaper but may miss information." />
                  <Param name="collection" value="(required)" where="search() tool" effect="Which collection to search. The agent picks this from context clues in your question." />
                  <Param name="account_id" value="None" where="search() tool" effect="If provided, adds a Weaviate Filter that restricts results to chunks from this account only. Applied before vector search — very fast." />
                  <Param name="salesforce_account_id" value="None" where="search() tool" effect="Same as account_id but for Salesforce CRM IDs. Both filters can be combined (AND logic)." />
                </tbody>
              </table>
            </div>
          </div>

          {/* Generation */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3 text-base">
              🤖 Generation Parameters
              <span className="ml-2 text-xs font-normal text-gray-400">rag_agent/agent.py</span>
            </h3>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-2 text-left">Parameter</th>
                    <th className="px-4 py-2 text-left">Default</th>
                    <th className="px-4 py-2 text-left">Where set</th>
                    <th className="px-4 py-2 text-left">What it controls</th>
                  </tr>
                </thead>
                <tbody>
                  <Param name="model" value="openai/gpt-4o" where="agent.py" effect="The LLM that reads retrieved chunks and writes the final answer. Can be changed to gpt-4o-mini (cheaper, faster) or any LiteLLM-compatible model." />
                  <Param name="temperature" value="1.0 (ADK default)" where="ADK default" effect="How creative vs. factual the answer is. 0 = always picks the most likely next word (deterministic, factual). 2 = very creative and varied. For RAG, lower is better." />
                  <Param name="instruction" value="See agent.py" where="agent.py" effect="The system prompt that tells the agent its role, how to cite sources, when to use account filters, and how to handle missing information." />
                  <Param name="context window" value="128k tokens (gpt-4o)" where="model limit" effect="The maximum total text the model can read in one call — your question + all retrieved chunks + the system prompt must all fit here. 5 chunks × 500 tokens = 2,500 tokens of context, well within the limit." />
                </tbody>
              </table>
            </div>
          </div>

          {/* Weaviate infra */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3 text-base">
              🗄️ Weaviate Infrastructure Parameters
              <span className="ml-2 text-xs font-normal text-gray-400">docker-compose.yml</span>
            </h3>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-2 text-left">Parameter</th>
                    <th className="px-4 py-2 text-left">Default</th>
                    <th className="px-4 py-2 text-left">Where set</th>
                    <th className="px-4 py-2 text-left">What it controls</th>
                  </tr>
                </thead>
                <tbody>
                  <Param name="WEAVIATE_URL" value="http://localhost:8080" where=".env files" effect="Where the Weaviate server is running. Change this to a Weaviate Cloud URL for a managed, hosted database." />
                  <Param name="port 8080" value="HTTP REST API" where="docker-compose.yml" effect="Used for collection management, schema creation, and document queries/deletes." />
                  <Param name="port 50051" value="gRPC" where="docker-compose.yml" effect="Used by the Python client for fast batch inserts. gRPC is a binary protocol — much faster than HTTP for bulk data." />
                  <Param name="QUERY_DEFAULTS_LIMIT" value="25" where="docker-compose.yml" effect="The default number of results for any Weaviate query if you don't specify a limit. Our code always specifies limit, so this is a safety net." />
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 10 — APIs
      ═══════════════════════════════════════ */}
      <Section
        id="apis"
        emoji="🔗"
        title="The APIs Powering Everything"
        subtitle="Every external service this system calls, what it sends, and what it gets back."
      >
        <div className="space-y-6">

          {/* OpenAI Embeddings */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">🔢</span>
              <div>
                <p className="font-bold text-gray-900">OpenAI Embeddings API</p>
                <code className="text-xs text-gray-400 font-mono">POST https://api.openai.com/v1/embeddings</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3 leading-relaxed">
              Called automatically by Weaviate&apos;s <code className="font-mono text-xs bg-gray-100 px-1 rounded">text2vec-openai</code>{" "}
              module — once per chunk on insert, and once per query on search. Converts text into
              a 1,536-number vector.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">Sends</p>
                <code className="font-mono text-gray-600">{`{ "input": "text...", "model": "text-embedding-3-small" }`}</code>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">Receives</p>
                <code className="font-mono text-gray-600">{`{ "data": [{ "embedding": [0.002, -0.019, ...] }] }`}</code>
              </div>
            </div>
          </div>

          {/* OpenAI Chat */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">💬</span>
              <div>
                <p className="font-bold text-gray-900">OpenAI Chat Completions API</p>
                <code className="text-xs text-gray-400 font-mono">POST https://api.openai.com/v1/chat/completions</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3 leading-relaxed">
              Called by LiteLLM (inside Google ADK) when the agent writes a response. Receives
              the full conversation including the retrieved document context, and returns the
              generated answer token by token.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">Sends</p>
                <code className="font-mono text-gray-600 whitespace-pre-wrap">{`{ "model": "gpt-4o",
  "messages": [
    {"role": "system", "content": "..."},
    {"role": "user", "content": "..."},
    {"role": "tool", "content": "...retrieved chunks..."}
  ] }`}</code>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">Receives</p>
                <code className="font-mono text-gray-600 whitespace-pre-wrap">{`{ "choices": [{
    "message": {
      "content": "The notice period is..."
    }
  }] }`}</code>
              </div>
            </div>
          </div>

          {/* Weaviate */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">🗄️</span>
              <div>
                <p className="font-bold text-gray-900">Weaviate REST + gRPC API</p>
                <code className="text-xs text-gray-400 font-mono">http://localhost:8080 (REST) · localhost:50051 (gRPC)</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3 leading-relaxed">
              Called by the Python <code className="font-mono text-xs bg-gray-100 px-1 rounded">weaviate-client</code> library.
              REST is used for schema operations (creating collections). gRPC is used for fast
              batch inserts and vector queries — it&apos;s a binary protocol that&apos;s 3–5× faster
              than REST for high-throughput data operations.
            </p>
            <div className="grid sm:grid-cols-3 gap-2 text-xs">
              {[
                { op: "Create schema", method: "REST PUT", path: "/v1/schema" },
                { op: "Insert chunks", method: "gRPC batch", path: "Weaviate.BatchObjects" },
                { op: "Hybrid search", method: "gRPC query", path: "Weaviate.Search" },
                { op: "Delete object", method: "REST DELETE", path: "/v1/objects/{id}" },
                { op: "Aggregate count", method: "REST GraphQL", path: "/v1/graphql" },
                { op: "Fetch by UUID", method: "gRPC query", path: "Weaviate.Get" },
              ].map((o) => (
                <div key={o.op} className="bg-gray-50 rounded-lg p-2">
                  <p className="font-semibold text-gray-700">{o.op}</p>
                  <p className="text-gray-400">{o.method}</p>
                  <code className="text-gray-500">{o.path}</code>
                </div>
              ))}
            </div>
          </div>

          {/* FastAPI Upload API */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">🐍</span>
              <div>
                <p className="font-bold text-gray-900">Our FastAPI Upload API</p>
                <code className="text-xs text-gray-400 font-mono">http://localhost:8001</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3 leading-relaxed">
              Our own Python server that handles file ingestion. Called by the Next.js app (which
              proxies browser uploads to it). All parsing, chunking, and Weaviate insertion happens
              here.
            </p>
            <div className="grid sm:grid-cols-2 gap-2 text-xs">
              {[
                { method: "POST", path: "/upload", desc: "Parse → chunk → embed → store" },
                { method: "GET", path: "/documents?collection=...&account_id=...", desc: "List stored documents with optional account filter" },
                { method: "DELETE", path: "/documents/{id}?collection=...", desc: "Remove a specific chunk by UUID" },
                { method: "GET", path: "/stats", desc: "Document counts per collection" },
              ].map((e) => (
                <div key={e.path} className="bg-gray-50 rounded-lg p-2">
                  <p className="font-mono font-bold text-gray-700">
                    <span className={e.method === "GET" ? "text-green-600" : e.method === "DELETE" ? "text-red-600" : "text-blue-600"}>
                      {e.method}
                    </span>{" "}
                    {e.path}
                  </p>
                  <p className="text-gray-500 mt-0.5">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* MCP */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">🔌</span>
              <div>
                <p className="font-bold text-gray-900">MCP (Model Context Protocol)</p>
                <code className="text-xs text-gray-400 font-mono">stdio transport · JSON-RPC 2.0 messages</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3 leading-relaxed">
              MCP is not a web API — it&apos;s a local inter-process protocol. The ADK agent
              and the MCP server communicate by writing JSON messages to each other&apos;s stdin/stdout,
              structured as JSON-RPC 2.0. The MCP server exposes a list of tools; the agent calls
              them by name with typed arguments.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">Agent → MCP server (tool call)</p>
                <code className="font-mono text-gray-600 whitespace-pre-wrap">{`{
  "method": "tools/call",
  "params": {
    "name": "search",
    "arguments": {
      "query": "notice period",
      "collection": "Contracts",
      "account_id": "ACC-001",
      "limit": 5
    }
  }
}`}</code>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">MCP server → agent (result)</p>
                <code className="font-mono text-gray-600 whitespace-pre-wrap">{`{
  "result": {
    "content": [{
      "type": "text",
      "text": "{ results: [...], count: 3 }"
    }]
  }
}`}</code>
              </div>
            </div>
          </div>

          {/* Google ADK */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">🤖</span>
              <div>
                <p className="font-bold text-gray-900">Google ADK Web UI</p>
                <code className="text-xs text-gray-400 font-mono">http://localhost:8000 · WebSocket + REST</code>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              When you run <code className="font-mono text-xs bg-gray-100 px-1 rounded">adk web</code>,
              Google ADK starts a local server that serves a React chat UI and connects it to your
              agent via WebSocket for streaming responses. Each chat turn is a REST call to the
              ADK server, which runs the agent, which calls MCP tools, which query Weaviate, which
              calls OpenAI — then streams the answer back through the WebSocket to your browser.
            </p>
          </div>
        </div>
      </Section>

      {/* ── Footer nav ── */}
      <div className="border-t border-gray-200 pt-10 mt-4 flex justify-between items-center text-sm">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Back to Upload
        </Link>
        <a href="#big-picture" className="text-gray-400 hover:text-gray-600">
          ↑ Back to top
        </a>
      </div>
    </div>
  );
}
