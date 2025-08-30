"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Shield,
  Zap,
  Users,
  Eye,
  Lightbulb,
  Globe,
  BookOpen,
  Video,
  FileText,
  ExternalLink,
  ChevronRight,
  Star,
  Clock,
  User,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { StickyHeader } from "@/components/sticky-header"

interface Topic {
  id: number
  title: string
  description: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  icon: React.ReactNode
  image: string
  resources: {
    type: "article" | "video" | "interactive" | "course"
    title: string
    url: string
    provider: string
  }[]
  keyPoints: string[]
  rating: number
  learners: string
}

const topics: Topic[] = [
  {
    id: 1,
    title: "Understanding Neural Networks",
    description:
      "Dive deep into how artificial neural networks mimic the human brain to process information and learn patterns.",
    category: "AI Fundamentals",
    difficulty: "Intermediate",
    duration: "45 min",
    icon: <Brain className="w-6 h-6" />,
    image: "/neural-network-visualization-with-interconnected.png",
    resources: [
      {
        type: "video",
        title: "Neural Networks Explained",
        url: "https://www.youtube.com/watch?v=aircAruvnKk",
        provider: "3Blue1Brown",
      },
      {
        type: "interactive",
        title: "Neural Network Playground",
        url: "https://playground.tensorflow.org/",
        provider: "TensorFlow",
      },
      {
        type: "article",
        title: "A Beginner's Guide to Neural Networks",
        url: "https://towardsdatascience.com/a-beginners-guide-to-neural-networks-d5cf7e369a13",
        provider: "Towards Data Science",
      },
    ],
    keyPoints: [
      "How neurons process and transmit information",
      "Different types of neural network architectures",
      "Training process and backpropagation",
      "Real-world applications and limitations",
    ],
    rating: 4.8,
    learners: "2.3M",
  },
  {
    id: 2,
    title: "AI Ethics and Bias",
    description:
      "Explore the ethical implications of AI systems and learn how to identify and mitigate algorithmic bias.",
    category: "AI Ethics",
    difficulty: "Beginner",
    duration: "30 min",
    icon: <Shield className="w-6 h-6" />,
    image: "/diverse-group-discussing-ai-ethics-around-table.png",
    resources: [
      {
        type: "course",
        title: "AI Ethics for Everyone",
        url: "https://www.edx.org/course/artificial-intelligence-ethics-and-governance",
        provider: "edX",
      },
      {
        type: "article",
        title: "Algorithmic Bias Explained",
        url: "https://www.brookings.edu/research/algorithmic-bias-detection-and-mitigation/",
        provider: "Brookings Institution",
      },
      {
        type: "video",
        title: "The Danger of AI Bias",
        url: "https://www.ted.com/talks/joy_buolamwini_how_i_m_fighting_bias_in_algorithms",
        provider: "TED",
      },
    ],
    keyPoints: [
      "Understanding different types of AI bias",
      "Impact of biased AI on society",
      "Strategies for building fair AI systems",
      "Regulatory frameworks and guidelines",
    ],
    rating: 4.9,
    learners: "1.8M",
  },
  {
    id: 3,
    title: "Machine Learning Algorithms",
    description:
      "Learn about different machine learning algorithms, when to use them, and how they solve real-world problems.",
    category: "Machine Learning",
    difficulty: "Advanced",
    duration: "60 min",
    icon: <Zap className="w-6 h-6" />,
    image: "/machine-learning-algorithm-flowchart-with-decis.png",
    resources: [
      {
        type: "course",
        title: "Machine Learning Course",
        url: "https://www.coursera.org/learn/machine-learning",
        provider: "Stanford/Coursera",
      },
      {
        type: "interactive",
        title: "Algorithm Visualizer",
        url: "https://algorithm-visualizer.org/",
        provider: "Algorithm Visualizer",
      },
      {
        type: "article",
        title: "ML Algorithms Cheat Sheet",
        url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html",
        provider: "Scikit-learn",
      },
    ],
    keyPoints: [
      "Supervised vs unsupervised learning",
      "Classification and regression algorithms",
      "Model evaluation and validation",
      "Feature engineering and selection",
    ],
    rating: 4.7,
    learners: "3.1M",
  },
  {
    id: 4,
    title: "Digital Privacy and Security",
    description: "Understand how to protect your digital footprint and maintain privacy in an AI-driven world.",
    category: "Digital Literacy",
    difficulty: "Beginner",
    duration: "25 min",
    icon: <Eye className="w-6 h-6" />,
    image: "/digital-privacy-shield-protecting-personal-data.png",
    resources: [
      {
        type: "article",
        title: "Digital Privacy Guide",
        url: "https://www.eff.org/issues/privacy",
        provider: "Electronic Frontier Foundation",
      },
      {
        type: "interactive",
        title: "Privacy Checkup Tool",
        url: "https://myaccount.google.com/privacycheckup",
        provider: "Google",
      },
      {
        type: "video",
        title: "Why Privacy Matters",
        url: "https://www.ted.com/talks/glenn_greenwald_why_privacy_matters",
        provider: "TED",
      },
    ],
    keyPoints: [
      "Understanding data collection practices",
      "Privacy settings and controls",
      "Secure communication tools",
      "Digital rights and legislation",
    ],
    rating: 4.6,
    learners: "1.5M",
  },
  {
    id: 5,
    title: "Natural Language Processing",
    description: "Discover how AI understands and generates human language, from chatbots to translation systems.",
    category: "AI Applications",
    difficulty: "Intermediate",
    duration: "50 min",
    icon: <Globe className="w-6 h-6" />,
    image: "/natural-language-processing-visualization-with.png",
    resources: [
      {
        type: "course",
        title: "NLP Specialization",
        url: "https://www.coursera.org/specializations/natural-language-processing",
        provider: "DeepLearning.AI",
      },
      {
        type: "interactive",
        title: "Transformer Visualization",
        url: "https://jalammar.github.io/illustrated-transformer/",
        provider: "Jay Alammar",
      },
      {
        type: "article",
        title: "NLP Progress Tracker",
        url: "https://nlpprogress.com/",
        provider: "NLP Progress",
      },
    ],
    keyPoints: [
      "Text preprocessing and tokenization",
      "Language models and transformers",
      "Sentiment analysis and classification",
      "Machine translation and generation",
    ],
    rating: 4.8,
    learners: "980K",
  },
  {
    id: 6,
    title: "Future of Work with AI",
    description:
      "Explore how AI is reshaping industries and what skills you need to thrive in an AI-augmented workplace.",
    category: "AI Impact",
    difficulty: "Beginner",
    duration: "35 min",
    icon: <Users className="w-6 h-6" />,
    image: "/humans-and-ai-collaborating-in-modern-workplace.png",
    resources: [
      {
        type: "article",
        title: "Future of Work Report",
        url: "https://www.weforum.org/reports/the-future-of-jobs-report-2023",
        provider: "World Economic Forum",
      },
      {
        type: "video",
        title: "AI and the Future of Work",
        url: "https://www.ted.com/talks/kai_fu_lee_how_ai_can_save_our_humanity",
        provider: "TED",
      },
      {
        type: "course",
        title: "AI for Everyone",
        url: "https://www.coursera.org/learn/ai-for-everyone",
        provider: "DeepLearning.AI",
      },
    ],
    keyPoints: [
      "Jobs that AI will create vs eliminate",
      "Essential skills for the AI era",
      "Human-AI collaboration strategies",
      "Reskilling and upskilling opportunities",
    ],
    rating: 4.5,
    learners: "2.7M",
  },
]

