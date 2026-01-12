const UserMemory = require("../models/userMemory.model");
const callGemini = require("../services/gemini.service");
const extractMemory = require("../utils/memoryExtractor");

/* ---------------- MEMORY RECALL ---------------- */
const tryMemoryRecall = (message, memoryFacts) => {
  const text = message.toLowerCase().trim();

  const orMatch = text.match(/did i say (.+?) or (.+)\??$/i);

  if (orMatch) {
    const option1 = orMatch[1].trim().toLowerCase();
    const option2 = orMatch[2].trim().toLowerCase();

    const matchedFact = memoryFacts.find(f =>
      f.value.toLowerCase().includes(option1) ||
      f.value.toLowerCase().includes(option2)
    );

    if (matchedFact) {
      return `You previously mentioned ${matchedFact.value}.`;
    }

    return "I don’t recall mentioning either of those.";
  }

  if (
    text.includes("what do you remember about me") ||
    text.includes("what do you know about me")
  ) {
    if (memoryFacts.length === 0) {
      return "I don’t have any saved information about you yet.";
    }

    return (
      "Here’s what I remember about you:\n" +
      memoryFacts.map(f => `- ${f.key}: ${f.value}`).join("\n")
    );
  }

  const whatIsMatch = text.match(/what is my (.+)\??$/i);

  if (whatIsMatch) {
    const key = whatIsMatch[1].trim().toLowerCase();

    const matchedFact = memoryFacts.find(
      f => f.key.toLowerCase() === key
    );

    if (matchedFact) {
      return `Your ${matchedFact.key} is ${matchedFact.value}.`;
    }

    return `I don’t recall your ${key}.`;
  }

  return null;
};

/* ---------------- MAIN CONTROLLER ---------------- */
const chatController = async (req, res) => {
  const { userId, message } = req.body;

  let memory = await UserMemory.findOne({ userId });
  if (!memory) {
    memory = new UserMemory({ userId, facts: [] });
  }

  // 🔍 MEMORY RECALL FIRST
  const memoryReply = tryMemoryRecall(message, memory.facts);
  if (memoryReply) {
    return res.json({ reply: memoryReply });
  }

  // 🧠 Extract new facts
  const extractedFacts = extractMemory(message);

  let clarificationNeeded = false;
  let clarificationMessage = "";

  if (extractedFacts) {
    for (const fact of extractedFacts) {
      const existingFact = memory.facts.find(
        f => f.key.toLowerCase() === fact.key.toLowerCase()
      );

      if (!existingFact) {
        memory.facts.push({
          key: fact.key,
          value: fact.value,
          confidence: 1
        });
      } else if (
        existingFact.value.toLowerCase() === fact.value.toLowerCase()
      ) {
        existingFact.confidence += 1;
      } else {
        clarificationNeeded = true;
        clarificationMessage = `Earlier you mentioned your ${fact.key} was "${existingFact.value}". 
Now you said "${fact.value}". Should I update it?`;
        break;
      }
    }
  }

  if (clarificationNeeded) {
    await memory.save();
    return res.json({ reply: clarificationMessage });
  }

  await memory.save();

  const memoryText =
    memory.facts.length > 0
      ? memory.facts.map(f => `- ${f.key}: ${f.value}`).join("\n")
      : "No known facts";

  const prompt = `
You are Buddy, a friendly human-like conversational companion.
Never say you are an AI.

Known user facts:
${memoryText}

User: ${message}
chatBuddy:
`;

  const reply = await callGemini(prompt);

  res.json({ reply });
};

module.exports = chatController;
