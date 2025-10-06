import { motion } from 'framer-motion'
import { Heart, Star, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface IntroStepProps {
  onNext: () => void
  onPrevious: () => void
}

export default function IntroStep({ onNext }: IntroStepProps) {
  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-4xl mx-auto py-8">
      {/* Main Title Animation */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center mb-8"
      >
        <motion.h1 
          className="text-6xl md:text-8xl romantic-font-script romantic-text-gradient mb-4"
          animate={{ 
            textShadow: [
              "0 0 20px rgba(255, 107, 157, 0.5)",
              "0 0 40px rgba(255, 107, 157, 0.8)",
              "0 0 20px rgba(255, 107, 157, 0.5)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Happy Birthday
        </motion.h1>
        
        <motion.h2 
          className="text-4xl md:text-6xl romantic-font-script text-pink-600 mb-2"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Mi Mujer
        </motion.h2>
        
        <motion.p 
          className="text-xl md:text-2xl romantic-font-serif text-pink-500"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Today is all about celebrating you ✨
        </motion.p>
      </motion.div>

      {/* Animated Hearts Circle */}
      <motion.div className="relative mb-12">
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-r from-pink-300 to-rose-300 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Heart className="w-16 h-16 text-white fill-current pulse-love" />
        </motion.div>
        
        {/* Orbiting Elements */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{
              x: -8,
              y: -8,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          >
            <motion.div
              style={{
                x: Math.cos((i * Math.PI * 2) / 8) * 80,
                y: Math.sin((i * Math.PI * 2) / 8) * 80,
              }}
            >
              {i % 2 === 0 ? (
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
              ) : (
                <Sparkles className="w-4 h-4 text-pink-400 fill-current" />
              )}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Welcome Message Card */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="w-full max-w-2xl"
      >
        <Card className="romantic-card sparkle-effect">
          <CardContent className="p-8 text-center">
            <motion.p 
              className="text-lg md:text-xl romantic-font-serif text-gray-700 leading-relaxed mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
            >
              Welcome to your special day, my love. I've created something magical just for you - 
              a journey through all the reasons why you mean the world to me. 
              Each step is filled with love, memories, and birthday wishes from my heart to yours.
            </motion.p>
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 2.5, duration: 0.5 }}
            >
              <Button 
                onClick={onNext}
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white romantic-font-serif text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Begin Our Journey
                <Heart className="w-5 h-5 ml-2 fill-current" />
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}