const categories = [
  "All",
  "AI Fundamentals",
  "AI Ethics",
  "Machine Learning",
  "Digital Literacy",
  "AI Applications",
  "AI Impact",
]

export default function AIExplorationPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All")
  const [expandedTopic, setExpandedTopic] = useState<number | null>(null)

  const filteredTopics = topics.filter((topic) => {
    const categoryMatch = selectedCategory === "All" || topic.category === selectedCategory
    const difficultyMatch = selectedDifficulty === "All" || topic.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />
      case "article":
        return <FileText className="w-4 h-4" />
      case "interactive":
        return <Zap className="w-4 h-4" />
      case "course":
        return <BookOpen className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/20 px-4 py-2 rounded-full mb-6 bounce-in">
            <Lightbulb className="w-5 h-5 text-accent-foreground" />
            <span className="text-sm font-medium text-accent-foreground">Continuous Learning Mode</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            AI & Digital Literacy Explorer
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Dive deeper into AI concepts, digital literacy, and emerging technologies with curated learning paths
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Learning Resources</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">10M+</div>
              <div className="text-sm text-muted-foreground">Global Learners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">6</div>
              <div className="text-sm text-muted-foreground">Topic Categories</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 bg-muted/30">
        <div className="max-w-1xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground mr-2">Categories:</span>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="text-xs"
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground ">Difficulty:</span>
              {["All", "Beginner", "Intermediate", "Advanced"].map((difficulty) => (
                <Button
                  key={difficulty}
                  variant={selectedDifficulty === difficulty ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className="text-xs"
                >
                  {difficulty}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTopics.map((topic) => (
              <Card key={topic.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={topic.image || "/placeholder.svg"}
                      alt={topic.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {topic.category}
                      </Badge>
                      <Badge
                        variant={
                          topic.difficulty === "Beginner"
                            ? "default"
                            : topic.difficulty === "Intermediate"
                              ? "secondary"
                              : "destructive"
                        }
                        className="text-xs"
                      >
                        {topic.difficulty}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 bg-primary/10 rounded-lg">{topic.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                          {topic.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{topic.description}</p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {topic.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {topic.rating}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {topic.learners}
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mb-4 bg-transparent"
                      onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                    >
                      {expandedTopic === topic.id ? "Hide Details" : "View Details"}
                      <ChevronRight
                        className={`w-4 h-4 ml-2 transition-transform ${expandedTopic === topic.id ? "rotate-90" : ""}`}
                      />
                    </Button>

                    {expandedTopic === topic.id && (
                      <div className="space-y-4 border-t pt-4 animate-in slide-in-from-top-2">
                        <div>
                          <h4 className="font-medium text-sm mb-2">Key Learning Points:</h4>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {topic.keyPoints.map((point, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-medium text-sm mb-2">Learning Resources:</h4>
                          <div className="space-y-2">
                            {topic.resources.map((resource, index) => (
                              <a
                                key={index}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg hover:bg-muted transition-colors text-xs"
                              >
                                {getResourceIcon(resource.type)}
                                <div className="flex-1">
                                  <div className="font-medium">{resource.title}</div>
                                  <div className="text-muted-foreground">{resource.provider}</div>
                                </div>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Recommendation */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">Recommended Learning Path</h2>
          <p className="text-lg text-muted-foreground mb-8">Start with fundamentals and progress to advanced topics</p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 border-green-200 dark:border-green-800">
              <div className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2">1</div>
              <h3 className="font-semibold mb-2">Foundation</h3>
              <p className="text-sm text-muted-foreground">AI Ethics, Digital Privacy, Future of Work</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 border-blue-200 dark:border-blue-800">
              <div className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-2">2</div>
              <h3 className="font-semibold mb-2">Core Concepts</h3>
              <p className="text-sm text-muted-foreground">Neural Networks, NLP Basics</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
              <div className="text-2xl font-bold text-purple-700 dark:text-purple-400 mb-2">3</div>
              <h3 className="font-semibold mb-2">Advanced</h3>
              <p className="text-sm text-muted-foreground">ML Algorithms, Specialized Applications</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-primary/20">
            <CardContent className="space-y-6">
              <h2 className="text-3xl font-serif font-bold">Continue Your Learning Journey</h2>
              <p className="text-lg text-muted-foreground">
                Ready to put your knowledge to the test? Try our interactive challenges and assessments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/ai-literacy-advanced-quiz">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                    Take Advanced Quiz
                  </Button>
                </Link>
                <Link href="/deepfake-knowledge" scroll={false}>
                  <Button size="lg" variant="outline">
                    Learn About Deepfakes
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
