import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ChevronRight, Camera, Gift, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import './App.css'

// Step components
import IntroStep from './components/IntroStep'
import AffirmationsStep from './components/AffirmationsStep'
import PhotoGalleryStep from './components/PhotoGalleryStep'
import FinaleStep from './components/FinaleStep'
import BackgroundMusic from './components/BackgroundMusic'

const steps = [
  { id: 'intro', title: 'Welcome', icon: Heart, component: IntroStep },
  { id: 'affirmations', title: 'My Love', icon: Sparkles, component: AffirmationsStep },
  { id: 'photos', title: 'Memories', icon: Camera, component: PhotoGalleryStep },
  { id: 'finale', title: 'Birthday', icon: Gift, component: FinaleStep },
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStep(currentStep + 1)
        setIsTransitioning(false)
      }, 500)
    }
  }

  const previousStep = () => {
    if (currentStep > 0) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStep(currentStep - 1)
        setIsTransitioning(false)
      }, 500)
    }
  }

  const StepComponent = steps[currentStep].component
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden flex flex-col">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/30"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              scale: Math.random() * 0.5 + 0.3
            }}
            animate={{ 
              y: -100,
              x: Math.random() * window.innerWidth,
              rotate: 360 
            }}
            transition={{ 
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Heart className="w-6 h-6 fill-current" />
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <motion.div 
        className="w-full max-w-4xl mx-auto p-4 pt-8"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="romantic-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-4 mb-2">
              <span className="text-sm font-medium romantic-font-serif text-pink-600">
                {steps[currentStep].title}
              </span>
              <span className="text-sm text-pink-400">
                {currentStep + 1} of {steps.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full p-4"
          >
            <StepComponent onNext={nextStep} onPrevious={previousStep} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.div 
        className="w-full max-w-4xl mx-auto p-4 pb-8"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Card className="romantic-card">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={previousStep}
                disabled={currentStep === 0 || isTransitioning}
                className="romantic-font-serif"
              >
                Previous
              </Button>
              
              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`w-3 h-3 rounded-full ${
                      index <= currentStep ? 'bg-pink-500' : 'bg-pink-200'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.2 }}
                  />
                ))}
              </div>

              <Button
                onClick={nextStep}
                disabled={currentStep === steps.length - 1 || isTransitioning}
                className="bg-pink-500 hover:bg-pink-600 romantic-font-serif"
              >
                {currentStep === steps.length - 1 ? 'Celebrate!' : 'Next'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Background Music Player */}
      <BackgroundMusic />
    </div>
  )
}

export default App
