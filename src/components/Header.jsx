import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">QA Truth</span>
          </Link>
          <nav className="flex items-center space-x-4">
            <Link 
              to="/" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Questions
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-500">Web3 Q&A</span>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header