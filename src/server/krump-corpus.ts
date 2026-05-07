import corpusText from "./krump-corpus.md?raw";

type Chunk = { text: string; terms: string[] };

const chunks: Chunk[] = corpusText
  .split(/\n\s*\n/g)
  .map((text) => text.trim())
  .filter(Boolean)
  .map((text) => ({
    text,
    terms: text.toLowerCase().split(/[^a-z0-9]+/g).filter(Boolean)
  }));

export function searchCorpus(query: string, k = 4): string[] {
  const q = query.toLowerCase().split(/[^a-z0-9]+/g).filter(Boolean);
  if (q.length === 0) return chunks.slice(0, k).map((c) => c.text);
  return chunks
    .map((chunk) => {
      const score = q.reduce(
        (acc, term) => acc + chunk.terms.filter((t) => t === term).length,
        0
      );
      return { score, text: chunk.text };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((entry) => entry.text);
}
