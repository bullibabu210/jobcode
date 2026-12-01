const qdrant = require("../config/qdrant");

const COLLECTION = "candidate_embeddings";

async function createCollection(vectorSize = 768) {

  try {
    await qdrant.createCollection(COLLECTION, {
      vectors: {
        size: vectorSize,
        distance: "Cosine"
      }
    });
  } catch (err) {
    // Collection already exists
  }
}

async function upsertCandidateEmbedding(userId, embedding) {

  await qdrant.upsert(COLLECTION, {
    wait: true,
    points: [
      {
        id: userId,
        vector: embedding,
        payload: {
          user_id: userId
        }
      }
    ]
  });
}

async function searchSimilarCandidates(searchEmbedding, limit = 50) {

  const result = await qdrant.search(COLLECTION, {
    vector: searchEmbedding,
    limit
  });

  return result;
}

module.exports = {
  createCollection,
  upsertCandidateEmbedding,
  searchSimilarCandidates
};
