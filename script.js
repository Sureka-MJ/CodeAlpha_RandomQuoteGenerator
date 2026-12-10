const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    category: "Innovation"
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    category: "Programming"
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
    category: "Design"
  },
  {
    text: "Security is not a product, but a process.",
    author: "Bruce Schneier",
    category: "Cyber Security"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    category: "Perseverance"
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
    category: "Software Engineering"
  },
  {
    text: "Knowledge is power, but enthusiasm pulls the switch.",
    author: "Ivern Ball",
    category: "Learning"
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
    category: "Open Source"
  },
  {
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
    category: "Discipline"
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
    category: "Clean Code"
  }
];

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const quoteCategoryEl = document.getElementById("quote-category");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyBtn = document.getElementById("copy-btn");
const feedbackEl = document.getElementById("feedback");

let currentIndex = -1;

function displayRandomQuote() {
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * quotes.length);
  } while (nextIndex === currentIndex && quotes.length > 1);

  currentIndex = nextIndex;
  const selected = quotes[currentIndex];

  quoteTextEl.textContent = `"${selected.text}"`;
  quoteAuthorEl.textContent = `— ${selected.author}`;
  quoteCategoryEl.textContent = selected.category;
  feedbackEl.textContent = "";
}

async function copyCurrentQuote() {
  const fullQuote = `${quoteTextEl.textContent} ${quoteAuthorEl.textContent}`;
  try {
    await navigator.clipboard.writeText(fullQuote);
    feedbackEl.textContent = "Copied to clipboard!";
    setTimeout(() => {
      feedbackEl.textContent = "";
    }, 2000);
  } catch {
    feedbackEl.textContent = "Unable to copy automatically.";
  }
}

newQuoteBtn.addEventListener("click", displayRandomQuote);
copyBtn.addEventListener("click", copyCurrentQuote);

// Display a random quote immediately when the app opens
displayRandomQuote();