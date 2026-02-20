import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import QuestionDetailPage from './pages/QuestionDetailPage'
import { QuestionsProvider } from './context/QuestionsContext'

function App() {
  return (
    <QuestionsProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/question/:id" element={<QuestionDetailPage />} />
          </Routes>
        </div>
      </Router>
    </QuestionsProvider>
  )
}

export default App