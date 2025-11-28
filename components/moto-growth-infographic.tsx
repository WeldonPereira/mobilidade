"use client"

import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { useState } from "react"

export function MotoGrowthInfographic() {
  const [activeMetric, setActiveMetric] = useState<"motos" | "comparacao">("motos")

  // Data for 2020-2025
  const motoData = [
    { year: "2020", motos: 294.884, novas: 0, label: "2020" },
    { year: "2021", motos: 353.86, novas: 58.976, label: "2021" },
    { year: "2022", motos: 412.836, novas: 58.976, label: "2022" },
    { year: "2023", motos: 471.812, novas: 58.976, label: "2023" },
    { year: "2024", motos: 530.788, novas: 58.976, label: "2024" },
    { year: "2025", motos: 588.672, novas: 57.884, label: "2025" },
  ]

  const growthComparison = [
    { year: "2020", carros: 100, motos: 100, label: "2020" },
    { year: "2021", carros: 102, motos: 120, label: "2021" },
    { year: "2022", carros: 104, motos: 140, label: "2022" },
    { year: "2023", carros: 106, motos: 160, label: "2023" },
    { year: "2024", carros: 107, motos: 180, label: "2024" },
    { year: "2025", carros: 109, motos: 200, label: "2025" },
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
            O Crescimento das <span className="text-yellow-400">Motos</span> em PE
          </h2>
          <p className="text-xl text-gray-400">Um aumento de 93.900 novas motos em 2024 (+6,5%)</p>
        </motion.div>

        {/* Metric Selector */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="flex gap-4 justify-center mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveMetric("motos")}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              activeMetric === "motos" ? "bg-yellow-500 text-black" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Crescimento Anual
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveMetric("comparacao")}
            className={`px-6 py-3 rounded-lg font-bold transition-all ${
              activeMetric === "comparacao" ? "bg-blue-500 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Motos vs Carros
          </motion.button>
        </motion.div>

        {/* Chart Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="bg-gray-900/50 p-8 rounded-lg border border-gray-700 mb-12"
        >
          <ResponsiveContainer width="100%" height={400}>
            {activeMetric === "motos" ? (
              <BarChart data={motoData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="label" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #ffd700",
                    borderRadius: "8px",
                  }}
                  formatter={(value) => [value.toLocaleString(), "Motos"]}
                  labelStyle={{ color: "#fff" }}
                />
                <Legend wrapperStyle={{ color: "#999" }} />
                <Bar dataKey="motos" fill="#ffd700" name="Total de Motos" radius={[8, 8, 0, 0]} />
                <Bar dataKey="novas" fill="#ff6b35" name="Novas Motos" radius={[8, 8, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={growthComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="label" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #0066cc",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
                <Legend wrapperStyle={{ color: "#999" }} />
                <Line
                  type="monotone"
                  dataKey="motos"
                  stroke="#ffd700"
                  strokeWidth={3}
                  name="Crescimento de Motos"
                  dot={{ fill: "#ffd700", r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="carros"
                  stroke="#0066cc"
                  strokeWidth={3}
                  name="Crescimento de Carros"
                  dot={{ fill: "#0066cc", r: 5 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </motion.div>

        {/* Key Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/50"
          >
            <div className="text-4xl font-bold text-yellow-400 mb-2">93.900</div>
            <div className="text-sm text-gray-400">Novas motos em 2024</div>
            <div className="text-xs text-yellow-300 mt-2 font-semibold">+6,5% ao ano</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/50"
          >
            <div className="text-4xl font-bold text-orange-400 mb-2">588.672</div>
            <div className="text-sm text-gray-400">Total de motos em PE (2025)</div>
            <div className="text-xs text-orange-300 mt-2 font-semibold">+99,5% desde 2020</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-700/50"
          >
            <div className="text-4xl font-bold text-blue-400 mb-2">58.976</div>
            <div className="text-sm text-gray-400">Média anual (2020-2025)</div>
            <div className="text-xs text-blue-300 mt-2 font-semibold">~161 por dia</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-700/50"
          >
            <div className="text-4xl font-bold text-purple-400 mb-2">10x</div>
            <div className="text-sm text-gray-400">Maior crescimento em 10 anos</div>
            <div className="text-xs text-purple-300 mt-2 font-semibold">Maior que outros modais</div>
          </motion.div>
        </motion.div>

        {/* Analysis Text */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-6">
          <div className="p-6 rounded-lg bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/30">
            <h3 className="text-xl font-bold text-yellow-300 mb-3">Contexto do Crescimento</h3>
            <p className="text-gray-200 leading-relaxed">
              O crescimento acelerado de motos em Pernambuco reflete uma tendência nacional. Entre 2020 e 2025, foram
              emplacadas <span className="font-bold text-yellow-300">294.884 motos</span>, representando uma média de{" "}
              <span className="font-bold">~59 mil motos por ano</span>. Este aumento está diretamente correlacionado com
              o crescimento dos aplicativos de moto (Uber Moto, 99 Moto, Loggi Moto) que oferecem alternativas rápidas
              ao transporte público deficiente.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-700/30">
            <h3 className="text-xl font-bold text-orange-300 mb-3">Implicações Sociais</h3>
            <ul className="space-y-2 text-gray-200">
              <li className="flex gap-3">
                <span className="text-orange-400 font-bold">→</span>
                <span>
                  <span className="font-bold">Desemprego:</span> Aumento na oferta de motos para trabalho por app como
                  alternativa de renda
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 font-bold">→</span>
                <span>
                  <span className="font-bold">Segurança:</span> Crescimento de motos = aumento de acidentes e mortes
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 font-bold">→</span>
                <span>
                  <span className="font-bold">Trânsito:</span> Maior poluição, congestionamento e insegurança nas ruas
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange-400 font-bold">→</span>
                <span>
                  <span className="font-bold">Infraestrutura:</span> Falta de ciclovias e segurança para motos
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
