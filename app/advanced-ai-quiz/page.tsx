"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Award, ArrowRight } from "lucide-react"
import Link from "next/link"
import { StickyHeader } from "@/components/sticky-header"

interface QuizQuestion {
  id: number
  type: "single" | "multiple" | "flowchart" | "assertion-reasoning"
  question: string
  options: string[]
  correct: number | number[]
  explanation: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  category: string
  image?: string
  flowchartSteps?: string[]
  assertion?: string
  reason?: string
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    type: "single",
    question: "What is the primary difference between narrow AI and general AI?",
    options: [
      "Narrow AI is faster than general AI",
      "Narrow AI is designed for specific tasks, while general AI can perform any intellectual task",
      "General AI is older technology than narrow AI",
      "There is no difference between them",
    ],
    correct: 1,
    explanation:
      "Narrow AI (or weak AI) is designed to perform specific tasks like image recognition or language translation, while general AI (AGI) would have human-like cognitive abilities across all domains.",
    difficulty: "Intermediate",
    category: "AI Fundamentals",
  },
  {
    id: 2,
    type: "multiple",
    question: "Which of the following are common signs of deepfake videos? (Select all that apply)",
    options: [
      "Unnatural blinking patterns",
      "Misaligned facial features",
      "Perfect lip synchronization",
      "Inconsistent lighting on face vs background",
    ],
    correct: [0, 1, 3],
    explanation:
      "Deepfakes often exhibit unnatural blinking, misaligned features, and lighting inconsistencies. Perfect lip sync is actually NOT a sign of deepfakes - it's often the opposite.",
    difficulty: "Advanced",
    category: "Deepfake Detection",
  },
  {
    id: 3,
    type: "flowchart",
    question: "Arrange the steps of machine learning model training in the correct order:",
    options: ["Deploy the model", "Collect and prepare data", "Train the model", "Evaluate model performance"],
    correct: [1, 2, 3, 0],
    explanation:
      "The correct ML workflow is: 1) Collect and prepare data, 2) Train the model, 3) Evaluate performance, 4) Deploy the model.",
    difficulty: "Intermediate",
    category: "Machine Learning",
    flowchartSteps: ["Data Collection", "Model Training", "Evaluation", "Deployment"],
  },
  {
    id: 4,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "AI systems can exhibit bias in their decision-making",
    reason: "AI systems learn patterns from training data that may contain human biases",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Both assertion and reason are false",
    ],
    correct: 0,
    explanation:
      "Both statements are true, and the reason correctly explains why AI systems can be biased - they learn from human-created data that contains societal biases.",
    difficulty: "Advanced",
    category: "AI Ethics",
  },
  {
    id: 5,
    type: "single",
    question: "What does 'hallucination' mean in the context of AI language models?",
    options: [
      "The AI becomes self-aware",
      "The AI generates false or nonsensical information confidently",
      "The AI refuses to answer questions",
      "The AI processes visual information",
    ],
    correct: 1,
    explanation:
      "AI hallucination refers to when language models generate false, misleading, or nonsensical information while presenting it confidently as if it were factual.",
    difficulty: "Intermediate",
    category: "AI Limitations",
  },
  {
    id: 6,
    type: "multiple",
    question: "Which factors contribute to the effectiveness of deepfake detection? (Select all that apply)",
    options: [
      "High-resolution source material",
      "Multiple detection algorithms working together",
      "Real-time processing capabilities",
      "Access to the original creation software",
    ],
    correct: [1, 2],
    explanation:
      "Ensemble methods using multiple algorithms and real-time processing are key for effective detection. High-resolution actually makes deepfakes harder to detect, and knowing the creation software isn't necessary.",
    difficulty: "Advanced",
    category: "Deepfake Detection",
  },
  {
    id: 7,
    type: "flowchart",
    question: "Order the steps in a typical deepfake creation process:",
    options: [
      "Post-processing and refinement",
      "Data collection (photos/videos of target)",
      "Neural network training with GANs",
      "Face extraction and preprocessing",
    ],
    correct: [1, 3, 2, 0],
    explanation:
      "Deepfake creation follows: 1) Collect source material, 2) Extract and preprocess faces, 3) Train neural networks, 4) Post-process for realism.",
    difficulty: "Advanced",
    category: "Deepfake Technology",
    flowchartSteps: ["Data Collection", "Preprocessing", "GAN Training", "Post-processing"],
  },
  {
    id: 8,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "Transformer architecture revolutionized natural language processing",
    reason: "Transformers use attention mechanisms to process all parts of input simultaneously",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Both assertion and reason are false",
    ],
    correct: 0,
    explanation:
      "Both are true and connected. Transformers' attention mechanism allowing parallel processing of input sequences was indeed revolutionary for NLP tasks.",
    difficulty: "Advanced",
    category: "AI Architecture",
  },
  {
    id: 9,
    type: "single",
    question: "What is the main purpose of adversarial training in machine learning?",
    options: [
      "To make models train faster",
      "To reduce computational costs",
      "To improve model robustness against malicious inputs",
      "To increase model accuracy on clean data",
    ],
    correct: 2,
    explanation:
      "Adversarial training exposes models to adversarial examples during training to make them more robust against malicious or corrupted inputs in real-world scenarios.",
    difficulty: "Advanced",
    category: "AI Security",
  },
  {
    id: 10,
    type: "multiple",
    question: "Which ethical concerns are associated with AI development? (Select all that apply)",
    options: [
      "Privacy and data protection",
      "Algorithmic bias and fairness",
      "Job displacement",
      "Increased internet speed",
    ],
    correct: [0, 1, 2],
    explanation:
      "Privacy, bias, and job displacement are major ethical concerns in AI. Internet speed is a technical consideration, not an ethical concern.",
    difficulty: "Intermediate",
    category: "AI Ethics",
  },
  {
    id: 11,
    type: "flowchart",
    question: "Arrange the components of a neural network in order from input to output:",
    options: ["Output layer", "Input layer", "Hidden layers", "Activation functions"],
    correct: [1, 2, 3, 0],
    explanation:
      "Neural networks process data through: Input layer → Hidden layers (with activation functions) → Output layer.",
    difficulty: "Beginner",
    category: "Neural Networks",
    flowchartSteps: ["Input Layer", "Hidden Layers", "Activation Functions", "Output Layer"],
  },
  {
    id: 12,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "Explainable AI (XAI) is crucial for high-stakes applications",
    reason: "Users need to understand how AI systems make decisions to trust and validate them",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Both assertion and reason are false",
    ],
    correct: 0,
    explanation:
      "Both statements are true and connected. In high-stakes applications like healthcare or finance, understanding AI decision-making is essential for trust and accountability.",
    difficulty: "Advanced",
    category: "AI Interpretability",
  },
  {
    id: 13,
    type: "single",
    question: "What is the primary advantage of federated learning?",
    options: [
      "Faster training times",
      "Better model accuracy",
      "Privacy preservation by keeping data decentralized",
      "Reduced computational requirements",
    ],
    correct: 2,
    explanation:
      "Federated learning's main advantage is privacy preservation - it allows models to be trained on distributed data without centralizing sensitive information.",
    difficulty: "Advanced",
    category: "Privacy-Preserving AI",
  },
  {
    id: 14,
    type: "multiple",
    question: "Which techniques can help mitigate AI bias? (Select all that apply)",
    options: [
      "Diverse and representative training datasets",
      "Regular bias auditing and testing",
      "Using only male developers",
      "Algorithmic fairness constraints",
    ],
    correct: [0, 1, 3],
    explanation:
      "Diverse datasets, regular auditing, and fairness constraints help reduce bias. Developer diversity (not just male developers) is also important for inclusive AI development.",
    difficulty: "Advanced",
    category: "AI Fairness",
  },
  {
    id: 15,
    type: "assertion-reasoning",
    question: "Evaluate the following assertion and reason:",
    assertion: "Edge AI is becoming increasingly important for IoT applications",
    reason: "Edge AI reduces latency and bandwidth requirements by processing data locally",
    options: [
      "Both assertion and reason are true, and reason correctly explains the assertion",
      "Both assertion and reason are true, but reason does not explain the assertion",
      "Assertion is true but reason is false",
      "Both assertion and reason are false",
    ],
    correct: 0,
    explanation:
      "Both are true and connected. Edge AI's ability to process data locally (reducing latency and bandwidth needs) makes it ideal for IoT applications requiring real-time responses.",
    difficulty: "Advanced",
    category: "Edge Computing",
  },
]

