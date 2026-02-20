import { createContext, useContext, useState, useEffect } from 'react'

const QuestionsContext = createContext()

export function useQuestions() {
  const context = useContext(QuestionsContext)
  if (!context) {
    throw new Error('useQuestions must be used within QuestionsProvider')
  }
  return context
}

export function QuestionsProvider({ children }) {
  const [questions, setQuestions] = useState(() => {
    const stored = localStorage.getItem('qa-truth-questions')
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        title: 'What are the benefits of using Layer 2 solutions?',
        description: 'I\'ve been hearing a lot about Layer 2 scaling solutions like Optimism and Arbitrum. Can someone explain the main benefits and trade-offs?',
        author: 'web3explorer',
        timestamp: Date.now() - 7200000,
        answers: [
          {
            id: 'a1',
            content: 'Layer 2 solutions offer significantly lower gas fees and faster transaction times while maintaining Ethereum security. The main trade-off is that you need to bridge assets between L1 and L2.',
            author: 'cryptodev',
            timestamp: Date.now() - 3600000,
            upvotes: 12
          }
        ]
      },
      {
        id: '2',
        title: 'How does staking work in Proof of Stake networks?',
        description: 'Looking to understand the mechanics of PoS staking and what validators actually do.',
        author: 'curious_dev',
        timestamp: Date.now() - 86400000,
        answers: []
      }
    ]
  })

  useEffect(() => {
    localStorage.setItem('qa-truth-questions', JSON.stringify(questions))
  }, [questions])

  const addQuestion = (question) => {
    const newQuestion = {
      id: Date.now().toString(),
      ...question,
      timestamp: Date.now(),
      answers: []
    }
    setQuestions(prev => [newQuestion, ...prev])
  }

  const addAnswer = (questionId, answer) => {
    const newAnswer = {
      id: `a${Date.now()}`,
      ...answer,
      timestamp: Date.now(),
      upvotes: 0
    }
    setQuestions(prev => prev.map(q => 
      q.id === questionId 
        ? { ...q, answers: [...q.answers, newAnswer] }
        : q
    ))
  }

  const upvoteAnswer = (questionId, answerId) => {
    setQuestions(prev => prev.map(q => 
      q.id === questionId
        ? {
            ...q,
            answers: q.answers.map(a =>
              a.id === answerId
                ? { ...a, upvotes: a.upvotes + 1 }
                : a
            )
          }
        : q
    ))
  }

  return (
    <QuestionsContext.Provider value={{ questions, addQuestion, addAnswer, upvoteAnswer }}>
      {children}
    </QuestionsContext.Provider>
  )
}