"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export function CrowdingGame() {
  const [peopleCount, setPeopleCount] = useState(0)
  const [busCapacity] = useState(45)
  const [isAutoAdding, setIsAutoAdding] = useState(false)

  useEffect(() => {
    if (!isAutoAdding) return

    const interval = setInterval(() => {
      setPeopleCount((prev) => Math.min(prev + 1, busCapacity + 20))
    }, 400)

    return () => clearInterval(interval)
  }, [isAutoAdding, busCapacity])

  const crowdingPercentage = Math.min((peopleCount / busCapacity) * 100, 150)
  const isCrowded = peopleCount > busCapacity
  const isVeryFull = peopleCount > busCapacity * 1.2

  const getPeopleCharacter = (index: number) => {
    const chars = ["👤", "🧑", "👨", "👩", "👦", "👧"]
    return chars[index % chars.length]
  }

  return (
    <section className="section py-20">
      <div className="max-w-5xl w-full mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            A Lotação do <span className="text-orange-400">Ônibus</span>
          </h2>
          <p className="text-xl text-gray-400">Ao longo do trajeto, o veículo vai ficando cada vez mais cheio</p>
        </motion.div>

        {/* Bus Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Visual Bus */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center"
          >
            <motion.div
              animate={
                isCrowded
                  ? {
                      x: [0, -2, 2, -2, 0],
                      scale: [1, 1.02, 0.98, 1.02, 1],
                    }
                  : {}
              }
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: isCrowded ? 0.5 : 2,
              }}
              className={`w-full max-w-sm p-6 rounded-full border-4 transition-all ${
                isVeryFull
                  ? "border-red-500 bg-red-900/20"
                  : isCrowded
                    ? "border-orange-500 bg-orange-900/20"
                    : "border-blue-500 bg-blue-900/20"
              }`}
            >
              {/* Bus Interior */}
              <div className="aspect-square flex flex-wrap items-center justify-center gap-2 p-4 bg-gray-900 rounded-lg overflow-hidden">
                {Array.from({ length: Math.min(peopleCount, 65) }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className={`text-lg transition-transform ${
                      peopleCount > busCapacity ? "scale-75 opacity-70" : "scale-100 opacity-100"
                    }`}
                  >
                    {getPeopleCharacter(i)}
                  </motion.div>
                ))}
              </div>

              {/* Status Text */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-center">
                <div
                  className={`text-4xl font-bold ${
                    isVeryFull ? "text-red-400" : isCrowded ? "text-orange-400" : "text-blue-400"
                  }`}
                >
                  {peopleCount}/{busCapacity}
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  {isCrowded ? (
                    <span className="text-red-400 font-bold">
                      {peopleCount > busCapacity * 1.5 ? "🔥 IMPOSSÍVEL ENTRAR" : "⚠️ ACIMA DA CAPACIDADE"}
                    </span>
                  ) : (
                    <span className="text-blue-400">
                      {((peopleCount / busCapacity) * 100).toFixed(0)}% da capacidade
                    </span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Controls and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center gap-6"
          >
            {/* Manual Add Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPeopleCount((prev) => Math.min(prev + 1, busCapacity + 20))}
              disabled={peopleCount >= busCapacity + 20}
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg disabled:opacity-50 transition-all"
            >
              + Adicionar Pessoa
            </motion.button>

            {/* Auto Add Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAutoAdding(!isAutoAdding)}
              className={`px-8 py-4 rounded-lg font-bold text-lg transition-all ${
                isAutoAdding ? "bg-red-600 text-white" : "bg-gray-700 text-gray-200 hover:bg-gray-600"
              }`}
            >
              {isAutoAdding ? "Parar Adição" : "Começar Lotação Automática"}
            </motion.button>

            {/* Reset Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setPeopleCount(0)
                setIsAutoAdding(false)
              }}
              className="px-8 py-4 rounded-lg bg-gray-800 text-gray-200 font-bold hover:bg-gray-700 transition-all"
            >
              Resetar
            </motion.button>

            {/* Crowding Info */}
            <div className="space-y-3 mt-6 p-4 rounded-lg bg-gray-900 border border-gray-700">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Ocupação</span>
                  <span className="font-bold text-white">
                    {Math.min(((peopleCount / busCapacity) * 100).toFixed(0), 200)}%
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${Math.min(crowdingPercentage, 100)}%` }}
                    transition={{ duration: 0.3 }}
                    className={`h-full ${
                      isVeryFull
                        ? "bg-red-500"
                        : isCrowded
                          ? "bg-orange-500"
                          : "bg-gradient-to-r from-blue-500 to-cyan-500"
                    }`}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-gray-700 text-sm text-gray-300 space-y-1">
                <p>
                  ✓ Capacidade normal: <span className="font-bold">{busCapacity} pessoas</span>
                </p>
                <p className={isCrowded ? "text-orange-400" : ""}>
                  ⚠️ Acima da capacidade: <span className="font-bold">+{Math.max(0, peopleCount - busCapacity)}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reality Check */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="p-8 rounded-lg bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-700/50"
        >
          <h3 className="text-2xl font-bold text-white mb-4">A Realidade em Recife</h3>
          <p className="text-gray-200 leading-relaxed">
            Nos horários de pico,{" "}
            <span className="font-bold text-red-300">ônibus chegam com mais de 150% de ocupação</span>. Isso significa
            que além das 45 pessoas sentadas e em pé normalmente, mais <span className="font-bold">25-30 pessoas</span>{" "}
            encontram-se amontoadas no interior do veículo, dificultando respiração, movimento e causando desconforto
            extremo. Mirelly vive essa realidade diariamente.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
