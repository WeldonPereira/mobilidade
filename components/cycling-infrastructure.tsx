"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function CyclingInfrastructure() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null)

  const cyclingData = [
    {
      id: "boaviagem",
      name: "Boa Viagem",
      ciclovias: "Sim - Beira da praia",
      length: "~15 km",
      safety: "Moderada",
      deaths: 2,
      infrastructure: "Bom",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "recifeantico",
      name: "Recife Antigo",
      ciclovias: "Parcial - Desconexo",
      length: "~5 km",
      safety: "Baixa",
      deaths: 8,
      infrastructure: "Ruim",
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: "santo amaro",
      name: "Santo Amaro",
      ciclovias: "Não existem",
      length: "0 km",
      safety: "Muito Baixa",
      deaths: 12,
      infrastructure: "Péssimo",
      color: "from-red-500 to-orange-500",
    },
    {
      id: "ibura",
      name: "Ibura",
      ciclovias: "Não existem",
      length: "0 km",
      safety: "Muito Baixa",
      deaths: 15,
      infrastructure: "Péssimo",
      color: "from-red-500 to-pink-500",
    },
    {
      id: "tamarineira",
      name: "Tamarineira",
      ciclovias: "Parcial - Em construção",
      length: "~8 km",
      safety: "Moderada",
      deaths: 5,
      infrastructure: "Médio",
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: "derby",
      name: "Derby",
      ciclovias: "Não existem",
      length: "0 km",
      safety: "Muito Baixa",
      deaths: 10,
      infrastructure: "Péssimo",
      color: "from-red-500 to-orange-500",
    },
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
            Infraestrutura de <span className="text-green-400">Ciclovias</span> em Recife
          </h2>
          <p className="text-xl text-gray-400">Cobertura fragmentada deixa ciclistas em risco</p>
        </motion.div>

        {/* Cycling Areas Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12"
        >
          {cyclingData.map((area) => (
            <motion.div
              key={area.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedArea(selectedArea === area.id ? null : area.id)}
              className={`p-6 rounded-lg cursor-pointer border-2 transition-all ${
                selectedArea === area.id
                  ? `border-white bg-gradient-to-br ${area.color} bg-opacity-20`
                  : `border-gray-700 bg-gray-900/50 hover:border-gray-600`
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-white">{area.name}</h3>
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${area.color}`} />
              </div>

              <div className="space-y-2 text-sm text-gray-300 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Ciclovias:</span>
                  <span className="font-semibold">{area.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className="font-semibold">{area.infrastructure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Segurança:</span>
                  <span className="font-semibold">{area.safety}</span>
                </div>
              </div>

              {selectedArea === area.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 pt-4 border-t border-gray-700 space-y-3"
                >
                  <div>
                    <div className="text-xs text-gray-400 mb-2">Mortes de Ciclistas/ano</div>
                    <motion.div
                      animate={{
                        width: `${Math.min(area.deaths * 5, 100)}%`,
                      }}
                      initial={{ width: 0 }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className={`h-3 rounded bg-gradient-to-r ${area.color}`}
                    />
                    <div className="text-sm font-bold text-white mt-2">{area.deaths} mortes/ano</div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {area.length === "0 km"
                      ? "Área sem infraestrutura específica. Ciclistas competem com carros e motos."
                      : "Infraestrutura existente, mas precisa melhorias de segurança e integração."}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Cycling vs Moto comparison */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          <div className="p-8 rounded-lg bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-700/50">
            <h3 className="text-2xl font-bold text-green-300 mb-4">Benefícios da Bicicleta</h3>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-green-400">🌍</span>
                <span>
                  <span className="font-bold">Sustentável:</span> Zero emissões
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">💪</span>
                <span>
                  <span className="font-bold">Saúde:</span> Exercício físico diário
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">💰</span>
                <span>
                  <span className="font-bold">Econômico:</span> Quase sem custo
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400">⚡</span>
                <span>
                  <span className="font-bold">Rápido:</span> Evita trânsito
                </span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-lg bg-gradient-to-br from-red-900/30 to-orange-900/30 border border-red-700/50">
            <h3 className="text-2xl font-bold text-red-300 mb-4">Desafios Atuais</h3>
            <ul className="space-y-3 text-gray-200">
              <li className="flex gap-3">
                <span className="text-red-400">❌</span>
                <span>
                  <span className="font-bold">Segurança:</span> 67 mortes de ciclistas em 2023
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400">❌</span>
                <span>
                  <span className="font-bold">Infraestrutura:</span> Ciclovias fragmentadas e desconexas
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400">❌</span>
                <span>
                  <span className="font-bold">Trânsito:</span> Compartilha espaço com carros agressivos
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400">❌</span>
                <span>
                  <span className="font-bold">Clima:</span> Recife quente e úmido dificulta uso
                </span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="p-8 rounded-lg bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-700/50"
        >
          <h3 className="text-2xl font-bold text-blue-300 mb-4">A Solução Necessária</h3>
          <p className="text-gray-200 leading-relaxed mb-6">
            Para que Mirelly e milhares de outras pessoas possam se deslocar com segurança, Recife precisa:
          </p>
          <ul className="space-y-3 text-gray-200">
            <li className="flex gap-3">
              <span className="text-blue-400 font-bold">1.</span>
              <span>
                <span className="font-bold">Metrô e Ônibus Integrados:</span> Tíquete único, frequência aumentada,
                integração real
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-400 font-bold">2.</span>
              <span>
                <span className="font-bold">Rede de Ciclovias Segura:</span> Protegidas, conectadas, com sinalização
                clara
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-400 font-bold">3.</span>
              <span>
                <span className="font-bold">Regulação de Motos:</span> Seguro obrigatório, registro de acidentes,
                responsabilidade
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-400 font-bold">4.</span>
              <span>
                <span className="font-bold">Educação e Segurança:</span> Campanhas, treinamento, fiscalização viária
              </span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
