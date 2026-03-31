function parseTask(text) {
  text = text.toLowerCase();

  if (text.includes("remind")) {
    return { type: "reminder" };
  }

  if (text.includes("summarize")) {
    return { type: "summary" };
  }

  return { type: "general" };
}

module.exports = parseTask;