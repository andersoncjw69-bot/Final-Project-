const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');
const auth = require('../middleware/auth');
const Chat = require('../models/Chat');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// @route   POST api/chat/ask
router.post('/ask', auth, async (req, res) => {
  const { subject, message, chatId } = req.body;

  try {
    let chat;
    let messagesHistory = [
      { role: "system", content: `You are an AI Study Coach. Explain concepts in simple language suitable for a student. The current subject is ${subject}.` }
    ];

    if (chatId) {
      chat = await Chat.findById(chatId);
      if (!chat) return res.status(404).json({ msg: 'Chat not found' });
      // Build history for OpenAI
      chat.messages.forEach(m => messagesHistory.push({ role: m.role, content: m.content }));
    } else {
      chat = new Chat({ userId: req.user.id, subject, messages: [] });
    }

    // Add new user message
    messagesHistory.push({ role: "user", content: message });
    chat.messages.push({ role: "user", content: message });

    // Call Gemini
    let promptText = `System: You are an AI Study Coach. Explain concepts in simple language suitable for a student. The current subject is ${subject}.\n\n`;
    if (chatId && chat) {
      chat.messages.forEach(m => {
        promptText += `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}\n`;
      });
    }
    promptText += `User: ${message}\nAssistant:`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: promptText
    });

    const aiResponse = response.text;
    
    // Save AI response
    chat.messages.push({ role: "assistant", content: aiResponse });
    await chat.save();

    res.json({ chat, reply: aiResponse });

  } catch (err) {
    console.error(err);
    // Return a mock response if Gemini fails
    res.json({ 
      reply: `[MOCK AI] This is a mock response because the Gemini API key isn't set up yet. You asked about: ${message}`,
      isMock: true
    });
  }
});

// @route   GET api/chat/history
router.get('/history', auth, async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
