
const quotes = [
  "The best way to predict the future is to create it. - Peter Drucker",
  "Do what you can, with what you have, where you are.  Theodore Roosevelt",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
  "In the middle of every difficulty lies opportunity. - Albert Einstein",
  "Happiness is not something ready-made. It comes from your own actions. - Dalai Lama",
  "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
  "It always seems impossible until it's done. - Nelson Mandela",
  "Don't count the days, make the days count. - Muhammad Ali",
  "If you want to lift yourself up, lift up someone else. - Booker T. Washington",
  "Do something today that your future self will thank you for.",
  "Dream big and dare to fail. - Norman Vaughan",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "Great things never come from comfort zones.",
  "Little things make big days.",
  "Push yourself, because no one else is going to do it for you.",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "Your limitation—it's only your imagination.",
  "Hard work beats talent when talent doesn't work hard. - Tim Notke",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Doubt kills more dreams than failure ever will. - Suzy Kassem",
  "Don't wait for opportunity. Create it.",
  "Success usually comes to those who are too busy to be looking for it. - Henry David Thoreau",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "Act as if what you do makes a difference. It does. - William James",
  "Opportunities don't happen, you create them. - Chris Grosser",
  "Don't limit your challenges. Challenge your limits.",
  "The secret of getting ahead is getting started. - Mark Twain",
  "Don't stop when you're tired. Stop when you're done.",
  "Do what you love and success will follow.",
  "Fall seven times and stand up eight. - Japanese Proverb",
  "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart. - Roy T. Bennett",
  "A winner is a dreamer who never gives up. - Nelson Mandela",
  "Don't wish it were easier. Wish you were better. - Jim Rohn",
  "Courage is one step ahead of fear. - Coleman Young",
  "Big journeys begin with small steps.",
  "Discipline is the bridge between goals and accomplishment. - Jim Rohn",
  "Everything you've ever wanted is on the other side of fear. - George Addair",
  "Great things are done by a series of small things brought together. - Vincent van Gogh",
  "Don't let yesterday take up too much of today. - Will Rogers",
  "The only limit to our realization of tomorrow will be our doubts of today. - Franklin D. Roosevelt"
];

const usedIndexs = new Set()
const quoteElement = document.getElementById("quote")

function generateQuote() {
    const randomIdx = Math.floor(Math.random() * quotes.length)
    const quote = quotes[randomIdx]
    quoteElement.innerHTML = quote;
}
