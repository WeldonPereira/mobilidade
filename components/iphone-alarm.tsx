"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface IPhoneAlarmProps {
  onDismiss: () => void
}

export function IPhoneAlarm({ onDismiss }: IPhoneAlarmProps) {
  const [isRinging, setIsRinging] = useState(true)
  const [showContent, setShowContent] = useState(false)

  const handleStopAlarm = () => {
    setIsRinging(false)
    setTimeout(() => {
      setShowContent(true)
      setTimeout(() => {
        onDismiss()
      }, 600)
    }, 300)
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center"
    >
      {/* iPhone Frame Simulation */}
      <div className="w-full h-screen flex flex-col items-center justify-center gap-8">
        {/* Status Bar */}
        <div className="w-full px-8 pt-4 flex justify-between text-xs text-gray-400">
          <span>9:41</span>
          <div className="flex gap-1">
            <span>📶</span>
            <span>📡</span>
            <span>🔋</span>
          </div>
        </div>

        {/* Main Clock Display */}
        <motion.div
          animate={isRinging ? { scale: [1, 1.02, 1] } : {}}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
          className="text-center"
        >
          <div className="text-9xl font-light tracking-tight text-white mb-4">06:00</div>
          <div className="text-2xl text-gray-500 font-light mb-12">Alarme</div>
        </motion.div>

        {/* Alarm Label */}
        <motion.div
          animate={isRinging ? { y: [0, -5, 0] } : {}}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 0.8 }}
          className="text-gray-400 text-sm tracking-wide uppercase mb-12"
        >
          {isRinging ? "📳 Segunda-feira" : ""}
        </motion.div>

        {/* Action Buttons */}
        <div className="flex gap-8 mt-16">
          {/* Snooze Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!isRinging}
            className="w-20 h-20 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-400 hover:bg-gray-700/50 transition-colors disabled:opacity-50"
          >
            <span className="text-2xl">+9min</span>
          </motion.button>

          {/* Stop Alarm Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStopAlarm}
            disabled={!isRinging}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-white font-semibold transition-all ${
              isRinging ? "bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/50" : "bg-gray-700"
            }`}
          >
            <span className="text-lg">Parar</span>
          </motion.button>

          {/* Empty Space */}
          <div className="w-20 h-20" />
        </div>

        {/* Loading indicator after dismiss */}
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 text-gray-600 text-sm"
          >
            Carregando...
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
