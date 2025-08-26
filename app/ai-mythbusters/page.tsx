"use client"

import type React from "react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Brain, Zap, Users, Shield, Database, Lightbulb, AlertTriangle, Eye } from "lucide-react"
import Image from "next/image"
import { StickyHeader } from "@/components/sticky-header"

interface Myth {
  id: number
  category: string
  myth: string
  fact: string
  explanation: string
  icon: React.ReactNode
  image: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
}

const myths: Myth[] = [
  {
    id: 1,
    category: "AI Fundamentals",
    myth: "AI, Machine Learning, and Deep Learning are all the same thing",
    fact: "AI is the overarching field, ML is a subset of AI, and Deep Learning is a specialized subset of ML",
    explanation:
      "Think of it like Russian dolls: AI is the largest concept encompassing all intelligent systems. Machine Learning sits inside AI and focuses on systems that learn from data. Deep Learning sits inside ML and specifically uses neural networks with multiple layers.",
    icon: <Brain className="w-6 h-6" />,
    image: "/ai-ml-dl-hierarchy-diagram-showing-nested-relationsh.png",
    difficulty: "Beginner",
  },
  {
    id: 2,
    category: "AI Consciousness",
    myth: "AI can think, feel, and talk like humans with real emotions",
    fact: "AI processes information intelligently but lacks consciousness, emotions, or true understanding",
    explanation:
      "Current AI systems are sophisticated pattern matching and response generation tools. They can simulate conversation and even appear empathetic, but they don't experience emotions or have subjective consciousness like humans do.",
    icon: <Eye className="w-6 h-6" />,
    image: "/robot-with-question-marks-around-head-showing-lack-.png",
    difficulty: "Intermediate",
  },
  {
    id: 3,
    category: "Data Quality",
    myth: "More data always means better AI performance",
    fact: "Data quality matters more than quantity - clean, diverse, and relevant data is essential",
    explanation:
      "Feeding an AI system millions of poor-quality, biased, or irrelevant data points will create a poor-performing system. A smaller dataset of high-quality, well-curated data often produces much better results.",
    icon: <Database className="w-6 h-6" />,
    image: "/comparison-of-messy-data-pile-vs-organized-clean-da.png",
    difficulty: "Intermediate",
  },
  {
    id: 4,
    category: "Accessibility",
    myth: "AI is only for technically skilled programmers and data scientists",
    fact: "AI is accessible to everyone - you likely interact with AI daily through apps and services",
    explanation:
      "From Google search suggestions to Netflix recommendations, from smartphone cameras to voice assistants, AI is already integrated into everyday tools that millions of non-technical people use effortlessly.",
    icon: <Users className="w-6 h-6" />,
    image: "/diverse-group-of-people-using-ai-powered-smartphone.png",
    difficulty: "Beginner",
  },
  {
    id: 5,
    category: "Employment Impact",
    myth: "AI will cause widespread unemployment and make humans obsolete",
    fact: "AI augments human capabilities and creates new job opportunities while changing existing roles",
    explanation:
      "History shows that technological advances create new types of jobs while transforming others. AI will automate routine tasks but will also create demand for AI trainers, explainers, sustainers, and entirely new roles we haven't imagined yet.",
    icon: <Lightbulb className="w-6 h-6" />,
    image: "/humans-and-robots-working-together-collaboratively.png",
    difficulty: "Advanced",
  },
  {
    id: 6,
    category: "AI Control",
    myth: "AI will eventually rule over humans or become uncontrollably dangerous",
    fact: "AI systems are designed, built, and controlled by humans and remain under human governance",
    explanation:
      "While AI safety is a legitimate concern requiring careful attention, current AI systems are tools created by humans for specific purposes. The risks come from how humans choose to develop and deploy AI, not from AI independently deciding to harm humans.",
    icon: <Shield className="w-6 h-6" />,
    image: "/human-hand-controlling-ai-system-with-safety-switch.png",
    difficulty: "Advanced",
  },
  {
    id: 7,
    category: "AI Capabilities",
    myth: "AI is a silver bullet that can solve any problem perfectly",
    fact: "AI is a powerful tool with limitations - its effectiveness depends on data quality and proper implementation",
    explanation:
      "AI excels at specific tasks like pattern recognition and prediction, but it's not magic. It requires good data, proper training, ongoing maintenance, and human oversight. Many problems still require human creativity, empathy, and judgment.",
    icon: <Zap className="w-6 h-6" />,
    image: "/ai-as-one-tool-among-many-in-a-problem-solving-too.png",
    difficulty: "Intermediate",
  },
  {
    id: 8,
    category: "AI Accuracy",
    myth: "AI is always right and completely unbiased",
    fact: "AI can produce errors (hallucinations) and inherit biases from training data created by humans",
    explanation:
      "AI systems learn from data created by humans, so they can perpetuate human biases and make mistakes. They can also 'hallucinate' - confidently provide incorrect information. This is why human oversight and diverse, representative training data are crucial.",
    icon: <AlertTriangle className="w-6 h-6" />,
    image: "/ai-system-showing-both-correct-and-incorrect-outpu.png",
    difficulty: "Advanced",
  },
]

