const { ChromaClient } = require("chromadb");
const pdf = require("pdf-parse");
const fs = require("fs").promises;
const path = require("path");
const config = require("../configfile");
const { embeddingFunction } = require("./geminiServices");

const chroma = new ChromaClient({
  path: config.CHROMA_URL,
});

async function initializeCollection() {
  console.log("Initializing ChromaDB collection...");

  try {
    await chroma.deleteCollection({ name: config.COLLECTION_NAME });
    console.log(`Deleted existing collection: ${config.COLLECTION_NAME}`);
  } catch (error) {
    console.log(`No existing collection to delete: ${config.COLLECTION_NAME}`);
  }

  const collection = await chroma.createCollection({
    name: config.COLLECTION_NAME,
    embeddingFunction: embeddingFunction,
  });

  console.log(`Created new collection: ${config.COLLECTION_NAME}`);

  await loadDocuments(collection);
  console.log("Document loading completed.");

  return collection;
}

async function loadDocuments(collection) {
  const files = await fs.readdir(config.DOCUMENT_PATH);
  if (files.length === 0) {
    console.log(`No documents found in directory: ${config.DOCUMENT_PATH}`);
    return;
  }
  console.log(
    `Found ${files.length} files in directory: ${config.DOCUMENT_PATH}`
  );

  for (const file of files) {
    const filePath = path.join(config.DOCUMENT_PATH, file);
    console.log(`Processing file: ${filePath}`);
    try {
      const buffer = await fs.readFile(filePath);
      const text =
        path.extname(file).toLowerCase() === ".pdf"
          ? (await pdf(buffer)).text
          : buffer.toString("utf-8");

      const chunkSize = text
        .split("\n\n")
        .filter((chunk) => chunk.trim() !== "");
      if (chunkSize.length === 0) {
        console.log(`No valid text chunks found in file: ${filePath}`);
        continue;
      }

      console.log(
        `Extracted ${chunkSize.length} text chunks from file: ${filePath}`
      );

      const batchSize = 100;
      for (let i = 0; i < chunkSize.length; i += batchSize) {
        const batch = chunkSize.slice(i, i + batchSize);
        const ids = batch.map((_, j) => `${file}_chunk_${i + j}`);
        const metadatas = batch.map((_, idx) => ({
          source: file,
          chunkIndex: i + idx,
        }));
        await collection.add({
          ids: ids,
          documents: batch,
          metadatas: metadatas,
        });
      }
      console.log(`Inserted chunks from file: ${filePath} into collection.`);
    } catch (error) {
      console.error(`Error processing file ${filePath}:`, error);
    }
  }
}

module.exports = { initializeCollection };