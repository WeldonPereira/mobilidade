"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { IPhoneAlarm } from "@/components/iphone-alarm"
import { MirellyJourney } from "@/components/mirelly-journey"
import { MetroMap } from "@/components/metro-map"
import { CrowdingGame } from "@/components/crowding-game"
import { App99Moto } from "@/components/app-99-moto"
import { MotoGrowthInfographic } from "@/components/moto-growth-infographic"
import { AppGrowthInfographic } from "@/components/app-growth-infographic"
import { AccidentInfographic } from "@/components/accident-infographic"
import { CyclingInfrastructure } from "@/components/cycling-infrastructure"
import { Conclusion } from "@/components/conclusion"

export default function Home() {
  const [alarmDismissed, setAlarmDismissed] = useState(false)

  return (
    <main className="w-full bg-black text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!alarmDismissed && <IPhoneAlarm onDismiss={() => setAlarmDismissed(true)} />}
      </AnimatePresence>

      {alarmDismissed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <MirellyJourney />
          <MetroMap />
          <CrowdingGame />
          <App99Moto />
          <MotoGrowthInfographic />
          <AppGrowthInfographic />
          {/* Added accident and cycling infrastructure sections */}
          <AccidentInfographic />
          <CyclingInfrastructure />
          <Conclusion />
        </motion.div>
      )}
    </main>
  )
}