const quizQuestions = [
  {
    question: "What's the relationship between AI, Machine Learning, and Deep Learning?",
    options: [
      "They're all exactly the same thing",
      "AI contains ML, which contains Deep Learning",
      "Deep Learning contains ML, which contains AI",
      "They're completely separate fields",
    ],
    correct: 1,
    explanation:
      "AI is the broadest field, Machine Learning is a subset of AI, and Deep Learning is a specialized subset of ML that uses neural networks.",
  },
  {
    question: "Why is data quality more important than data quantity for AI?",
    options: [
      "Because computers can't process large amounts of data",
      "Because clean, relevant data leads to better AI performance than massive amounts of poor data",
      "Because data quantity doesn't matter at all",
      "Because AI systems prefer smaller datasets",
    ],
    correct: 1,
    explanation:
      "High-quality, clean, and relevant data helps AI systems learn accurate patterns, while large amounts of poor-quality data can lead to biased or incorrect AI behavior.",
  },
  {
    question: "How does AI typically impact employment?",
    options: [
      "It completely replaces all human workers",
      "It has no effect on jobs whatsoever",
      "It transforms existing roles and creates new types of jobs",
      "It only affects technical jobs",
    ],
    correct: 2,
    explanation:
      "AI tends to automate routine tasks while creating new opportunities for human-AI collaboration and entirely new job categories, similar to how previous technological advances transformed the workforce.",
  },
]

