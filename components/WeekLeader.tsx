"use client"

import { useEffect, useState } from "react"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { dayNumber } from "@/convex/questions"

/** "Hem de" oyununda bu haftanın önde gideni; takma adla. */
export function WeekLeader() {
  const [day, setDay] = useState(() => dayNumber(Date.now()))
  const table = useQuery(api.scores.week, { day, player: "" })

  useEffect(() => {
    const id = setInterval(() => setDay(dayNumber(Date.now())), 60000)
    return () => clearInterval(id)
  }, [])

  const leaders = table?.filter((x) => x.place === 1 && x.points > 0) ?? []
  if (!leaders.length) return null
  return (
    <p className="mt-2 text-center text-sm text-slate-600">
      👑 Hem de&apos;de haftanın lideri: <b className="text-slate-900">{leaders.map((x) => x.nick).join(", ")}</b>, {leaders[0].points} puan
    </p>
  )
}
