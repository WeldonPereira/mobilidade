"use client"

import { motion } from "framer-motion"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export function AppGrowthInfographic() {
  // Timeline data for app growth
  const appGrowthData = [
    { month: "Jan", corridas: 20000, label: "Baseline" },
    { month: "Jun", corridas: 25000, label: "+25%" },
    { month: "Dez", corridas: 30000, label: "+50%" },
    { month: "Jun+1", corridas: 40000, label: "Dobro" },
    { month: "Dez+1", corridas: 50000, label: "+150%" },
  ]

  const monthlyGrowth = [
    { month: "Jan 2023", corridas: 20000 },
    { month: "Feb", corridas: 21500 },
    { month: "Mar", corridas: 23200 },
    { month: "Apr", corridas: 25000 },
    { month: "May", corridas: 27000 },
    { month: "Jun", corridas: 29500 },
    { month: "Jul", corridas: 32000 },
    { month: "Aug", corridas: 35000 },
    { month: "Sep", corridas: 38500 },
    { month: "Oct", corridas: 42000 },
    { month: "Nov", corridas: 46000 },
    { month: "Dec 2024", corridas: 50000 },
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
            Crescimento dos <span className="text-yellow-400">Apps de Moto</span>
          </h2>
          <p className="text-xl text-gray-400">De 20.000 para 50.000 corridas por dia em 2 anos (+150%)</p>
        </motion.div>

        {/* Main Chart */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="bg-gray-900/50 p-8 rounded-lg border border-gray-700 mb-12"
        >
          <h3 className="text-xl font-bold text-white mb-6">Projeção de Crescimento (Estima 2023-2024)</h3>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={monthlyGrowth}>
              <defs>
                <linearGradient id="colorCorridas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffd700" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ffd700" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="month" stroke="#999" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "2px solid #ffd700",
                  borderRadius: "8px",
                }}
                formatter={(value) => [value.toLocaleString() + " corridas", "Corridas/dia"]}
                labelStyle={{ color: "#fff" }}
              />
              <Area
                type="monotone"
                dataKey="corridas"
                stroke="#ffd700"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCorridas)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Growth Milestones */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-4 mb-12">
          {appGrowthData.map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-4 rounded-lg bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/30 hover:border-yellow-600/60 transition-colors"
            >
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ delay: idx * 0.1, repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                  className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center font-bold text-black text-lg"
                >
                  {idx + 1}
                </motion.div>
                <div className="flex-1">
                  <div className="font-bold text-white">{milestone.month}</div>
                  <div className="text-gray-400">{milestone.label}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-400">{milestone.corridas.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">corridas/dia</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Key Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-700/50"
          >
            <div className="text-5xl font-bold text-yellow-400 mb-2">50.000</div>
            <div className="text-sm text-gray-400">Corridas de moto por dia</div>
            <div className="text-xs text-yellow-300 mt-3 font-semibold">Estimado 2024</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-700/50"
          >
            <div className="text-5xl font-bold text-orange-400 mb-2">150%</div>
            <div className="text-sm text-gray-400">Crescimento em 2 anos</div>
            <div className="text-xs text-orange-300 mt-3 font-semibold">De 20k para 50k corridas</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-lg bg-gradient-to-br from-red-900/30 to-pink-900/30 border border-red-700/50"
          >
            <div className="text-5xl font-bold text-red-400 mb-2">~18M</div>
            <div className="text-sm text-gray-400">Corridas por mês</div>
            <div className="text-xs text-red-300 mt-3 font-semibold">600.000/dia de motos</div>
          </motion.div>
        </motion.div>

        {/* Apps Overview */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {[
            { name: "99 Moto", market: "45%", color: "from-yellow-500 to-orange-500" },
            { name: "Uber Moto", market: "35%", color: "from-black to-gray-800" },
            { name: "Outros", market: "20%", color: "from-gray-500 to-gray-700" },
          ].map((app, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-lg bg-gradient-to-br ${app.color} bg-opacity-20 border border-gray-700 hover:border-gray-600 transition-colors`}
            >
              <h3 className="text-lg font-bold text-white mb-3">{app.name}</h3>
              <div className="text-4xl font-bold text-yellow-400 mb-2">{app.market}</div>
              <div className="text-sm text-gray-400">Fatia do mercado</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Impact Analysis */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-6">
          <div className="p-6 rounded-lg bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-700/30">
            <h3 className="text-xl font-bold text-green-300 mb-3">Oportunidades</h3>
            <ul className="space-y-2 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>
                  <span className="font-bold">Rapidez:</span> Reduz tempos de deslocamento significativamente
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>
                  <span className="font-bold">Renda:</span> Oportunidade de trabalho para motociclistas
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">✓</span>
                <span>
                  <span className="font-bold">Tecnologia:</span> Apps facilitam reserva e rastreamento
                </span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-700/30">
            <h3 className="text-xl font-bold text-red-300 mb-3">Desafios e Riscos</h3>
            <ul className="space-y-2 text-gray-200">
              <li className="flex gap-3">
                <span className="text-red-400">⚠️</span>
                <span>
                  <span className="font-bold">Segurança:</span> +50% aumento em acidentes com motos
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400">⚠️</span>
                <span>
                  <span className="font-bold">Custo:</span> R$ 400-500/mês é insustentável para população de baixa renda
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400">⚠️</span>
                <span>
                  <span className="font-bold">Formalidade:</span> Maioria dos motociclistas de app sem registro formal
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400">⚠️</span>
                <span>
                  <span className="font-bold">Desigualdade:</span> Aprofunda divisão entre quem pode pagar e quem não
                  pode
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
