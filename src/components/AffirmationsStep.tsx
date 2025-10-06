import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface AffirmationsStepProps {
  onNext: () => void
  onPrevious: () => void
}

const affirmations = [
  {
    title: "Your Smile",
    message: "Your smile lights up my entire world and makes even the darkest days feel like sunshine. Every time you smile, my heart skips a beat and I fall in love with you all over again.",
    accent: "💫"
  },
  {
    title: "Your Heart",
    message: "You have the most beautiful, kind, and compassionate heart I've ever known. Your love fills every corner of my soul and makes me want to be the best version of myself.",
    accent: "💖"
  },
  {
    title: "Your Strength",
    message: "You are incredibly strong, resilient, and brave. The way you face challenges with grace and determination inspires me every single day. You're my hero.",
    accent: "✨"
  },
  {
    title: "Your Dreams",
    message: "Your dreams and ambitions are beautiful, and I believe in every single one of them. Watching you pursue your passions makes me so proud to call you mine.",
    accent: "🌟"
  },
  {
    title: "Our Love",
    message: "What we have is magical, rare, and precious. Our love story is my favorite story, and I can't wait to write more beautiful chapters together with you.",
    accent: "💕"
  },
  {
    title: "Your Future",
    message: "Your future is bright and full of endless possibilities. I'm so grateful that I get to be part of your journey and can't wait to see all the amazing things you'll accomplish.",
    accent: "🌈"
  }
]

export default function AffirmationsStep(_props: AffirmationsStepProps) {
  const [currentAffirmation, setCurrentAffirmation] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    
    const timer = setInterval(() => {
      setCurrentAffirmation((prev) => (prev + 1) % affirmations.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [autoPlay])

  const nextAffirmation = () => {
    setAutoPlay(false)
    setCurrentAffirmation((prev) => (prev + 1) % affirmations.length)
  }

  const prevAffirmation = () => {
    setAutoPlay(false)
    setCurrentAffirmation((prev) => (prev - 1 + affirmations.length) % affirmations.length)
  }

  const current = affirmations[currentAffirmation]

  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-4xl mx-auto py-8">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-6xl romantic-font-script romantic-text-gradient mb-4">
          Words from My Heart
        </h1>
        <p className="text-xl romantic-font-serif text-pink-600">
          Beautiful affirmations just for you, my love
        </p>
      </motion.div>

      {/* Main Affirmation Card */}
      <motion.div
        className="w-full max-w-3xl mb-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="romantic-card sparkle-effect min-h-[400px] flex items-center">
          <CardContent className="p-8 md:p-12 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAffirmation}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.9 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                {/* Accent Emoji */}
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {current.accent}
                </motion.div>

                {/* Title */}
                <motion.h2 
                  className="text-3xl md:text-4xl romantic-font-script text-pink-600 mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {current.title}
                </motion.h2>

                {/* Message */}
                <motion.p 
                  className="text-lg md:text-xl romantic-font-serif text-gray-700 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {current.message}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>

      {/* Navigation Controls */}
      <motion.div
        className="flex items-center gap-6 mb-8"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={prevAffirmation}
          className="rounded-full p-3"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        {/* Dots Indicator */}
        <div className="flex gap-2">
          {affirmations.map((_, index) => (
            <motion.button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentAffirmation 
                  ? 'bg-pink-500 scale-125' 
                  : 'bg-pink-200 hover:bg-pink-300'
              }`}
              onClick={() => {
                setAutoPlay(false)
                setCurrentAffirmation(index)
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={nextAffirmation}
          className="rounded-full p-3"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </motion.div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50,
              scale: 0.5,
              opacity: 0.7
            }}
            animate={{ 
              y: -50,
              x: Math.random() * window.innerWidth,
              scale: [0.5, 1, 0.5],
              opacity: [0.7, 1, 0]
            }}
            transition={{ 
              duration: Math.random() * 5 + 8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2
            }}
          >
            <Heart className="w-6 h-6 text-pink-300 fill-current" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}