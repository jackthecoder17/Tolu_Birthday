/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface PhotoGalleryStepProps {
  onNext: () => void
  onPrevious: () => void
}

// Your actual photos and videos - using your uploaded files!
const photos = [
  {
    id: 1,
    url: "/photos/first_date.JPG",
    type: "image",
    caption: "Took a while before we finally went on our first date - but it was worth the wait! ✨",
    date: "Our first date"
  },
  {
    id: 2,
    url: "/photos/b7757bbb-2dea-49fa-9af2-35d66d1185b1.JPG",
    type: "image", 
    caption: "Can't believe you actually tried gatekeeping this pic till i asked for it . Do better 💫",
    date: "Beautiful memories"
  },
  {
    id: 3,
    url: "/photos/IMG_6299.JPG",
    type: "image",
    caption: "You and your mid ass painting, Mine was better and you know that",
    date: "Sweet moments"
  },
  {
    id: 4,
    url: "/photos/4D90567C-972F-4F6E-8108-A64C566AC7F5.MP4",
    type: "video",
    caption: "Your goofy ass🎥",
    date: "Video memories"
  },
  {
    id: 5,
    url: "/photos/IMG_6313.JPG", 
    type: "image",
    caption: "Oh my days we look so good together",
    date: "Perfect together"
  },
  {
    id: 6,
    url: "/photos/C9C321E1-EFE7-4D53-BB11-461F79E55ADB.MP4",
    type: "video",
    caption: "I miss our late night walks sometimes",
    date: "One day in school shaa"
  },
  {
    id: 7,
    url: "/photos/IMG_6450.MOV",
    type: "video", 
    caption: "Welp what can i say, You are a definitely a 10",
    date: "Captured love"
  }
]

export default function PhotoGalleryStep(_props: PhotoGalleryStepProps) {
  const [currentPhoto, setCurrentPhoto] = useState(0)

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length)
  }

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const current = photos[currentPhoto]

  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-6xl mx-auto py-8">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-6xl romantic-font-script romantic-text-gradient mb-4">
          Our Beautiful Memories
        </h1>
        <p className="text-xl romantic-font-serif text-pink-600">
          Every picture and video tells our love story 💕
        </p>
      </motion.div>

      {/* Main Photo Display */}
      <motion.div
        className="w-full max-w-4xl mb-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="romantic-card overflow-hidden">
          <CardContent className="p-0 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhoto}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative"
              >
                {/* Media Display - Photo or Video */}
                <div className="min-h-[400px] max-h-[800px] bg-gradient-to-br from-pink-100 to-rose-100 rounded-lg overflow-hidden flex items-center justify-center">
                  {current.type === 'video' ? (
                    <video
                      src={current.url}
                      className="max-w-full max-h-full object-contain"
                      controls
                      loop
                      muted
                      preload="metadata"
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img
                      src={current.url}
                      alt={current.caption}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                  )}
                </div>

                {/* Photo Frame Effect */}
                <div className="absolute inset-0 border-8 border-white rounded-lg shadow-2xl pointer-events-none"></div>

                {/* Navigation Arrows */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6 text-pink-600" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg"
                >
                  <ChevronRight className="w-6 h-6 text-pink-600" />
                </Button>

                {/* Photo Counter */}
                <div className="absolute top-4 right-4 bg-white/90 rounded-full px-3 py-1 text-sm font-medium text-pink-600">
                  {currentPhoto + 1} / {photos.length}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Caption */}
            <motion.div
              className="p-6 bg-white/95"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  <h3 className="text-lg romantic-font-serif text-pink-600 mb-2">
                    {current.date}
                  </h3>
                  <p className="text-gray-700 romantic-font-serif italic">
                    "{current.caption}"
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Thumbnail Navigation - CENTERED */}
      <motion.div
        className="flex gap-2 mb-8 justify-center items-center flex-wrap px-4 max-w-4xl mx-auto"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {photos.map((photo, index) => (
          <motion.button
            key={photo.id}
            onClick={() => setCurrentPhoto(index)}
            className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              index === currentPhoto 
                ? 'border-pink-500 shadow-lg scale-110' 
                : 'border-pink-200 hover:border-pink-300'
            }`}
            whileHover={{ scale: index === currentPhoto ? 1.1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {photo.type === 'video' ? (
              <>
                <video
                  src={photo.url}
                  className="w-full h-full object-cover"
                  muted
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-white" />
                </div>
              </>
            ) : (
              <img
                src={photo.url}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Floating Hearts around photos */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0.3,
              opacity: 0.4
            }}
            animate={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: [0.3, 0.6, 0.3],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Heart className="w-4 h-4 text-pink-300 fill-current" />
          </motion.div>
        ))}
      </div>

      {/* Note for customization - CENTERED */}
      <motion.div
        className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg max-w-md text-center mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-sm text-yellow-700 romantic-font-serif">
          🎥📸 <strong>Your photos and videos are now live!</strong> Your beautiful memories are ready to be experienced in this romantic gallery!
        </p>
      </motion.div>
    </div>
  )
}