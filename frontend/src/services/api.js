const API_ENDPOINTS = {
  summarizer: import.meta.env.VITE_SUMMARIZER_API || 'https://thisdevishuman-bart-abstractive-summarizer.hf.space',
  sentiment: import.meta.env.VITE_SENTIMENT_API || 'https://thisdevishuman-lstm-neural-network.hf.space',
  chatbot: import.meta.env.VITE_CHATBOT_API || 'https://thisdevishuman-david-rag-chatbot.hf.space'
}

export async function summarize(text, maxLength = 150, minLength = 40) {
  const response = await fetch(`${API_ENDPOINTS.summarizer}/api/summarize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, max_length: maxLength, min_length: minLength })
  })
  if (!response.ok) throw new Error('Failed to summarize text')
  return response.json()
}

export async function analyzeSentiment(text) {
  const response = await fetch(`${API_ENDPOINTS.sentiment}/api/sentiment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })
  if (!response.ok) throw new Error('Failed to analyze sentiment')
  return response.json()
}

export async function generateText(seedText, numWords = 50, temperature = 1.0) {
  const response = await fetch(`${API_ENDPOINTS.sentiment}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seed_text: seedText, num_words: numWords, temperature })
  })
  if (!response.ok) throw new Error('Failed to generate text')
  return response.json()
}

export async function chat(message) {
  const response = await fetch(`${API_ENDPOINTS.chatbot}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  })
  if (!response.ok) throw new Error('Failed to get response')
  return response.json()
}

export async function clearChatHistory() {
  const response = await fetch(`${API_ENDPOINTS.chatbot}/clear`, {
    method: 'POST'
  })
  if (!response.ok) throw new Error('Failed to clear history')
  return response.json()
}
