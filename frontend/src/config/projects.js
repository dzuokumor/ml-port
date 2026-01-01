export const navSections = [
  {
    id: 'nlp',
    label: 'NLP Models',
    projects: [
      {
        id: 'summarizer',
        name: 'Text Summarizer',
        description: 'Abstractive summarization using BART transformer',
        tech: ['BART', 'Transformers', 'PyTorch'],
        path: '/summarizer'
      },
      {
        id: 'sentiment',
        name: 'Sentiment & Text Gen',
        description: 'Sentiment analysis and text generation with LSTM',
        tech: ['LSTM', 'TensorFlow', 'Keras'],
        path: '/sentiment'
      }
    ]
  },
  {
    id: 'rag',
    label: 'RAG Systems',
    projects: [
      {
        id: 'chatbot',
        name: 'Portfolio Assistant',
        description: 'RAG chatbot with FAISS vector search and Mistral LLM',
        tech: ['LangChain', 'FAISS', 'Mistral'],
        path: '/chatbot'
      }
    ]
  }
]

export const allProjects = navSections.flatMap(section => section.projects)
