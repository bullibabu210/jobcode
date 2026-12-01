const DB = require("../config/db");

const { generateEmbedding } = require("../services/embeddingService");

async function rebuild() {
  DB.query(
    `
    SELECT user_id, resume_text
    FROM users
    WHERE resume_text IS NOT NULL
    `,
    async (err, users) => {
      if (err) {
        console.error(err);
        return;
      }

      for (const user of users) {
        try {
          const embedding =
            await generateEmbedding(user.resume_text);

          DB.query(
            `
            UPDATE users
            SET embedding = ?
            WHERE user_id = ?
            `,
            [
              JSON.stringify(embedding),
              user.user_id
            ]
          );

          console.log(
            "Updated user:",
            user.user_id
          );

        } catch (e) {
          console.error(
            "Failed user:",
            user.user_id
          );
        }
      }
    }
  );
}

rebuild();