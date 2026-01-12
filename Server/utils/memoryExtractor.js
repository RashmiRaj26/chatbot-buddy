const extractMemory = (message) => {
  const text = message.trim();
  const facts = [];

  const patterns = [
    // "my X is Y"
    {
      regex: /my (.+?) is (.+)/i,
      extractor: (match) => ({
        key: match[1].trim(),
        value: match[2].trim()
      })
    },

    // "I live in Y"
    {
      regex: /i live in (.+)/i,
      extractor: (match) => ({
        key: "location",
        value: match[1].trim()
      })
    },

    // "I like Y"
    {
      regex: /i like (.+)/i,
      extractor: (match) => ({
        key: "likes",
        value: match[1].trim()
      })
    },

    // "I am a/an Y"
    {
      regex: /i am (an? )?(.+)/i,
      extractor: (match) => ({
        key: "identity",
        value: match[2].trim()
      })
    }
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern.regex);
    if (match) {
      facts.push(pattern.extractor(match));
    }
  }

  return facts.length > 0 ? facts : null;
};

module.exports = extractMemory;
