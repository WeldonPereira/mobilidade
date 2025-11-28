"use client"

import { motion } from "framer-motion"

export function Conclusion() {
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
      <div className="max-w-4xl w-full mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            A Realidade de <span className="text-yellow-400">Mirelly</span>
          </h2>
          <p className="text-xl text-gray-400">E de milhões de pessoas que enfrentam o mesmo desafio diariamente</p>
        </motion.div>

        {/* Journey Recap */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-6 mb-12">
          <div className="p-6 rounded-lg bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/30">
            <h3 className="text-lg font-bold text-yellow-300 mb-2">04:45 - Despertador toca</h3>
            <p className="text-gray-300">Mirelly acorda para mais um dia de 285 minutos em transporte público.</p>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-700/30">
            <h3 className="text-lg font-bold text-blue-300 mb-2">06:30 - Primeira viagem</h3>
            <p className="text-gray-300">
              Ônibus lotado, sem integração clara, 75 minutos de trajeto que deveria levar 25.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-700/30">
            <h3 className="text-lg font-bold text-orange-300 mb-2">17:00 - Ciclo se repete</h3>
            <p className="text-gray-300">Volta do trabalho, acompanhada por riscos de acidentes e lotação extrema.</p>
          </div>

          <div className="p-6 rounded-lg bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-700/30">
            <h3 className="text-lg font-bold text-purple-300 mb-2">18:30 a 22:15 - Faculdade</h3>
            <p className="text-gray-300">
              Mais duas viagens. Mais dois períodos de risco, lotação e desgaste físico-mental.
            </p>
          </div>
        </motion.div>

        {/* The Core Problem */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="p-8 rounded-lg bg-gradient-to-r from-red-900/30 to-pink-900/30 border border-red-700/50 mb-12"
        >
          <h3 className="text-2xl font-bold text-red-300 mb-4">O Problema Central</h3>
          <p className="text-gray-200 leading-relaxed">
            Recife não tem um sistema de transporte público integrado, eficiente e seguro. Resultado:{" "}
            <span className="font-bold text-red-300">pessoas como Mirelly perdem 4.75 horas por dia</span> em
            deslocamentos que poderiam ser reduzidos à metade com infraestrutura adequada. Isso afeta saúde mental,
            produtividade, relacionamentos e qualidade de vida.
          </p>
        </motion.div>

        {/* Numbers Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-yellow-400">285</div>
            <div className="text-xs text-gray-400 mt-1">Minutos/dia em transporte</div>
          </div>
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-orange-400">93.900</div>
            <div className="text-xs text-gray-400 mt-1">Novas motos em 2024</div>
          </div>
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-red-400">693</div>
            <div className="text-xs text-gray-400 mt-1">Mortes em 2023</div>
          </div>
          <div className="p-4 rounded-lg bg-gray-900 border border-gray-700 text-center">
            <div className="text-3xl font-bold text-purple-400">50.000</div>
            <div className="text-xs text-gray-400 mt-1">Corridas moto/dia</div>
          </div>
        </motion.div>

        {/* Transformative Solutions */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="space-y-4 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Como a Infraestrutura Transforma Vidas</h3>

          {[
            {
              title: "Metrô Expandido + Ônibus Integrado",
              impact: "Redução de 75 min → 30 min por trajeto",
              color: "from-blue-500 to-cyan-500",
            },
            {
              title: "Ciclovias Seguras",
              impact: "+3 horas de tempo livre + saúde melhorada",
              color: "from-green-500 to-emerald-500",
            },
            {
              title: "Regulação e Segurança Viária",
              impact: "-40% acidentes, -30% mortes",
              color: "from-purple-500 to-pink-500",
            },
            {
              title: "Educação em Mobilidade",
              impact: "Cidadãos conscientes de direitos e deveres",
              color: "from-yellow-500 to-orange-500",
            },
          ].map((solution, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-6 rounded-lg bg-gradient-to-r ${solution.color} bg-opacity-10 border border-gray-700 hover:border-gray-600 transition-colors`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-r ${solution.color} flex items-center justify-center flex-shrink-0 font-bold text-black`}
                >
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white mb-1">{solution.title}</h4>
                  <p className="text-gray-300 text-sm">{solution.impact}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Final Message */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="p-8 rounded-lg bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-2 border-blue-600/50"
        >
          <h3 className="text-2xl font-bold text-blue-300 mb-4">Uma Chamada para Reflexão e Ação</h3>
          <p className="text-gray-200 leading-relaxed mb-6">
            Mirelly é uma pessoa como qualquer outra. Ela trabalha, estuda, sonha com um futuro melhor. Mas seu
            potencial está sendo desperdiçado em deslocamentos ineficientes e perigosos.
          </p>
          <p className="text-gray-200 leading-relaxed mb-6">
            <span className="font-bold text-blue-300">A infraestrutura de transporte não é luxo, é necessidade.</span>{" "}
            Não é apenas sobre "ir de um lugar para outro". É sobre dar oportunidades iguais, preservar vidas, melhorar
            saúde mental e criar uma cidade que funciona para todos.
          </p>
          <p className="text-lg font-semibold text-blue-300 leading-relaxed">
            Recife merece uma rede de transportes que honre o tempo e a vida de suas pessoas.
          </p>
        </motion.div>

        {/* Closing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm">
            Este é a história de Mirelly. Uma história que se repete diariamente para milhões.
          </p>
          <p className="text-gray-600 text-xs mt-4">
            Dados: DETRAN-PE, Ministério Público do Trabalho, Apps de mobilidade urbana (2023-2024)
          </p>
        </motion.div>
      </div>
    </section>
  )
}
