"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, CheckCircle, XCircle, Clock, Trophy, RotateCcw, ArrowLeft, ArrowRight, Lightbulb } from "lucide-react"
import Link from "next/link"
import { StickyHeader } from "@/components/sticky-header"

interface Question {
  id: number
  type: "single" | "multiple" | "flowchart" | "assertion-reasoning"
  question: string
  options: string[]
  correctAnswers: number[]
  explanation: string
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
  flowchartSteps?: string[]
  assertion?: string
  reason?: string
}

const questions: Question[] = [
  {
    id: 1,
    type: "single",
    question: "What is the primary difference between Artificial Intelligence, Machine Learning, and Deep Learning?",
    options: [
      "They are all the same thing with different names",
      "AI is the broadest field, ML is a subset of AI, and DL is a subset of ML",
      "ML is the broadest field, AI is a subset of ML, and DL is separate",
      "They are completely unrelated fields of study",
    ],
    correctAnswers: [1],
    explanation:
      "AI is the overarching field focused on creating intelligent machines. Machine Learning is a subset of AI that enables machines to learn from data. Deep Learning is a specialized subset of ML that uses neural networks with multiple layers.",
    difficulty: "Easy",
    category: "AI Fundamentals",
  },
  {
    id: 2,
    type: "multiple",
    question: "Which of the following are examples of algorithmic bias in AI systems? (Select all that apply)",
    options: [
      "Facial recognition systems having higher error rates for people with darker skin",
      "Resume screening tools favoring male candidates over female candidates",
      "Search engines showing different job ads based on gender",
      "AI systems performing equally well across all demographic groups",
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      "Algorithmic bias occurs when AI systems produce discriminatory results. Examples include facial recognition errors for darker skin tones, biased hiring algorithms, and gender-based ad targeting. Option 4 describes the ideal scenario without bias.",
    difficulty: "Medium",
    category: "AI Ethics",
  },
  {
    id: 3,
    type: "flowchart",
    question: "Arrange the following steps of the machine learning process in the correct order:",
    options: ["Model Evaluation", "Data Collection", "Model Training", "Data Preprocessing", "Model Deployment"],
    correctAnswers: [1, 3, 2, 0, 4], // Data Collection, Data Preprocessing, Model Training, Model Evaluation, Model Deployment
    explanation:
      "The ML process follows a logical sequence: collect data, clean and prepare it, train the model, evaluate its performance, and finally deploy it for real-world use.",
    difficulty: "Medium",
    category: "Machine Learning",
  },
  {
    id: 4,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "AI systems can never be completely unbiased",
    reason: "Because AI systems are trained on data created by humans, and human data inherently contains biases",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Assertion is false but reason is true",
    ],
    correctAnswers: [0],
    explanation:
      "Both statements are true and connected. AI systems inherit biases from training data, which reflects human biases and societal inequalities. The reason correctly explains why complete elimination of bias is practically impossible.",
    difficulty: "Hard",
    category: "AI Ethics",
  },
  {
    id: 5,
    type: "single",
    question: "What is the main purpose of Natural Language Processing (NLP) in AI?",
    options: [
      "To process numerical data faster",
      "To enable computers to understand, interpret, and generate human language",
      "To create visual representations of data",
      "To optimize computer hardware performance",
    ],
    correctAnswers: [1],
    explanation:
      "NLP focuses on bridging the gap between human communication and computer understanding, enabling machines to process text and speech in meaningful ways.",
    difficulty: "Easy",
    category: "AI Applications",
  },
  {
    id: 6,
    type: "multiple",
    question: "Which of the following are key principles of digital privacy? (Select all that apply)",
    options: [
      "Data minimization - collect only necessary data",
      "Transparency - users should know what data is collected",
      "User control - individuals should control their data",
      "Unlimited data sharing without consent",
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      "Digital privacy principles include collecting minimal necessary data, being transparent about data practices, and giving users control over their information. Unlimited sharing without consent violates privacy principles.",
    difficulty: "Easy",
    category: "Digital Literacy",
  },
  {
    id: 7,
    type: "flowchart",
    question: "Arrange the layers of a neural network in the correct order from input to output:",
    options: ["Output Layer", "Input Layer", "Hidden Layer 2", "Hidden Layer 1"],
    correctAnswers: [1, 3, 2, 0], // Input Layer, Hidden Layer 1, Hidden Layer 2, Output Layer
    explanation:
      "Neural networks process information sequentially from input layer through hidden layers to the output layer, with each layer transforming the data before passing it forward.",
    difficulty: "Medium",
    category: "AI Fundamentals",
  },
  {
    id: 8,
    type: "single",
    question: "What is the primary concern with deepfake technology?",
    options: [
      "It uses too much computational power",
      "It can be used to create convincing fake media that spreads misinformation",
      "It's too expensive to implement",
      "It only works with specific file formats",
    ],
    correctAnswers: [1],
    explanation:
      "The main concern with deepfakes is their potential to create realistic fake videos and audio that can deceive people and spread false information, undermining trust in media.",
    difficulty: "Easy",
    category: "AI Impact",
  },
  {
    id: 9,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "AI will eliminate most human jobs in the next decade",
    reason: "Because AI can automate any task that humans can perform",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Both assertion and reason are false",
    ],
    correctAnswers: [3],
    explanation:
      "Both statements are false. AI cannot automate all human tasks, especially those requiring creativity, emotional intelligence, and complex problem-solving. AI is more likely to augment human work rather than completely replace it.",
    difficulty: "Hard",
    category: "AI Impact",
  },
  {
    id: 10,
    type: "multiple",
    question: "Which of the following are examples of supervised learning? (Select all that apply)",
    options: [
      "Email spam detection using labeled spam/not spam emails",
      "Image classification with labeled categories",
      "Clustering customers without predefined groups",
      "Predicting house prices using historical sales data",
    ],
    correctAnswers: [0, 1, 3],
    explanation:
      "Supervised learning uses labeled training data. Spam detection, image classification, and price prediction all use labeled examples. Customer clustering without predefined groups is unsupervised learning.",
    difficulty: "Medium",
    category: "Machine Learning",
  },
  {
    id: 11,
    type: "single",
    question: "What is the 'black box' problem in AI?",
    options: [
      "AI systems are physically black in color",
      "AI systems are too expensive to understand",
      "AI decision-making processes are often opaque and difficult to interpret",
      "AI systems only work in dark environments",
    ],
    correctAnswers: [2],
    explanation:
      "The 'black box' problem refers to the difficulty in understanding how complex AI systems, especially deep learning models, arrive at their decisions, making it hard to explain or trust their outputs.",
    difficulty: "Medium",
    category: "AI Fundamentals",
  },
  {
    id: 12,
    type: "flowchart",
    question: "Arrange the steps of identifying misinformation in the correct order:",
    options: [
      "Verify with multiple reliable sources",
      "Check the source credibility",
      "Analyze the content for bias or emotional manipulation",
      "Question the initial claim",
    ],
    correctAnswers: [3, 1, 2, 0], // Question claim, Check source, Analyze content, Verify sources
    explanation:
      "Critical evaluation starts with questioning claims, checking source credibility, analyzing content for bias, and finally cross-referencing with multiple reliable sources.",
    difficulty: "Medium",
    category: "Digital Literacy",
  },
  {
    id: 13,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "Transformer models revolutionized natural language processing",
    reason: "Because they can process sequential data much faster than previous architectures",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Assertion is false but reason is true",
    ],
    correctAnswers: [1],
    explanation:
      "The assertion is true - transformers did revolutionize NLP. However, the reason is incomplete. While transformers are faster, their main advantage is the attention mechanism that better captures long-range dependencies in text.",
    difficulty: "Hard",
    category: "AI Applications",
  },
  {
    id: 14,
    type: "multiple",
    question: "Which of the following are potential positive applications of AI? (Select all that apply)",
    options: [
      "Early disease detection in medical imaging",
      "Personalized education systems",
      "Climate change modeling and prediction",
      "Creating deepfake videos for entertainment",
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      "AI has many positive applications including medical diagnosis, personalized learning, and environmental modeling. While deepfakes can be used for entertainment, they pose significant risks for misinformation.",
    difficulty: "Easy",
    category: "AI Impact",
  },
  {
    id: 15,
    type: "single",
    question: "What is the most effective way to protect yourself from AI-generated misinformation?",
    options: [
      "Avoid all social media platforms",
      "Only trust information from a single source",
      "Develop critical thinking skills and verify information from multiple reliable sources",
      "Believe everything you see online",
    ],
    correctAnswers: [2],
    explanation:
      "The best defense against misinformation is developing critical thinking skills, fact-checking information, and cross-referencing multiple reliable sources before accepting claims as true.",
    difficulty: "Easy",
    category: "Digital Literacy",
  },
]

