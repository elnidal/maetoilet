"use client"

import { useEffect, useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { api } from "@/convex/_generated/api"
import { dayNumber, questionFor } from "@/convex/questions"

const VOTER_KEY = "taharet-voter"

/** Cihaz başına bir oy için rastgele kimlik; kişiye bağlanmaz. */
function readVoter() {
  const fresh = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
  try {
    const stored = localStorage.getItem(VOTER_KEY)
    if (stored) return stored
    localStorage.setItem(VOTER_KEY, fresh)
  } catch {}
  return fresh
}

/** Yalnız tarayıcıda çizilir (ana ekran "Yükleniyor"dan sonra). */
export function DailyQuestion() {
  const [voter] = useState(readVoter)
  const [day, setDay] = useState(() => dayNumber(Date.now()))
  const [failed, setFailed] = useState(false)
  const results = useQuery(api.poll.results, { day, voter })
  const vote = useMutation(api.poll.vote)

  // Açık kalan uygulamada gece yarısı yeni soruya geçilir.
  useEffect(() => {
    const id = setInterval(() => setDay(dayNumber(Date.now())), 60000)
    return () => clearInterval(id)
  }, [])

  const question = questionFor(day)
  const voted = results != null && results.mine !== null
  const total = results?.counts.reduce((a, b) => a + b, 0) ?? 0

  return (
    <div className="mt-4 rounded-2xl bg-slate-50 p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Günün sorusu</p>
      <p className="mt-1 text-sm font-bold text-slate-900">{question.text}</p>
      <div className="mt-2 space-y-2">
        {question.options.map((option, i) => {
          const percent = voted && total ? Math.round((results.counts[i] / total) * 100) : 0
          const mine = results?.mine === i
          return (
            <button
              key={`${day}-${option}`}
              onClick={() => {
                setFailed(false)
                vote({ day, voter, choice: i }).catch((err) => {
                  if (err instanceof ConvexError && err.data === "day_changed") setDay(dayNumber(Date.now()))
                  setFailed(true)
                })
              }}
              aria-pressed={mine}
              className={`relative flex min-h-11 w-full items-center justify-between overflow-hidden rounded-xl border-2 bg-white px-3 text-sm font-semibold active:scale-[0.98] ${mine ? "border-indigo-500 text-indigo-900" : "border-slate-200 text-slate-700"}`}
            >
              <span className="absolute inset-y-0 left-0 bg-indigo-100 transition-[width] duration-700" style={{ width: `${percent}%` }} />
              <span className="relative">{option}{mine && " ✓"}</span>
              {voted && <span className="relative tabular-nums">%{percent}</span>}
            </button>
          )
        })}
      </div>
      <p className="mt-2 text-xs text-slate-400">
        {failed ? "Oy gönderilemedi. Soru değişmiş olabilir, tekrar dokun." : voted ? `${total} oy · fikrini değiştirebilirsin` : "Sonuçlar oy verince görünür."}
      </p>
    </div>
  )
}
