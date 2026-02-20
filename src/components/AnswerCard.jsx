import { useQuestions } from '../context/QuestionsContext'

function AnswerCard({ answer, questionId }) {
  const { upvoteAnswer } = useQuestions()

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

  return (
    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
      <p className="text-gray-800 mb-4 leading-relaxed">{answer.content}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <span className="font-medium text-gray-700">{answer.author}</span>
          <span className="text-gray-400">•</span>
          <span>{timeAgo(answer.timestamp)}</span>
        </div>
        <button
          onClick={() => upvoteAnswer(questionId, answer.id)}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white border border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all group"
        >
          <svg 
            className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
          <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
            {answer.upvotes}
          </span>
        </button>
      </div>
    </div>
  )
}

export default AnswerCard