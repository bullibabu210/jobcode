let embeddingModel = null;

async function getPipeline() {
  const transformers = await import("@xenova/transformers");
  return transformers.pipeline;
}

async function loadEmbeddingModel() {
  if (!embeddingModel) {
    console.log("Loading embedding model ONCE...");

    const pipeline = await getPipeline();

    embeddingModel = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );

    console.log("Embedding model ready");
  }

  return embeddingModel;
}

async function generateEmbedding(text) {
  try {
    if (!text || !text.trim()) {
      return null;
    }

    const model = await loadEmbeddingModel();

    const output = await model(text, {
      pooling: "mean",
      normalize: true
    });

    return Array.from(output.data);

  } catch (err) {
    console.error("Embedding error:", err.message);
    return null;
  }
}

module.exports = {
  generateEmbedding
};