// Simulates an LLM response based on user input and current screen context
export async function askAI(userQuery, visibleElements) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("AI sees elements:", visibleElements);

      // Simple keyword matching to simulate "Intelligence"
      if (userQuery.toLowerCase().includes("save")) {
        resolve({
          type: "highlight",
          targetId: "save-btn",
          explanation: "You can save your changes using this button.",
        });
      } else if (userQuery.toLowerCase().includes("delete")) {
        resolve({
          type: "highlight",
          targetId: "delete-btn",
          explanation: "Danger zone! This checks the delete button.",
        });
      } else {
        resolve({
          type: "chat",
          explanation: "I'm not sure which element you mean. Try 'where is save'?",
        });
      }
    }, 800); // Simulate network delay
  });
}