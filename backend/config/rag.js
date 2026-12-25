import dotenv from "dotenv";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { QdrantVectorStore } from "@langchain/qdrant";

dotenv.config();

const COLLECTION_NAME =
  process.env.QDRANT_COLLECTION || "grievances";

let embeddings;
let vectorStore;

export async function initializeRAG() {
  if (vectorStore) return vectorStore;

  if (!process.env.GOOGLE_API_KEY) {
    throw new Error("GOOGLE_API_KEY is missing");
  }

  if (!process.env.QDRANT_URL) {
    throw new Error("QDRANT_URL is missing");
  }

  embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-embedding-001",
    outputDimensionality: 3072,
  });

  // Connect to an existing collection.
  vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: process.env.QDRANT_URL,
      collectionName: COLLECTION_NAME,
    }
  );

  console.log("RAG: Qdrant connected successfully");

  return vectorStore;
}

export async function retrieveDocuments(query, limit = 4) {
  if (!vectorStore) {
    throw new Error("RAG has not been initialized");
  }

  if (!query?.trim()) {
    return [];
  }

  const results = await vectorStore.similaritySearchWithScore(
    query,
    limit
  );

  return results.map(([doc, score]) => ({
    text: doc.pageContent,
    metadata: doc.metadata,
    score,
  }));
}

export function getVectorStore() {
  if (!vectorStore) {
    throw new Error("Vector store is not initialized");
  }

  return vectorStore;
}