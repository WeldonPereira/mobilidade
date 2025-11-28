"use client"

import { useRef } from "react"
import { motion } from "framer-motion"

export function MirellyJourney() {
  const containerRef = useRef<HTMLDivElement>(null)

  const journeys = [
    {
      id: 1,
      title: "Ida ao Trabalho",
      time: "06:30 - 07:45",
      duration: 75,
      icon: "🚌",
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: 2,
      title: "Volta do Trabalho",
      time: "17:00 - 18:15",
      duration: 75,
      icon: "🚇",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 3,
      title: "Ida para Faculdade",
      time: "18:30 - 19:30",
      duration: 60,
      icon: "🚌",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 4,
      title: "Volta para Casa",
      time: "21:00 - 22:15",
      duration: 75,
      icon: "🚇",
      color: "from-purple-500 to-pink-500",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="section py-20">
      <div className="max-w-4xl w-full" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            A Rotina de <span className="text-yellow-400">Mirelly</span>
          </h2>
          <p className="text-xl text-gray-400">4 viagens por dia. O custo humano da mobilidade urbana em Recife.</p>
        </motion.div>

        {/* Journey Timeline */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-6">
          {journeys.map((journey, index) => (
            <motion.div key={journey.id} variants={itemVariants} className="flex items-center gap-4">
              {/* Timeline Marker */}
              <div className="flex flex-col items-center">
                <motion.div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl bg-gradient-to-br ${journey.color} shadow-lg`}
                  whileHover={{ scale: 1.1 }}
                >
                  {journey.icon}
                </motion.div>
                {index < journeys.length - 1 && (
                  <div className="w-1 h-24 bg-gradient-to-b from-gray-700 to-transparent mt-2" />
                )}
              </div>

              {/* Journey Card */}
              <motion.div
                className={`flex-1 p-6 rounded-lg bg-gradient-to-r ${journey.color} bg-opacity-10 border border-gray-700 hover:border-gray-600 transition-all`}
                whileHover={{ x: 10 }}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white">{journey.title}</h3>
                  <span className="text-sm text-gray-300">{journey.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(journey.duration / 2, 100)}%` }}
                      transition={{ delay: 0.3, duration: 1 }}
                      className={`h-full bg-gradient-to-r ${journey.color}`}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-300">{journey.duration}min</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Total Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-yellow-400">4</div>
            <div className="text-sm text-gray-400 mt-1">Viagens/dia</div>
          </div>
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-blue-400">285</div>
            <div className="text-sm text-gray-400 mt-1">Min/dia</div>
          </div>
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-orange-400">20</div>
            <div className="text-sm text-gray-400 mt-1">Horas/semana</div>
          </div>
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-pink-400">80</div>
            <div className="text-sm text-gray-400 mt-1">Horas/mês</div>
          </div>
        </motion.div>

        {/* Key Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-20 p-8 rounded-lg bg-gradient-to-r from-orange-900/30 to-red-900/30 border border-orange-700/50"
        >
          <p className="text-lg text-gray-200 leading-relaxed">
            <span className="font-bold text-orange-400">Mirelly não é um caso isolado.</span> Milhares de pessoas em
            Recife enfrentam a mesma rotina exaustiva: falta de integração entre ônibus e metrô, veículos lotados,
            atrasos frequentes e uma infraestrutura de transporte que não acompanha as necessidades da população.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
