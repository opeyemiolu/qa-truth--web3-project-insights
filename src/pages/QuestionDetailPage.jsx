import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuestions } from '../context/QuestionsContext'
import AnswerCard from '../components/AnswerCard'
import AnswerForm from '../components/AnswerForm'

function QuestionDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { questions } = useQuestions()
  const question = questions.find(q => q.id === id)

  if (!question) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Question not found</h2>
        <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium">
          ← Back to questions
        </Link>
      </div>
    )
  }

  const timeAgo = (timestamp) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000)
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    }

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit)
      if (interval >= 1) {
        return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`
      }
    }
    return 'Just now'
  }

  const sortedAnswers = [...question.answers].sort((a, b) => b.upvotes - a.upvotes)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate('/')}
        className="flex items-center text-blue-600 hover:text-blue-700 font-medium mb-6 transition-colors"
      >
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to questions
      </button>

      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 mb-8 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          {question.title}
        </h1>
        <p className="text-gray-700 leading-relaxed mb-6">
          {question.description}
        </p>
        <div className="flex items-center space-x-4 text-sm text-gray-600 border-t border-gray-200 pt-4">
          <span>
            Asked by <span className="font-medium text-gray-700">{question.author}</span>
          </span>
          <span className="text-gray-400">•</span>
          <span>{timeAgo(question.timestamp)}</span>
        </div>
      </div>

      <div className="mb-8">
        <AnswerForm questionId={question.id} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Answers ({question.answers.length})
          </h2>
        </div>
        
        {sortedAnswers.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <svg 
              className="w-16 h-16 text-gray-300 mx-auto mb-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No answers yet</h3>
            <p className="text-gray-500">Be the first to share your knowledge!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedAnswers.map(answer => (
              <AnswerCard key={answer.id} answer={answer} questionId={question.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default QuestionDetailPage