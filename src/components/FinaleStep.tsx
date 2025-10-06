import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Gift, Sparkles, Star, PartyPopper, Cake } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface FinaleStepProps {
  onNext: () => void
  onPrevious: () => void
}

const confettiColors = [
  '#ff6b9d', '#ff8fa3', '#a8e6cf', '#ffd700', '#ff7f7f', 
  '#e6e6fa', '#ffb6c1', '#98fb98', '#87ceeb', '#dda0dd'
]

export default function FinaleStep(_props: FinaleStepProps) {
  const [showConfetti, setShowConfetti] = useState(false)
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    // Trigger confetti after component mounts
    const timer1 = setTimeout(() => setShowConfetti(true), 500)
    const timer2 = setTimeout(() => setShowMessage(true), 1000)
    
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const triggerCelebration = () => {
    setShowConfetti(false)
    setTimeout(() => setShowConfetti(true), 100)
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-4xl mx-auto relative overflow-hidden py-8">
      {/* Confetti Animation */}
      <AnimatePresence>
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  backgroundColor: confettiColors[i % confettiColors.length],
                  left: Math.random() * window.innerWidth,
                  top: -20,
                }}
                initial={{ y: -20, rotate: 0, opacity: 1 }}
                animate={{
                  y: window.innerHeight + 100,
                  rotate: Math.random() * 720 - 360,
                  opacity: 0,
                  x: Math.random() * 200 - 100,
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  ease: "easeOut",
                  delay: i * 0.02,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Animated Birthday Title */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: -100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        className="text-center mb-8"
      >
        <motion.h1 
          className="text-5xl md:text-8xl romantic-font-script romantic-text-gradient mb-4"
          animate={{ 
            textShadow: [
              "0 0 20px rgba(255, 107, 157, 0.5)",
              "0 0 40px rgba(255, 107, 157, 0.8)",
              "0 0 60px rgba(255, 107, 157, 1)",
              "0 0 40px rgba(255, 107, 157, 0.8)",
              "0 0 20px rgba(255, 107, 157, 0.5)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎉 Happy Birthday! 🎉
        </motion.h1>
        
        <motion.h2 
          className="text-3xl md:text-5xl romantic-font-script text-pink-600 mb-4"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          My Beautiful Queen
        </motion.h2>
      </motion.div>

      {/* Celebration Icons */}
      <motion.div
        className="flex gap-8 mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        {[Cake, Gift, PartyPopper, Sparkles].map((Icon, index) => (
          <motion.div
            key={index}
            className="text-pink-500"
            animate={{ 
              rotate: [0, 15, -15, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              delay: index * 0.3
            }}
          >
            <Icon className="w-12 h-12 fill-current" />
          </motion.div>
        ))}
      </motion.div>

      {/* Main Birthday Message */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-3xl mb-8"
          >
            <Card className="romantic-card sparkle-effect">
              <CardContent className="p-8 md:p-12 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {/* Birthday Cake Emoji */}
                  <motion.div
                    className="text-8xl mb-6"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    🎂
                  </motion.div>

                  <motion.h3 
                    className="text-2xl md:text-3xl romantic-font-script text-pink-600 mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Today We Celebrate You!
                  </motion.h3>

                  <motion.p 
                    className="text-lg md:text-xl romantic-font-serif text-gray-700 leading-relaxed mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    Another year of your beautiful existence, another year of bringing joy and love into this world. 
                    You deserve all the happiness, all the love, and all the wonderful surprises that life has to offer. 
                    Today is YOUR day, and I'm so grateful I get to celebrate it with you.
                  </motion.p>

                  <motion.p 
                    className="text-xl md:text-2xl romantic-font-script text-pink-600 mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    "May your birthday be filled with endless joy, laughter, and all your heart's desires. 
                    You are loved beyond measure! 💖"
                  </motion.p>

                  {/* Action Buttons */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                  >
                    <Button 
                      onClick={triggerCelebration}
                      size="lg"
                      className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white romantic-font-serif text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      🎉 Celebrate More! 🎉
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={() => window.location.reload()}
                      size="lg"
                      className="romantic-font-serif text-lg px-8 py-4 rounded-full border-pink-300 text-pink-600 hover:bg-pink-50"
                    >
                      ↻ Experience Again
                    </Button>
                  </motion.div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Birthday Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              scale: Math.random() * 0.8 + 0.4,
              rotate: 0
            }}
            animate={{ 
              y: -100,
              x: Math.random() * window.innerWidth,
              rotate: 360,
              scale: [0.4, 1, 0.4]
            }}
            transition={{ 
              duration: Math.random() * 8 + 12,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1.5
            }}
          >
            {i % 4 === 0 && <Heart className="w-6 h-6 text-pink-400 fill-current" />}
            {i % 4 === 1 && <Star className="w-6 h-6 text-yellow-400 fill-current" />}
            {i % 4 === 2 && <Gift className="w-6 h-6 text-purple-400 fill-current" />}
            {i % 4 === 3 && <Sparkles className="w-6 h-6 text-blue-400 fill-current" />}
          </motion.div>
        ))}
      </div>
    </div>
  )
}