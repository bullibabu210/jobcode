const Queue = require("bull");

const autoShortlistQueue = new Queue("auto-shortlist", {
  redis: { host: "127.0.0.1", port: 6379 }
});

module.exports = autoShortlistQueue;
