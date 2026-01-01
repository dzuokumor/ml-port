import { useState } from 'react'
import { summarize } from '../services/api'

const examples = [
  {
    label: 'Quantum Computing',
    text: `Quantum computing represents a fundamental shift in computational paradigms, leveraging the principles of quantum mechanics to process information in ways that classical computers cannot. Unlike traditional bits that exist as either 0 or 1, quantum bits or qubits can exist in superposition, representing both states simultaneously. This property, combined with quantum entanglement where qubits become correlated in ways that have no classical analog, enables quantum computers to perform certain calculations exponentially faster than their classical counterparts. Major technology companies and research institutions worldwide are racing to develop practical quantum computers, with potential applications ranging from drug discovery and materials science to cryptography and optimization problems. However, significant challenges remain, including maintaining qubit coherence, reducing error rates, and scaling up the number of qubits while maintaining their quantum properties.`
  },
  {
    label: 'Climate Economics',
    text: `The economic implications of climate change represent one of the most significant challenges facing global policymakers in the 21st century. Rising temperatures, extreme weather events, and sea-level rise threaten to disrupt agricultural systems, damage infrastructure, and displace millions of people worldwide. Economic models suggest that without significant intervention, climate change could reduce global GDP by up to 23% by 2100, with developing nations bearing a disproportionate share of the burden. The transition to a low-carbon economy presents both challenges and opportunities, requiring massive investments in renewable energy, energy efficiency, and sustainable infrastructure. Carbon pricing mechanisms, including carbon taxes and cap-and-trade systems, are being implemented in various jurisdictions to internalize the external costs of greenhouse gas emissions. Meanwhile, the growth of green finance and sustainable investing is redirecting capital toward climate solutions.`
  },
  {
    label: 'Renaissance Art',
    text: `The Renaissance period, spanning roughly from the 14th to the 17th century, marked a profound transformation in European art, characterized by a renewed interest in classical antiquity and a revolutionary approach to depicting the natural world. Artists such as Leonardo da Vinci, Michelangelo, and Raphael pioneered techniques like linear perspective, chiaroscuro, and anatomical accuracy that fundamentally changed how humans represented reality on canvas and in sculpture. The period saw the emergence of oil painting as a dominant medium, enabling artists to achieve unprecedented levels of detail and luminosity. Patronage from wealthy families like the Medici in Florence and the papal court in Rome provided the financial support necessary for ambitious artistic projects. The Renaissance also witnessed a shift in the social status of artists, who began to be recognized as intellectual creators rather than mere craftsmen, laying the groundwork for the modern concept of artistic genius.`
  }
]

function Summarizer() {
  const [inputText, setInputText] = useState('')
  const [maxLength, setMaxLength] = useState(150)
  const [minLength, setMinLength] = useState(40)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSummarize = async () => {
    if (!inputText.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await summarize(inputText, maxLength, minLength)
      setResult(data)
    } catch (err) {
      setError(err.message || 'Failed to summarize. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const loadExample = (index) => {
    setInputText(examples[index].text)
    setResult(null)
    setError('')
  }

  const clearAll = () => {
    setInputText('')
    setResult(null)
    setError('')
  }

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0

  return (
    <div className="page summarizer-page">
      <div className="page-header">
        <h1>Text Summarizer</h1>
        <p>BART transformer for abstractive summarization</p>
      </div>

      <div className="examples">
        <span>Try an example:</span>
        <div className="example-buttons">
          {examples.map((ex, i) => (
            <button key={i} onClick={() => loadExample(i)} className="btn-outline">
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-grid">
        <div className="tool-panel">
          <div className="panel-header">
            <span>Input</span>
            <span className="text-muted">{wordCount} words</span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your article or document here..."
            rows="10"
          />
          <div className="sliders">
            <div className="slider-row">
              <label>Max Length: <strong>{maxLength}</strong></label>
              <input
                type="range"
                value={maxLength}
                onChange={(e) => setMaxLength(Number(e.target.value))}
                min="50"
                max="300"
                step="10"
              />
            </div>
            <div className="slider-row">
              <label>Min Length: <strong>{minLength}</strong></label>
              <input
                type="range"
                value={minLength}
                onChange={(e) => setMinLength(Number(e.target.value))}
                min="20"
                max="100"
                step="5"
              />
            </div>
          </div>
          <div className="btn-group">
            <button onClick={clearAll} className="btn-secondary" disabled={loading}>
              Clear
            </button>
            <button onClick={handleSummarize} className="btn-primary" disabled={loading || !inputText.trim()}>
              {loading ? 'Summarizing...' : 'Summarize'}
            </button>
          </div>
        </div>

        <div className="tool-panel">
          <div className="panel-header">
            <span>Summary</span>
            {result && <span className="badge badge-success">{result.reduction_percent}% shorter</span>}
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {result ? (
            <div className="result-content">
              <p className="result-text">{result.summary}</p>
              <div className="result-stats">
                <div className="stat">
                  <span className="stat-number">{result.original_words}</span>
                  <span className="stat-label">Original words</span>
                </div>
                <span className="stat-divider">→</span>
                <div className="stat">
                  <span className="stat-number">{result.summary_words}</span>
                  <span className="stat-label">Summary words</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="placeholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <span>Your summary will appear here</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Summarizer
