"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function MetroMap() {
  const [selectedLine, setSelectedLine] = useState<string | null>(null)

  const lines = [
    {
      id: "sul",
      name: "Linha Sul",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/20",
      stations: ["Recife", "Central", "Engenho do Meio", "Joana Bezerra", "Cajueiro"],
      coverage: 85,
    },
    {
      id: "centro",
      name: "Linha Centro",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/20",
      stations: ["Bom Jesus", "Joana Bezerra", "Central", "Recife", "Dantas Barreto"],
      coverage: 75,
    },
    {
      id: "norte",
      name: "Linha Norte",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/20",
      stations: ["Setúbal", "Cosme e Damião", "Campina", "Ramos", "Areias"],
      coverage: 65,
    },
  ]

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
            Rede do <span className="text-blue-400">Metrô</span> do Recife
          </h2>
          <p className="text-xl text-gray-400">A cobertura fragmentada deixa áreas inteiras fora da integração</p>
        </motion.div>

        {/* Metro Lines Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {lines.map((line) => (
            <motion.div
              key={line.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedLine(selectedLine === line.id ? null : line.id)}
              className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                selectedLine === line.id
                  ? `border-white bg-gradient-to-br ${line.color} bg-opacity-20`
                  : `border-gray-700 ${line.bgColor} hover:border-gray-600`
              }`}
            >
              <div className={`w-4 h-4 rounded-full mb-3 bg-gradient-to-r ${line.color}`} />
              <h3 className="text-lg font-bold text-white mb-3">{line.name}</h3>

              {selectedLine === line.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 space-y-2"
                >
                  <div className="space-y-2">
                    {line.stations.map((station, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="text-sm text-gray-300 flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-gray-500" />
                        {station}
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex justify-between mb-2">
                      <span className="text-xs text-gray-400">Cobertura de Área</span>
                      <span className="text-xs font-bold text-gray-300">{line.coverage}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${line.coverage}%` }}
                        transition={{ delay: 0.3, duration: 1 }}
                        className={`h-full bg-gradient-to-r ${line.color}`}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Stranger Things Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-8 rounded-lg border border-purple-700/50 mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6">O Tempo de Mirelly em Transportes vs Stranger Things</h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Tempo em ônibus/metrô/dia</span>
                <span className="font-bold text-yellow-400">~4.75 horas</span>
              </div>
              <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
                  style={{ width: "79%" }}
                />
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Equivalente a <span className="font-bold text-yellow-300">2 episódios completos</span> de Stranger
                Things por dia
              </p>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Tempo em ônibus/metrô/semana</span>
                <span className="font-bold text-blue-400">~33.5 horas</span>
              </div>
              <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                  style={{ width: "100%" }}
                />
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Equivalente a <span className="font-bold text-blue-300">uma temporada inteira</span> de Stranger Things
              </p>
            </div>

            <div className="mt-6 p-4 bg-gray-900/50 rounded border border-gray-700">
              <p className="text-gray-300">
                <span className="font-bold text-white">Insight visual:</span> Se Mirelly assistisse Stranger Things
                durante seus deslocamentos, completaria uma temporada a cada semana. Anualmente, seria o equivalente a{" "}
                <span className="font-bold text-purple-300">52 temporadas</span>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Areas without metro coverage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-gray-900/50 p-8 rounded-lg border border-gray-700"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Áreas sem Cobertura de Metrô</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { area: "Recife Antigo e Arredores", distance: "2-3 km" },
              { area: "Zona da Mata Sul", distance: "5-10 km" },
              { area: "Várzea", distance: "7 km" },
              { area: "Ibura e região periférica", distance: "12+ km" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-gray-800/50 rounded border border-gray-700 hover:border-red-700/50 transition-colors"
              >
                <div className="text-sm text-gray-400">Distância da estação mais próxima</div>
                <div className="font-bold text-white">{item.area}</div>
                <div className="text-sm text-red-400 font-semibold mt-1">{item.distance}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