export default function AIMythbustersPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [revealedMyths, setRevealedMyths] = useState<Set<number>>(new Set())
  const [currentQuiz, setCurrentQuiz] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [showQuizResults, setShowQuizResults] = useState(false)
  const [animatingCards, setAnimatingCards] = useState<Set<number>>(new Set())

  const handleMythClick = (mythId: number) => {
    if (!revealedMyths.has(mythId)) {
      setAnimatingCards((prev) => new Set(prev).add(mythId))
      setTimeout(() => {
        setRevealedMyths((prev) => new Set(prev).add(mythId))
        setAnimatingCards((prev) => {
          const newSet = new Set(prev)
          newSet.delete(mythId)
          return newSet
        })
      }, 300)
    }
  }

  const handleQuizAnswer = (answerIndex: number) => {
    const newAnswers = [...quizAnswers]
    newAnswers[currentQuiz] = answerIndex
    setQuizAnswers(newAnswers)

    if (currentQuiz < quizQuestions.length - 1) {
      setTimeout(() => setCurrentQuiz(currentQuiz + 1), 6000)
    } else {
      setTimeout(() => setShowQuizResults(true), 6000)
    }
  }

  const resetQuiz = () => {
    setCurrentQuiz(0)
    setQuizAnswers([])
    setShowQuizResults(false)
  }

  const correctAnswers = quizAnswers.filter((answer, index) => answer === quizQuestions[index].correct).length

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/20 px-4 py-2 rounded-full mb-6 bounce-in">
            <AlertTriangle className="w-5 h-5 text-accent-foreground" />
            <span className="text-sm font-medium text-accent-foreground">Myth Detection Mode: ON</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            AI Mythbusters
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Separating AI facts from fiction with interactive myth-busting experiences
          </p>

          {/* Floating AI Elements */}
          <div
            className="absolute top-20 left-10 w-16 h-16 bg-primary/20 rounded-full float"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="absolute top-32 right-16 w-12 h-12 bg-secondary/20 rounded-full float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-20 left-20 w-20 h-20 bg-accent/20 rounded-full float"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </section>

      {/* Myths Section */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Click to Bust These Myths!</h2>
            <p className="text-lg text-muted-foreground">
              Tap any myth card to reveal the truth with interactive animations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {myths.map((myth) => (
              <Card
                key={myth.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  animatingCards.has(myth.id) ? "shake" : ""
                } ${revealedMyths.has(myth.id) ? "ring-2 ring-primary/50" : ""}`}
                onClick={() => handleMythClick(myth.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 p-2 bg-primary/10 rounded-lg">{myth.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {myth.category}
                        </Badge>
                        <Badge
                          variant={
                            myth.difficulty === "Beginner"
                              ? "default"
                              : myth.difficulty === "Intermediate"
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {myth.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <Image
                      src={myth.image || "/placeholder.svg"}
                      alt={`Illustration for ${myth.category}`}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>

                  {!revealedMyths.has(myth.id) ? (
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                        <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-destructive mb-2">MYTH:</h3>
                          <p className="text-sm text-destructive/80">{myth.myth}</p>
                        </div>
                      </div>

                      <Button
                        className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                        size="lg"
                      >
                        🔍 Click to Reveal the Truth!
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4 myth-reveal">
                      <div className="flex items-start gap-3 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                        <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-destructive mb-2">MYTH:</h3>
                          <p className="text-sm text-destructive/80 line-through opacity-60">{myth.myth}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800 fact-slide-in">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-green-700 dark:text-green-400 mb-2">FACT:</h3>
                          <p className="text-sm text-green-600 dark:text-green-300 mb-3">{myth.fact}</p>
                          <p className="text-xs text-green-600/80 dark:text-green-300/80">{myth.explanation}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-center p-2">
                        <Badge className="bg-accent text-accent-foreground">✅ Myth Busted!</Badge>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quiz Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Test Your Knowledge</h2>
            <p className="text-lg text-muted-foreground">Interactive quiz to reinforce what you've learned</p>
          </div>

          {!showQuizResults ? (
            <Card className="p-8">
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline">
                    Question {currentQuiz + 1} of {quizQuestions.length}
                  </Badge>
                  <Progress value={(currentQuiz / quizQuestions.length) * 100} className="w-32" />
                </div>

                <h3 className="text-xl font-semibold mb-6">{quizQuestions[currentQuiz].question}</h3>

                <div className="grid gap-3">
                  {quizQuestions[currentQuiz].options.map((option, index) => {
                    const isAnswered = quizAnswers[currentQuiz] !== undefined
                    const isSelected = quizAnswers[currentQuiz] === index
                    const isCorrect = index === quizQuestions[currentQuiz].correct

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
                        onClick={() => !isAnswered && handleQuizAnswer(index)}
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

                {quizAnswers[currentQuiz] !== undefined && (
                  <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20 bounce-in">
                    <p className="text-sm text-accent-foreground">
                      <strong>Explanation:</strong> {quizQuestions[currentQuiz].explanation}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="p-8 text-center">
              <CardContent className="space-y-6">
                <div className="bounce-in">
                  <h3 className="text-2xl font-bold mb-4">Quiz Complete! 🎉</h3>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {correctAnswers}/{quizQuestions.length}
                  </div>
                  <p className="text-muted-foreground mb-6">
                    {correctAnswers === quizQuestions.length
                      ? "Perfect! You're an AI myth-busting expert!"
                      : correctAnswers >= quizQuestions.length * 0.7
                        ? "Great job! You've got a solid understanding of AI facts."
                        : "Good effort! Consider reviewing the myths above to strengthen your knowledge."}
                  </p>
                </div>

                <div className="grid gap-4 text-left max-w-2xl mx-auto">
                  {quizQuestions.map((question, index) => (
                    <div key={index} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        {quizAnswers[index] === question.correct ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                        <span className="font-medium">Question {index + 1}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{question.explanation}</p>
                    </div>
                  ))}
                </div>

                <Button onClick={resetQuiz} size="lg" className="mt-6">
                  Take Quiz Again
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-primary/20">
            <CardContent className="space-y-6">
              <h2 className="text-3xl font-serif font-bold">Ready to Dive Deeper?</h2>
              <p className="text-lg text-muted-foreground">
                Now that you've busted these myths, explore more about AI and digital literacy
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/ai-exploration" scroll={false}>
                  <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                    Explore More AI Topics
                  </Button>
                </Link>
                <Link href="/advanced-ai-quiz">
                  <Button size="lg" variant="outline">
                    Take Advanced Quiz
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
