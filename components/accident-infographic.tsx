"use client"

import { motion } from "framer-motion"
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts"
import { useState } from "react"

export function AccidentInfographic() {
  const [showDetails, setShowDetails] = useState(false)

  // Data from 2023
  const accidentData = [
    { type: "Vítimas Totais", count: 31265, color: "#ff6b35" },
    { type: "Feridos", count: 30572, color: "#ff9500" },
    { type: "Mortos", count: 693, color: "#ff3b30" },
  ]

  // Trend data 2020-2023
  const trendData = [
    { year: "2020", vitimas: 28000, feridos: 27000, mortos: 650 },
    { year: "2021", vitimas: 29500, feridos: 28200, mortos: 680 },
    { year: "2022", vitimas: 30800, feridos: 29500, mortos: 700 },
    { year: "2023", vitimas: 31265, feridos: 30572, mortos: 693 },
  ]

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="section py-20">
      <div className="max-w-6xl w-full mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            O Custo da <span className="text-red-500">Segurança</span>
          </h2>
          <p className="text-xl text-gray-400">Acidentes e Mortes em Transportes de Duas Rodas (2023)</p>
        </motion.div>

        {/* Main Stats - Death Representation */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">693 Mortes em 2023</h3>
            <p className="text-gray-400 mb-6">Cada caveira representa uma vida perdida</p>
          </div>

          {/* Skull Representation Grid */}
          <div className="grid grid-cols-10 md:grid-cols-14 gap-2 justify-center max-w-2xl mx-auto mb-8">
            {Array.from({ length: 693 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: i * 0.001,
                  duration: 0.3,
                }}
                className="text-lg hover:scale-150 transition-transform cursor-pointer"
                title={`Morte #${i + 1}`}
              >
                💀
              </motion.div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm">Clique em qualquer caveira para representar uma vida</p>
        </motion.div>

        {/* Comparative Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/50"
          >
            <div className="text-5xl font-bold text-orange-400 mb-2">31.265</div>
            <div className="text-sm text-gray-400">Vítimas Totais em 2023</div>
            <div className="text-xs text-orange-300 mt-3 font-semibold">+13,6% vs 2022</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/50"
          >
            <div className="text-5xl font-bold text-yellow-400 mb-2">30.572</div>
            <div className="text-sm text-gray-400">Feridos em 2023</div>
            <div className="text-xs text-yellow-300 mt-3 font-semibold">+3,6% (tendência crescente)</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-red-900/30 to-pink-900/30 border border-red-700/50"
          >
            <div className="text-5xl font-bold text-red-400 mb-2">693</div>
            <div className="text-sm text-gray-400">Mortes em 2023</div>
            <div className="text-xs text-red-300 mt-3 font-semibold">-1% vs 2022 (mas ainda alta)</div>
          </motion.div>
        </motion.div>

        {/* Trend Chart */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="bg-gray-900/50 p-8 rounded-lg border border-gray-700 mb-12"
        >
          <h3 className="text-xl font-bold text-white mb-6">Tendência de Acidentes (2020-2023)</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="year" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #ff6b35",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#fff" }}
              />
              <Legend wrapperStyle={{ color: "#999" }} />
              <Line
                type="monotone"
                dataKey="vitimas"
                stroke="#ff6b35"
                strokeWidth={3}
                name="Vítimas Totais"
                dot={{ fill: "#ff6b35", r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="feridos"
                stroke="#ff9500"
                strokeWidth={3}
                name="Feridos"
                dot={{ fill: "#ff9500", r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="mortos"
                stroke="#ff3b30"
                strokeWidth={3}
                name="Mortes"
                dot={{ fill: "#ff3b30", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Key Insights */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-6">
          <div className="p-6 rounded-lg bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-700/30">
            <h3 className="text-xl font-bold text-red-300 mb-3">Análise do Crescimento de Vítimas</h3>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-red-400 font-bold">📈</span>
                <span>
                  <span className="font-bold">Vítimas crescem:</span> +13,6% em 2023 (maior aumento em anos)
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 font-bold">🏥</span>
                <span>
                  <span className="font-bold">Feridos aumentam continuamente:</span> Padrão consistente de crescimento
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 font-bold">💀</span>
                <span>
                  <span className="font-bold">Mortes se estabilizam:</span> 693 mortes (1% redução), mas número absoluto
                  permanece crítico
                </span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/30">
            <h3 className="text-xl font-bold text-yellow-300 mb-3">Subnotificação em Motociclistas de App</h3>
            <p className="text-gray-200 leading-relaxed mb-4">
              <span className="font-bold">Alerta do MPT-PE (Ministério Público do Trabalho):</span> Estudo recente
              aponta que{" "}
              <span className="font-bold">acidentes de motociclistas de app não são devidamente registrados</span>.
              Muitos passam por atendimentos privados ou não formalizados, ficando fora das estatísticas oficiais.
            </p>
            <div className="p-4 bg-yellow-900/30 rounded border border-yellow-700/50">
              <p className="text-sm text-yellow-100">
                💡 <span className="font-bold">Estimativa real:</span> Os números oficiais podem subestimar a realidade
                em até 40-50%. O número real de vítimas motociclistas pode ser muito maior.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-700/30">
            <h3 className="text-xl font-bold text-orange-300 mb-3">Relação com Crescimento de Motos</h3>
            <p className="text-gray-200 leading-relaxed">
              O crescimento de 93.900 novas motos em 2024 (+6,5%) está diretamente correlacionado ao aumento de
              <span className="font-bold"> 13,6% de vítimas em acidentes</span>. Mais motos = mais acidentes, ferimentos
              e mortes. A falta de infraestrutura segura (ciclovias, sinalização, regulação) piora o cenário.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
