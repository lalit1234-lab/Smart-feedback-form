// In-memory store for our feedback (acts like a mini-database)
let feedbackDB = [
  {
    id: 1,
    name: 'Sarah Johnson',
    message: 'The new design looks absolutely stunning. The glassmorphism effects are a nice touch!',
    rating: 5,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 2,
    name: 'Michael Chen',
    message: 'Really responsive and fast, but I would love to see a dark mode toggle in the future.',
    rating: 4,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  }
];

let nextId = 3;

/**
 * Server Action for handling feedback submission.
 * Simulates a small network delay to test loading states.
 * 
 * @param {Array} previousState - The previous array of feedback items (from useActionState)
 * @param {FormData} formData - The submitted form data
 * @returns {Object} An object containing the new feedback list and potentially a success/error message
 */
export async function submitFeedback(previousState, formData) {
  // Simulate network latency (Server Action delay)
  await new Promise((resolve) => setTimeout(resolve, 800));

  const name = formData.get('name')?.trim();
  const message = formData.get('message')?.trim();
  const rating = parseInt(formData.get('rating'), 10);

  // Basic validation
  if (!name || !message || !rating) {
    return {
      success: false,
      error: 'Please fill out all fields.',
      data: previousState?.data || feedbackDB,
    };
  }

  // Create new feedback entry
  const newFeedback = {
    id: nextId++,
    name,
    message,
    rating,
    createdAt: new Date().toISOString(),
  };

  // Prepend to show latest at top
  feedbackDB = [newFeedback, ...feedbackDB];

  return {
    success: true,
    message: 'Feedback submitted successfully!',
    data: [...feedbackDB], // Return a fresh copy of the data
  };
}

/**
 * Helper to get the initial feedback list.
 */
export async function getFeedback() {
  // Return a copy
  return [...feedbackDB];
}
