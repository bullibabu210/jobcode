const DB = require('../../config/db');

/**
 * ✅ CREATE OR GET CHAT
 */
const createOrGetChat = async (req, res) => {
  try {
    const recruiter_id = req.user.recruit_id;
    const { candidate_id } = req.body;

    if (!candidate_id) {
      return res.status(400).json({ message: "candidate_id required" });
    }

    const [[chat]] = await DB.query(`
      SELECT id FROM chats
      WHERE recruiter_id = ? AND candidate_id = ?
      LIMIT 1
    `, [recruiter_id, candidate_id]);

    if (chat) {
      return res.json({
        status: 200,
        chat_id: chat.id,
        isNew: false
      });
    }

    const [result] = await DB.query(`
      INSERT INTO chats (recruiter_id, candidate_id, created_at)
      VALUES (?, ?, NOW())
    `, [recruiter_id, candidate_id]);

    return res.json({
      status: 200,
      chat_id: result.insertId,
      isNew: true
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Chat creation error" });
  }
};

/**
 * ✅ SEND MESSAGE (NO EMAIL)
 */
const sendMessage = async (req, res) => {
  try {
    const sender_id = req.user.recruit_id;
    const { chat_id, message } = req.body;

    if (!chat_id || !message?.trim()) {
      return res.status(400).json({
        message: "chat_id and message required"
      });
    }

    const [[chat]] = await DB.query(`
      SELECT recruiter_id, candidate_id
      FROM chats WHERE id = ?
    `, [chat_id]);

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const receiver_id =
      chat.recruiter_id === sender_id
        ? chat.candidate_id
        : chat.recruiter_id;

    const [result] = await DB.query(`
      INSERT INTO messages (chat_id, sender_id, message, created_at)
      VALUES (?, ?, ?, NOW())
    `, [chat_id, sender_id, message]);

    const newMessage = {
      id: result.insertId,
      chat_id,
      sender_id,
      message,
      created_at: new Date()
    };

    // 🔥 SOCKET ONLY
    global.io.to(`user_${receiver_id}`).emit('new_message', newMessage);

    res.json({
      status: 200,
      message: "Message sent",
      data: newMessage
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Send error" });
  }
};

/**
 * ✅ GET MESSAGES
 */
const getMessages = async (req, res) => {
  try {
    const { chat_id } = req.query;
    const recruiter_id = req.user.recruit_id;

    if (!chat_id) {
      return res.status(400).json({ message: "chat_id required" });
    }

    // ✅ Check chat belongs to recruiter
    const [[chat]] = await DB.query(`
      SELECT id 
      FROM chats 
      WHERE id = ? AND recruiter_id = ?
    `, [chat_id, recruiter_id]);

    if (!chat) {
      return res.status(403).json({
        message: "Unauthorized access to chat"
      });
    }

    // ✅ Fetch messages
    const [rows] = await DB.query(`
      SELECT id, chat_id, sender_id, message, created_at
      FROM messages
      WHERE chat_id = ?
      ORDER BY created_at ASC
    `, [chat_id]);

    res.json({
      status: 200,
      result: rows
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fetch error" });
  }
};

/**
 * ✅ GET CHAT LIST
 */
const getChats = async (req, res) => {
  try {
    const recruiter_id = req.user.recruit_id;

    const [rows] = await DB.query(`
      SELECT 
        c.id AS chat_id,
        u.id AS candidate_id,
        u.name,
        u.last_seen,
        m.message AS last_message,
        m.created_at AS last_time
      FROM chats c
      JOIN users u ON u.user_id = c.candidate_id
      LEFT JOIN messages m ON m.id = (
        SELECT id FROM messages 
        WHERE chat_id = c.id 
        ORDER BY created_at DESC LIMIT 1
      )
      WHERE c.recruiter_id = ?
      ORDER BY m.created_at DESC
    `, [recruiter_id]);

    res.json({
      status: 200,
      result: rows
    });

  } catch (err) {
    res.status(500).json({ message: "Chat list error" });
  }
};

/**
 * ✅ UNREAD COUNT (BASIC)
 */
const getUnreadCount = async (req, res) => {
  try {
    const recruiter_id = req.user.recruit_id;

    const [rows] = await DB.query(`
      SELECT chat_id, COUNT(*) AS unread
      FROM messages
      WHERE sender_id != ?
      GROUP BY chat_id
    `, [recruiter_id]);

    res.json({
      status: 200,
      result: rows
    });

  } catch (err) {
    res.status(500).json({ message: "Unread error" });
  }
};

module.exports = {
  createOrGetChat,
  sendMessage,
  getMessages,
  getChats,
  getUnreadCount
};