export default function AdvancedAIQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(number | number[])[]>([])
  const [showResults, setShowResults] = useState(false)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showExplanation, setShowExplanation] = useState(false)

  const handleSingleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answerIndex
    setAnswers(newAnswers)
    setShowExplanation(true)

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setShowExplanation(false)
      } else {
        setShowResults(true)
      }
    }, 4000)
  }

  const handleMultipleAnswer = (answerIndex: number) => {
    const current = selectedAnswers.includes(answerIndex)
      ? selectedAnswers.filter((i) => i !== answerIndex)
      : [...selectedAnswers, answerIndex]
    setSelectedAnswers(current)
  }

  const submitMultipleAnswer = () => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswers
    setAnswers(newAnswers)
    setShowExplanation(true)

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswers([])
        setShowExplanation(false)
      } else {
        setShowResults(true)
      }
    }, 4000)
  }

  const handleFlowchartAnswer = (fromIndex: number, toIndex: number) => {
    const newOrder = [...selectedAnswers]
    const temp = newOrder[fromIndex]
    newOrder[fromIndex] = newOrder[toIndex]
    newOrder[toIndex] = temp
    setSelectedAnswers(newOrder)
  }

  const submitFlowchartAnswer = () => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswers
    setAnswers(newAnswers)
    setShowExplanation(true)

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswers([])
        setShowExplanation(false)
      } else {
        setShowResults(true)
      }
    }, 4000)
  }

  const calculateScore = () => {
    let correct = 0
    answers.forEach((answer, index) => {
      const question = quizQuestions[index]
      if (question.type === "multiple" || question.type === "flowchart") {
        const correctAnswers = question.correct as number[]
        const userAnswers = answer as number[]
        if (JSON.stringify(correctAnswers.sort()) === JSON.stringify(userAnswers.sort())) {
          correct++
        }
      } else {
        if (answer === question.correct) {
          correct++
        }
      }
    })
    return correct
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
    setSelectedAnswers([])
    setShowExplanation(false)
  }

  const currentQ = quizQuestions[currentQuestion]
  const isAnswered = answers[currentQuestion] !== undefined

  if (showResults) {
    const score = calculateScore()
    const percentage = Math.round((score / quizQuestions.length) * 100)

    return (
      <div className="min-h-screen bg-background">
        <StickyHeader />

        <div className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 text-center">
              <CardContent className="space-y-6">
                <div className="bounce-in">
                  <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h1 className="text-3xl font-bold mb-4">Advanced Quiz Complete!</h1>
                  <div className="text-6xl font-bold text-primary mb-2">
                    {score}/{quizQuestions.length}
                  </div>
                  <div className="text-2xl text-muted-foreground mb-6">{percentage}% Score</div>
                  <p className="text-lg text-muted-foreground mb-8">
                    {percentage >= 90
                      ? "Outstanding! You're an AI expert!"
                      : percentage >= 80
                        ? "Excellent work! You have strong AI knowledge."
                        : percentage >= 70
                          ? "Good job! You understand most AI concepts well."
                          : percentage >= 60
                            ? "Not bad! Consider reviewing some topics."
                            : "Keep learning! AI is a complex field that takes time to master."}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{score}</div>
                    <div className="text-sm text-green-600">Correct</div>
                  </div>
                  <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{quizQuestions.length - score}</div>
                    <div className="text-sm text-red-600">Incorrect</div>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
                    <div className="text-sm text-blue-600">Accuracy</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={resetQuiz} size="lg">
                    Retake Quiz
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/ai-exploration">Continue Learning</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-serif font-bold mb-4">Advanced AI Quiz</h1>
            <p className="text-lg text-muted-foreground">Challenge yourself with complex AI concepts and scenarios</p>
          </div>

          <Card className="p-8">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="outline">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </Badge>
                <div className="flex items-center gap-4">
                  <Badge
                    className={
                      currentQ.difficulty === "Beginner"
                        ? "bg-green-500"
                        : currentQ.difficulty === "Intermediate"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }
                  >
                    {currentQ.difficulty}
                  </Badge>
                  <Badge variant="secondary">{currentQ.category}</Badge>
                </div>
              </div>
              <Progress value={(currentQuestion / quizQuestions.length) * 100} className="mb-4" />
              <CardTitle className="text-xl">{currentQ.question}</CardTitle>

              {currentQ.type === "assertion-reasoning" && (
                <div className="mt-4 space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <strong>Assertion:</strong> {currentQ.assertion}
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                    <strong>Reason:</strong> {currentQ.reason}
                  </div>
                </div>
              )}
            </CardHeader>

            <CardContent className="space-y-4">
              {currentQ.type === "single" && (
                <div className="grid gap-3">
                  {currentQ.options.map((option, index) => {
                    const isSelected = answers[currentQuestion] === index
                    const isCorrect = index === currentQ.correct

                    let buttonClass = "justify-start text-left h-auto p-4 whitespace-normal break-words"

                    if (isAnswered) {
                      if (isSelected && isCorrect) {
                        buttonClass +=
                          " bg-green-100 dark:bg-green-950/20 border-green-500 text-green-700 dark:text-green-400"
                      } else if (isSelected && !isCorrect) {
                        buttonClass += " bg-red-100 dark:bg-red-950/20 border-red-500 text-red-700 dark:text-red-400"
                      } else if (!isSelected && isCorrect) {
                        buttonClass +=
                          " bg-green-100 dark:bg-green-950/20 border-green-500 text-green-700 dark:text-green-400"
                      } else {
                        buttonClass += " opacity-50"
                      }
                    }

                    return (
                      <Button
                        key={index}
                        variant="outline"
                        className={buttonClass}
                        onClick={() => !isAnswered && handleSingleAnswer(index)}
                        disabled={isAnswered}
                      >
                        <div className="flex items-center gap-3 w-full">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="flex-1">{option}</span>
                          {isAnswered && isSelected && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                          {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                          {isAnswered && !isSelected && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </Button>
                    )
                  })}
                </div>
              )}

              {currentQ.type === "multiple" && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Select all correct answers:</p>
                  <div className="grid gap-3">
                    {currentQ.options.map((option, index) => (
                      <Button
                        key={index}
                        variant={selectedAnswers.includes(index) ? "default" : "outline"}
                        className="justify-start text-left h-auto p-4 whitespace-normal break-words"
                        onClick={() => !isAnswered && handleMultipleAnswer(index)}
                        disabled={isAnswered}
                      >
                        <div className="flex items-center gap-3 w-full">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="flex-1">{option}</span>
                        </div>
                      </Button>
                    ))}
                  </div>
                  {!isAnswered && selectedAnswers.length > 0 && (
                    <Button onClick={submitMultipleAnswer} className="w-full">
                      Submit Answer
                    </Button>
                  )}
                </div>
              )}

              {currentQ.type === "flowchart" && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Drag to reorder the steps:</p>
                  <div className="space-y-2">
                    {(selectedAnswers.length === 0 ? currentQ.options.map((_, i) => i) : selectedAnswers).map(
                      (optionIndex, position) => (
                        <div key={position} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                            {position + 1}
                          </span>
                          <span className="flex-1">{currentQ.options[optionIndex]}</span>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      ),
                    )}
                  </div>
                  {!isAnswered && (
                    <Button onClick={submitFlowchartAnswer} className="w-full">
                      Submit Order
                    </Button>
                  )}
                </div>
              )}

              {currentQ.type === "assertion-reasoning" && (
                <div className="grid gap-3">
                  {currentQ.options.map((option, index) => {
                    const isSelected = answers[currentQuestion] === index
                    const isCorrect = index === currentQ.correct

                    let buttonClass = "justify-start text-left h-auto p-4 whitespace-normal break-words"

                    if (isAnswered) {
                      if (isSelected && isCorrect) {
                        buttonClass +=
                          " bg-green-100 dark:bg-green-950/20 border-green-500 text-green-700 dark:text-green-400"
                      } else if (isSelected && !isCorrect) {
                        buttonClass += " bg-red-100 dark:bg-red-950/20 border-red-500 text-red-700 dark:text-red-400"
                      } else if (!isSelected && isCorrect) {
                        buttonClass +=
                          " bg-green-100 dark:bg-green-950/20 border-green-500 text-green-700 dark:text-green-400"
                      } else {
                        buttonClass += " opacity-50"
                      }
                    }

                    return (
                      <Button
                        key={index}
                        variant="outline"
                        className={buttonClass}
                        onClick={() => !isAnswered && handleSingleAnswer(index)}
                        disabled={isAnswered}
                      >
                        <div className="flex items-center gap-3 w-full">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="flex-1">{option}</span>
                          {isAnswered && isSelected && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                          {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                          {isAnswered && !isSelected && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </Button>
                    )
                  })}
                </div>
              )}

              {showExplanation && (
                <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20 bounce-in">
                  <p className="text-sm text-accent-foreground">
                    <strong>Explanation:</strong> {currentQ.explanation}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