export default function AILiteracyAdvancedQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(1800) // 30 minutes
  const [quizStarted, setQuizStarted] = useState(false)
  const [flowchartOrder, setFlowchartOrder] = useState<number[]>([])

  useEffect(() => {
    if (quizStarted && timeLeft > 0 && !quizCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setQuizCompleted(true)
    }
  }, [timeLeft, quizStarted, quizCompleted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const question = questions[currentQuestion]

    if (question.type === "single" || question.type === "assertion-reasoning") {
      setSelectedAnswers([answerIndex])
    } else if (question.type === "multiple") {
      setSelectedAnswers((prev) =>
        prev.includes(answerIndex) ? prev.filter((i) => i !== answerIndex) : [...prev, answerIndex],
      )
    } else if (question.type === "flowchart") {
      setFlowchartOrder((prev) => {
        if (prev.includes(answerIndex)) {
          return prev.filter((i) => i !== answerIndex)
        } else {
          return [...prev, answerIndex]
        }
      })
    }
  }

  const checkAnswer = () => {
    const question = questions[currentQuestion]
    let isCorrect = false

    if (question.type === "flowchart") {
      isCorrect = JSON.stringify(flowchartOrder) === JSON.stringify(question.correctAnswers)
    } else {
      const sortedSelected = [...selectedAnswers].sort()
      const sortedCorrect = [...question.correctAnswers].sort()
      isCorrect = JSON.stringify(sortedSelected) === JSON.stringify(sortedCorrect)
    }

    if (isCorrect) {
      setScore(score + 1)
    }

    setShowExplanation(true)

    // Auto advance after 6 seconds
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        nextQuestion()
      } else {
        setQuizCompleted(true)
      }
    }, 6000)
  }

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1)
    setSelectedAnswers([])
    setFlowchartOrder([])
    setShowExplanation(false)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setFlowchartOrder([])
    setShowExplanation(false)
    setScore(0)
    setQuizCompleted(false)
    setTimeLeft(1800)
    setQuizStarted(false)
  }

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 90) return "Outstanding! You're an AI literacy expert!"
    if (percentage >= 80) return "Excellent! You have strong AI knowledge!"
    if (percentage >= 70) return "Good job! You understand AI concepts well!"
    if (percentage >= 60) return "Not bad! Keep learning to improve!"
    return "Keep studying! There's room for improvement!"
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-background">
        <StickyHeader />

        <div className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <Brain className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Advanced Assessment</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">AI & Digital Literacy Advanced Quiz</h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Test your comprehensive understanding of AI, machine learning, digital literacy, and emerging technologies
            </p>

            <Card className="max-w-2xl mx-auto mb-8">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <div>
                    <h3 className="font-semibold mb-3">Quiz Details:</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• 15 comprehensive questions</li>
                      <li>• Multiple question types</li>
                      <li>• 30-minute time limit</li>
                      <li>• Covers all AI literacy topics</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Question Types:</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Single choice questions</li>
                      <li>• Multiple choice questions</li>
                      <li>• Flowchart ordering</li>
                      <li>• Assertion & reasoning</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              size="lg"
              onClick={() => setQuizStarted(true)}
              className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3"
            >
              Start Advanced Quiz
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (quizCompleted) {
    const percentage = (score / questions.length) * 100

    return (
      <div className="min-h-screen bg-background">
        <StickyHeader />

        <div className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <Trophy className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Quiz Completed</span>
            </div>

            <h1 className="text-4xl font-serif font-bold mb-6">Quiz Results</h1>

            <Card className="max-w-2xl mx-auto mb-8">
              <CardContent className="p-8">
                <div className="text-6xl font-bold text-primary mb-4">
                  {score}/{questions.length}
                </div>
                <div className="text-2xl font-semibold mb-2">{percentage.toFixed(0)}% Score</div>
                <p className="text-lg text-muted-foreground mb-6">{getScoreMessage()}</p>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{score}</div>
                    <div className="text-sm text-muted-foreground">Correct</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
                    <div className="text-sm text-muted-foreground">Incorrect</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{formatTime(1800 - timeLeft)}</div>
                    <div className="text-sm text-muted-foreground">Time Taken</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={resetQuiz} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Retake Quiz
                  </Button>
                  <Link href="/ai-exploration">
                    <Button>Continue Learning</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Badge variant="outline">
                Question {currentQuestion + 1} of {questions.length}
              </Badge>
              <Badge className={getDifficultyColor(question.difficulty)}>{question.difficulty}</Badge>
              <Badge variant="secondary">{question.category}</Badge>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              {formatTime(timeLeft)}
            </div>
          </div>

          <Progress value={progress} className="mb-8" />

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {question.type === "assertion-reasoning" ? "Assertion-Reasoning Question" : question.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {question.type === "assertion-reasoning" && (
                <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
                  <div>
                    <strong>Assertion:</strong> {question.assertion}
                  </div>
                  <div>
                    <strong>Reason:</strong> {question.reason}
                  </div>
                </div>
              )}

              {question.type === "flowchart" && (
                <div className="space-y-4">
                  <p className="text-muted-foreground">Click the options in the correct order:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {flowchartOrder.map((index, position) => (
                      <Badge key={position} variant="default" className="text-sm">
                        {position + 1}. {question.options[index]}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-3">
                {question.options.map((option, index) => {
                  const isSelected =
                    question.type === "flowchart" ? flowchartOrder.includes(index) : selectedAnswers.includes(index)

                  let buttonStyle = "justify-start text-left h-auto p-4 whitespace-normal break-words"

                  if (showExplanation) {
                    if (question.type === "flowchart") {
                      const correctPosition = question.correctAnswers.indexOf(index)
                      const selectedPosition = flowchartOrder.indexOf(index)
                      if (correctPosition !== -1 && selectedPosition === correctPosition) {
                        buttonStyle +=
                          " bg-green-100 text-green-800 border-green-300 dark:bg-green-900 dark:text-green-200"
                      } else if (selectedPosition !== -1) {
                        buttonStyle += " bg-red-100 text-red-800 border-red-300 dark:bg-red-900 dark:text-red-200"
                      }
                    } else {
                      if (question.correctAnswers.includes(index)) {
                        buttonStyle +=
                          " bg-green-100 text-green-800 border-green-300 dark:bg-green-900 dark:text-green-200"
                      } else if (isSelected) {
                        buttonStyle += " bg-red-100 text-red-800 border-red-300 dark:bg-red-900 dark:text-red-200"
                      }
                    }
                  } else if (isSelected) {
                    buttonStyle += " bg-primary/10 border-primary"
                  }

                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className={buttonStyle}
                      onClick={() => !showExplanation && handleAnswerSelect(index)}
                      disabled={showExplanation}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="flex-1">{option}</span>
                        {showExplanation && question.correctAnswers.includes(index) && (
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        )}
                        {showExplanation && !question.correctAnswers.includes(index) && isSelected && (
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        )}
                      </div>
                    </Button>
                  )
                })}
              </div>

              {showExplanation && (
                <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Explanation:</h4>
                        <p className="text-blue-800 dark:text-blue-200">{question.explanation}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex justify-between items-center pt-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0 || showExplanation}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                {!showExplanation ? (
                  <Button
                    onClick={checkAnswer}
                    disabled={
                      question.type === "flowchart"
                        ? flowchartOrder.length !== question.options.length
                        : selectedAnswers.length === 0
                    }
                  >
                    Submit Answer
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      if (currentQuestion < questions.length - 1) {
                        nextQuestion()
                      } else {
                        setQuizCompleted(true)
                      }
                    }}
                  >
                    {currentQuestion < questions.length - 1 ? (
                      <>
                        Next Question
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      "View Results"
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
