
const DB = require('../config/db');
const creditConfig = require('../config/creditConfig');

const creditRequired = (feature_key) => {

  return async (req, res, next) => {
    try {

      const { com_id } = req.user;
      const creditCost = creditConfig[feature_key];

      if (creditCost === undefined) {
        return res.status(400).json({
          status: 400,
          message: "Invalid credit feature"
        });
      }

      if (creditCost === 0) {
        return next();
      }

      const [rows] = await DB.execute(
        `SELECT 
         SUM(CASE WHEN type = 'credit' THEN points ELSE 0 END) -
         SUM(CASE WHEN type = 'debit' THEN points ELSE 0 END)
         AS available_credits
         FROM wallet_transactions
         WHERE com_id = ?`,
        [com_id]
      );

      const availableCredits = rows[0].available_credits || 0;

      if (availableCredits < creditCost) {
        return res.status(403).json({
          status: 403,
          message: `Insufficient credits. ${creditCost} credits required.`
        });
      }

      next();

    } catch (error) {
      console.error("Credit Check Error:", error);
      return res.status(500).json({
        status: 500,
        message: "Credit validation failed"
      });
    }
  };

};

module.exports = creditRequired;