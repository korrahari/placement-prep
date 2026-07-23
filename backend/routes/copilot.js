const Chat = require("../models/Chat");
const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");
const mongoose = require("mongoose");
const auth = require("../middleware/auth");

// Apply auth middleware to all copilot routes for user data isolation
router.use(auth);

// In-memory fallback chat store per user when MongoDB is offline
const inMemoryChats = new Map();

// Helper to generate mock AI responses when GROQ key is missing
const generateAiResponse = (question) => {
  const q = question.toLowerCase();
  
  if (q.includes("dsa") || q.includes("algorithm") || q.includes("array") || q.includes("study plan")) {
    return `Here is a structured **7-Day DSA Study Plan** for placements:\n\n` +
           `1. **Day 1-2**: Arrays & Two-Pointers (Two Sum, 3Sum, Container With Most Water)\n` +
           `2. **Day 3-4**: Sliding Window & Fast/Slow Pointers (Longest Substring Without Repeating Characters)\n` +
           `3. **Day 5**: Binary Search & Searching Algorithms\n` +
           `4. **Day 6**: Stack & Queue (Valid Parentheses, Daily Temperatures)\n` +
           `5. **Day 7**: Dynamic Programming & Graph Basics\n\n` +
           `💡 *Pro Tip*: Aim to solve at least 2 LeetCode Medium problems daily on PlacementPrep!`;
  }
  
  if (q.includes("resume") || q.includes("ats")) {
    return `To optimize your resume for **ATS (Applicant Tracking Systems)**:\n\n` +
           `• Use standard section titles: *Skills, Experience, Projects, Education*.\n` +
           `• Quantify your achievements: *"Increased API response speed by 40%"* instead of *"Fixed API"*\n` +
           `• Include relevant tech stack keywords: *React, Node.js, Python, MongoDB, SQL, Docker*.\n` +
           `• Keep formatting simple: Avoid multi-column tables, images, or custom graphics.`;
  }

  if (q.includes("interview") || q.includes("mock") || q.includes("question")) {
    return `Top placement interview preparation tips:\n\n` +
           `1. **Technical Round**: Focus on Data Structures, OOPs concepts, System Design basics, and SQL.\n` +
           `2. **Behavioral Round**: Use the **STAR Method** (Situation, Task, Action, Result) for questions like *"Tell me about a challenging project"*\n` +
           `3. **Mock Interviews**: Practice out-loud coding and system architecture on PlacementPrep's Mock Interview module.`;
  }

  return `Hello! 👋 I am Placement Copilot, your AI assistant.\n\n` +
         `For your query: **"${question}"**\n\n` +
         `Key Recommendations:\n` +
         `1. Review core computer science fundamentals (DSA, DBMS, OS, Computer Networks).\n` +
         `2. Build 2-3 full-stack portfolio projects with production code.\n` +
         `3. Practice timed coding contests to improve speed and accuracy.`;
};

// Ask AI
router.post("/", async (req, res) => {
  try {
    const { question, chatId } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Question is required" });
    }

    const userEmail = (req.user?.email || "guest@placementprep.com").toLowerCase();
    const userId = req.user?._id || req.user?.id;

    let aiAnswer = "";

    if (process.env.GROQ_API_KEY) {
      try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const chatCompletion = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are Placement Copilot, an expert AI assistant for software engineering placement preparation, DSA, resume building, and tech interviews."
            },
            { role: "user", content: question }
          ],
          temperature: 0.5,
          max_tokens: 1024,
        });
        aiAnswer = chatCompletion.choices[0].message.content;
      } catch (groqErr) {
        console.warn("Groq API Error, using fallback:", groqErr.message);
        aiAnswer = generateAiResponse(question);
      }
    } else {
      aiAnswer = generateAiResponse(question);
    }

    const title = question.length > 25 ? question.substring(0, 25) + "..." : question;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      try {
        let chat;
        if (chatId) {
          chat = await Chat.findOne({ _id: chatId, $or: [{ userEmail }, { user: userId }] });
          if (!chat) {
            chat = await Chat.create({ title, userEmail, user: userId, messages: [] });
          }
          chat.messages.push({ question, answer: aiAnswer });
          await chat.save();
        } else {
          chat = await Chat.create({
            title,
            userEmail,
            user: userId,
            messages: [{ question, answer: aiAnswer }],
          });
        }
        return res.json({ answer: aiAnswer, chatId: chat._id });
      } catch (dbErr) {
        console.warn("Mongoose save error, switching to in-memory fallback:", dbErr.message);
      }
    }

    // In-memory user-isolated chat fallback
    let targetChatId = chatId || `chat_${userEmail}_${Date.now()}`;
    let chatData = inMemoryChats.get(targetChatId) || {
      _id: targetChatId,
      userEmail,
      title,
      messages: [],
      createdAt: new Date(),
    };

    chatData.messages.push({ question, answer: aiAnswer });
    inMemoryChats.set(targetChatId, chatData);

    return res.json({
      answer: aiAnswer,
      chatId: targetChatId,
    });

  } catch (error) {
    console.error("Copilot Error:", error);
    res.json({
      answer: generateAiResponse(req.body.question || "help"),
      chatId: req.body.chatId || "chat_" + Date.now(),
    });
  }
});

// Get History for logged-in user
router.get("/history", async (req, res) => {
  try {
    const userEmail = (req.user?.email || "guest@placementprep.com").toLowerCase();
    const userId = req.user?._id || req.user?.id;

    const isDbConnected = mongoose.connection.readyState === 1;
    if (isDbConnected) {
      try {
        const chats = await Chat.find({
          $or: [{ userEmail }, { user: userId }]
        }).sort({ createdAt: -1 });
        return res.json(chats);
      } catch (dbErr) {
        // Fallthrough
      }
    }

    const userChats = Array.from(inMemoryChats.values())
      .filter((c) => c.userEmail === userEmail)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(userChats);
  } catch (error) {
    res.json([]);
  }
});

// Delete All Chats for logged-in user
router.delete("/clear", async (req, res) => {
  try {
    const userEmail = (req.user?.email || "guest@placementprep.com").toLowerCase();
    const userId = req.user?._id || req.user?.id;

    const isDbConnected = mongoose.connection.readyState === 1;
    if (isDbConnected) {
      try {
        await Chat.deleteMany({
          $or: [{ userEmail }, { user: userId }]
        });
      } catch (dbErr) {
        // Fallthrough
      }
    }

    for (const [id, chat] of inMemoryChats.entries()) {
      if (chat.userEmail === userEmail) {
        inMemoryChats.delete(id);
      }
    }

    res.json({ message: "User chat history cleared" });
  } catch (error) {
    res.json({ message: "User chat history cleared" });
  }
});

// Delete One Chat for logged-in user
router.delete("/:id", async (req, res) => {
  try {
    const userEmail = (req.user?.email || "guest@placementprep.com").toLowerCase();
    const userId = req.user?._id || req.user?.id;

    const isDbConnected = mongoose.connection.readyState === 1;
    if (isDbConnected) {
      try {
        await Chat.findOneAndDelete({
          _id: req.params.id,
          $or: [{ userEmail }, { user: userId }]
        });
      } catch (dbErr) {
        // Fallthrough
      }
    }

    const existing = inMemoryChats.get(req.params.id);
    if (existing && existing.userEmail === userEmail) {
      inMemoryChats.delete(req.params.id);
    }

    res.json({ message: "Chat deleted" });
  } catch (error) {
    res.json({ message: "Chat deleted" });
  }
});

module.exports = router;