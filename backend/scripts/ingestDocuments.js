import dotenv from "dotenv";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import { Document } from "@langchain/core/documents";

import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

import { QdrantVectorStore } from "@langchain/qdrant";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POLICY_DIRECTORY = path.join(
  __dirname,
  "../data/policies"
);

async function ingestDocuments() {
  try {
    console.log("Starting document ingestion...");

    const files = await fs.readdir(POLICY_DIRECTORY);

    const documents = [];

    for (const file of files) {
      if (!file.endsWith(".txt")) continue;

      const filePath = path.join(
        POLICY_DIRECTORY,
        file
      );

      const content = await fs.readFile(
        filePath,
        "utf-8"
      );

      documents.push(
        new Document({
          pageContent: content,

          metadata: {
            source: file,
            type: "government_policy",
          },
        })
      );

      console.log(`Loaded: ${file}`);
    }

    if (documents.length === 0) {
      throw new Error("No policy documents found");
    }

    // Split documents into chunks.

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    const chunks = await splitter.splitDocuments(
      documents
    );

    console.log(`Created ${chunks.length} chunks`);

    // Initialize embedding model.

    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GOOGLE_API_KEY,
      model: "gemini-embedding-001",
      outputDimensionality: 3072,
    });

    // Create the vector collection and insert documents.

    const vectorStore = await QdrantVectorStore.fromDocuments(
      chunks,
      embeddings,
      {
        url: process.env.QDRANT_URL,
        collectionName:
          process.env.QDRANT_COLLECTION || "grievances",
      }
    );

    console.log("Documents successfully stored in Qdrant!");

    return vectorStore;

  } catch (error) {
    console.error(
      "Document ingestion failed:",
      error
    );

    process.exitCode = 1;
  }
}

ingestDocuments();