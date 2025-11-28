"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function App99Moto() {
  const [requestedMoto, setRequestedMoto] = useState(false)

  return (
    <section className="section py-20">
      <div className="max-w-4xl w-full mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            O Sonho da <span className="text-yellow-400">Mobilidade</span>
          </h2>
          <p className="text-xl text-gray-400">A alternativa que Mirelly gostaria de ter todo dia</p>
        </motion.div>

        {/* 99 Moto Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          {/* Phone Frame */}
          <div className="mx-auto max-w-sm bg-black rounded-3xl p-1 border-8 border-gray-800 shadow-2xl">
            <div className="bg-white rounded-3xl p-6 overflow-hidden">
              {/* Status Bar */}
              <div className="flex justify-between items-center mb-4 text-xs text-gray-600">
                <span>9:41</span>
                <span>📶 📡 🔋</span>
              </div>

              {/* App Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-black">
                  <span className="text-yellow-500">99</span>
                  <span className="text-black"> Moto</span>
                </h3>
                <p className="text-xs text-gray-600">Saiba como chegará</p>
              </div>

              {/* Route Display */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={requestedMoto ? { opacity: 1 } : { opacity: 0.5 }}
                className="space-y-4 mb-6"
              >
                {/* From */}
                <div className="p-3 rounded-lg bg-yellow-50">
                  <div className="text-xs text-gray-600">Partindo de</div>
                  <div className="font-semibold text-black">Sua Casa</div>
                  <div className="text-sm text-gray-500">Bairro - Recife</div>
                </div>

                {/* Route Arrow */}
                <div className="flex justify-center">
                  <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}>
                    <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* To */}
                <div className="p-3 rounded-lg bg-yellow-50">
                  <div className="text-xs text-gray-600">Chegando em</div>
                  <div className="font-semibold text-black">Seu Trabalho</div>
                  <div className="text-sm text-gray-500">Centro - Recife</div>
                </div>
              </motion.div>

              {/* Estimated Time */}
              {requestedMoto && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-lg bg-gray-100"
                >
                  <div className="text-sm text-gray-600">Tempo estimado</div>
                  <div className="text-3xl font-bold text-black">15 min</div>
                  <div className="text-xs text-gray-600 mt-1">vs 90 min de ônibus/metrô</div>
                </motion.div>
              )}

              {/* Main CTA Button */}
              <motion.button
                whileHover={{ scale: requestedMoto ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setRequestedMoto(!requestedMoto)}
                disabled={false}
                className={`w-full py-4 rounded-full font-bold text-lg transition-all ${
                  requestedMoto
                    ? "bg-gray-200 text-gray-600 cursor-default"
                    : "bg-yellow-400 text-black hover:bg-yellow-500"
                }`}
              >
                {requestedMoto ? "✓ Moto Solicitada" : "Solicitar Moto"}
              </motion.button>

              {/* Success Message */}
              {requestedMoto && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 p-4 rounded-lg bg-green-50"
                >
                  <div className="text-xs text-green-700 font-semibold">✓ Motorista a caminho</div>
                  <div className="text-sm text-gray-700 mt-2">Carlos está chegando em 2 minutos</div>
                  <div className="text-xs text-gray-600 mt-3">Moto amarela • Placa ABC-1234</div>
                </motion.div>
              )}

              {/* Bottom Navigation */}
              <div className="mt-6 flex justify-around text-xs text-gray-600">
                <div className="text-center">
                  <div className="text-lg">🏠</div>
                  <div>Início</div>
                </div>
                <div className="text-center">
                  <div className="text-lg">🔍</div>
                  <div>Buscar</div>
                </div>
                <div className="text-center">
                  <div className="text-lg">👤</div>
                  <div>Perfil</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reality Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Dream */}
          <div className="p-8 rounded-lg bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/50">
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">O Sonho</h3>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span>⏱️</span>
                <span>15 minutos de casa ao trabalho</span>
              </li>
              <li className="flex gap-3">
                <span>💺</span>
                <span>Conforto e espaço garantido</span>
              </li>
              <li className="flex gap-3">
                <span>🛡️</span>
                <span>Segurança e pontualidade</span>
              </li>
              <li className="flex gap-3">
                <span>📱</span>
                <span>Tecnologia e facilidade</span>
              </li>
            </ul>
          </div>

          {/* Reality */}
          <div className="p-8 rounded-lg bg-gradient-to-br from-red-900/30 to-orange-900/30 border border-red-700/50">
            <h3 className="text-2xl font-bold text-red-300 mb-4">A Realidade</h3>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span>💰</span>
                <span>R$ 4-5 por corrida (caro para renda baixa)</span>
              </li>
              <li className="flex gap-3">
                <span>📊</span>
                <span>~R$ 400-500/mês em motos</span>
              </li>
              <li className="flex gap-3">
                <span>🚴</span>
                <span>Motos causam 693 mortes/ano em PE</span>
              </li>
              <li className="flex gap-3">
                <span>🔄</span>
                <span>Transporte público ainda é necessário</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Key Insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 p-8 rounded-lg bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/50"
        >
          <p className="text-lg text-gray-100 leading-relaxed">
            <span className="font-bold text-blue-300">A questão central:</span> Mirelly não deveria precisar depender de
            motos por aplicativo para ter mobilidade adequada. Uma infraestrutura de transporte público integrada,
            frequente e confortável seria a solução real para a população de Recife.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
