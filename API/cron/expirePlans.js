const cron = require('node-cron');
const DB = require('../config/db');

const expirePlansCron = () => {
    //console.log('✅ Plan Expiry Cron Initialized');
  cron.schedule(' 0 * * * *', async () => {
    console.log('Running plan expiry cron...');
    await DB.execute(`
      UPDATE recruiter_plans
      SET is_active = 0
      WHERE is_active = 1
      AND end_date < CURDATE()
    `);
  });
};

module.exports = expirePlansCron;  // ✅ Export function directly
