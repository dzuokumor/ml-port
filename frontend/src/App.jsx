import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Summarizer from './pages/Summarizer'
import Sentiment from './pages/Sentiment'
import Chatbot from './pages/Chatbot'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/summarizer" element={<Summarizer />} />
          <Route path="/sentiment" element={<Sentiment />} />
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>
      </main>
    </>
  )
}

export default App
