import { useQuestions } from '../context/QuestionsContext'
import QuestionCard from '../components/QuestionCard'
import QuestionForm from '../components/QuestionForm'

function HomePage() {
  const { questions } = useQuestions()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Web3 Questions & Answers</h1>
        <p className="text-gray-600">Ask questions, share knowledge, and learn about Web3 together</p>
      </div>

      <div className="mb-8">
        <QuestionForm />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">All Questions</h2>
          <span className="text-sm text-gray-500">{questions.length} questions</span>
        </div>
        {questions.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <svg 
              className="w-16 h-16 text-gray-300 mx-auto mb-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No questions yet</h3>
            <p className="text-gray-500">Be the first to ask a question!</p>
          </div>
        ) : (
          questions.map(question => (
            <QuestionCard key={question.id} question={question} />
          ))
        )}
      </div>
    </div>
  )
}

export default HomePage