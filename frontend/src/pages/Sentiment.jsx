import { useState } from 'react'
import { analyzeSentiment, generateText } from '../services/api'

function Sentiment() {
  const [sentimentText, setSentimentText] = useState('')
  const [sentimentLoading, setSentimentLoading] = useState(false)
  const [sentimentResult, setSentimentResult] = useState(null)
  const [sentimentError, setSentimentError] = useState('')

  const [seedText, setSeedText] = useState('')
  const [numWords, setNumWords] = useState(50)
  const [temperature, setTemperature] = useState(1.0)
  const [genLoading, setGenLoading] = useState(false)
  const [genResult, setGenResult] = useState(null)
  const [genError, setGenError] = useState('')

  const handleAnalyze = async () => {
    if (!sentimentText.trim()) return
    setSentimentLoading(true)
    setSentimentError('')
    setSentimentResult(null)
    try {
      const data = await analyzeSentiment(sentimentText)
      setSentimentResult(data)
    } catch (err) {
      setSentimentError(err.message || 'Failed to analyze. Please try again.')
    } finally {
      setSentimentLoading(false)
    }
  }

  const handleGenerate = async () => {
    if (!seedText.trim()) return
    setGenLoading(true)
    setGenError('')
    setGenResult(null)
    try {
      const data = await generateText(seedText, numWords, temperature)
      setGenResult(data)
    } catch (err) {
      setGenError(err.message || 'Failed to generate. Please try again.')
    } finally {
      setGenLoading(false)
    }
  }

  return (
    <div className="page sentiment-page">
      <div className="page-header">
        <h1>Sentiment & Text Generation</h1>
        <p>LSTM neural networks for NLP tasks</p>
      </div>

      <div className="tool-grid">
        <div className="tool-panel">
          <div className="panel-header">
            <span>Sentiment Analysis</span>
          </div>
          <textarea
            value={sentimentText}
            onChange={(e) => setSentimentText(e.target.value)}
            placeholder="Enter text to analyze sentiment..."
            rows="4"
          />
          <button
            onClick={handleAnalyze}
            className="btn-primary btn-block"
            disabled={sentimentLoading || !sentimentText.trim()}
          >
            {sentimentLoading ? 'Analyzing...' : 'Analyze Sentiment'}
          </button>

          {sentimentError && <div className="alert alert-error">{sentimentError}</div>}

          {sentimentResult && (
            <div className="result-box">
              <div className="sentiment-result">
                <span className={`sentiment-badge ${sentimentResult.sentiment}`}>
                  {sentimentResult.sentiment}
                </span>
                <span className="confidence">{(sentimentResult.confidence * 100).toFixed(1)}% confidence</span>
              </div>
              <div className="confidence-bar">
                <div
                  className={`confidence-fill ${sentimentResult.sentiment}`}
                  style={{ width: `${sentimentResult.confidence * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="tool-panel">
          <div className="panel-header">
            <span>Text Generation</span>
          </div>
          <textarea
            value={seedText}
            onChange={(e) => setSeedText(e.target.value)}
            placeholder="Enter seed text to continue..."
            rows="3"
          />
          <div className="controls-row">
            <div className="control-group">
              <label>Words</label>
              <input
                type="number"
                value={numWords}
                onChange={(e) => setNumWords(Number(e.target.value))}
                min="10"
                max="200"
              />
            </div>
            <div className="control-group flex-1">
              <label>Temperature: {temperature.toFixed(1)}</label>
              <input
                type="range"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                min="0.1"
                max="2.0"
                step="0.1"
              />
              <div className="range-labels">
                <span>Focused</span>
                <span>Creative</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleGenerate}
            className="btn-primary btn-block"
            disabled={genLoading || !seedText.trim()}
          >
            {genLoading ? 'Generating...' : 'Generate Text'}
          </button>

          {genError && <div className="alert alert-error">{genError}</div>}

          {genResult && (
            <div className="result-box">
              <p className="generated-text">{genResult.generated_text}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Sentiment
