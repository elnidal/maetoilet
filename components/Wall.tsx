"use client"

import { useEffect, useRef, useState } from "react"
import { useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { api } from "@/convex/_generated/api"
import type { Doc } from "@/convex/_generated/dataModel"

// Duvar boşken dönen sözler: atasözleri ve kendi nüktelerimiz.
const SEEDS = [
  "Sabreden derviş muradına ermiş.",
  "Acele işe şeytan karışır.",
  "Her şeyin bir sırası vardır, şu an seninki değil.",
  "Damlaya damlaya göl olur.",
  "En güzel fikirler kapı kapalıyken gelir.",
  "Beklemek de bir sanattır.",
]

const LIKED_KEY = "taharet-liked"
const WEEK = 7 * 24 * 60 * 60000

function readLiked(): string[] {
  try {
    return JSON.parse(localStorage.getItem(LIKED_KEY) ?? "[]")
  } catch {
    return []
  }
}

/** Yalnız tarayıcıda çizilir (ana ekran "Yükleniyor"dan sonra). */
export function Wall({ large, userName }: { large: boolean; userName: string }) {
  const loaded = useQuery(api.wall.list)
  const notes = loaded ?? []
  const add = useMutation(api.wall.add)
  const like = useMutation(api.wall.like)
  const remove = useMutation(api.wall.remove)

  const dialog = useRef<HTMLDialogElement>(null)
  const [tick, setTick] = useState(0)
  const [text, setText] = useState("")
  const [name, setName] = useState(userName)
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)
  const [liked, setLiked] = useState<string[]>(readLiked)
  const [openedAt, setOpenedAt] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 6000)
    return () => clearInterval(id)
  }, [])

  const lines = [
    ...notes.map((n) => ({ key: n._id as string, text: n.text, name: n.name })),
    ...(notes.length < 4 ? SEEDS.map((s) => ({ key: s, text: s, name: undefined })) : []),
  ]
  const line = lines[tick % lines.length]

  const weekly = notes
    .filter((n) => n.likes > 0 && openedAt - n._creationTime < WEEK)
    .sort((a, b) => b.likes - a.likes)[0]

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim() || sending) return
    setSending(true)
    setError("")
    try {
      await add({ text, name })
      setText("")
    } catch (err) {
      const code = err instanceof ConvexError ? err.data : ""
      setError(code === "too_fast" ? "Duvar çok hızlı doluyor, bir dakika sonra dene." : "Yazılamadı, tekrar dene.")
    } finally {
      setSending(false)
    }
  }

  function pop(note: Doc<"wallNotes">) {
    if (liked.includes(note._id)) return
    const next = [...liked, note._id].slice(-200)
    setLiked(next)
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(next))
    } catch {}
    like({ id: note._id })
  }

  return (
    <>
      <button
        onClick={() => {
          setOpenedAt(Date.now())
          setName((current) => current || userName)
          dialog.current?.showModal()
        }}
        className={`mt-4 w-full rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-white active:scale-[0.98] ${large ? "min-h-24" : ""}`}
      >
        <span key={line.key} className="animate-toast-in block">
          <span className={`block break-words font-semibold ${large ? "text-lg leading-snug" : "text-sm"}`}>“{line.text}”</span>
          {line.name && <span className="block text-xs text-white/80">{line.name}</span>}
        </span>
        <span className="mt-1.5 block text-xs font-bold text-white/80">✏️ Aklına geleni yaz</span>
      </button>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto mb-0 max-h-[85dvh] w-full max-w-md rounded-t-[2rem] bg-white p-0 text-left text-slate-700 backdrop:bg-slate-950/60"
      >
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Kapı Yazıları</h2>
            <button onClick={() => dialog.current?.close()} aria-label="Kapat" className="h-10 w-10 rounded-full bg-slate-100">
              ✕
            </button>
          </div>

          <form onSubmit={send} className="mt-3 space-y-2">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={140}
              rows={2}
              placeholder="Aklına geleni yaz…"
              aria-label="Yazın"
              className="w-full resize-none rounded-2xl border-2 border-slate-200 px-4 py-3 text-base text-slate-900 outline-none focus:border-indigo-400"
            />
            <div className="flex gap-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={30}
                placeholder="İmza (boş olabilir)"
                aria-label="İmza"
                className="h-11 min-w-0 flex-1 rounded-xl border-2 border-slate-200 px-3 text-base text-slate-900 outline-none focus:border-indigo-400"
              />
              <button disabled={sending || !text.trim()} className="h-11 rounded-xl bg-indigo-600 px-5 font-bold text-white disabled:opacity-50">
                Yaz
              </button>
            </div>
            <p className="flex justify-between text-xs text-slate-400">
              <span role="alert" className="text-rose-600">{error}</span>
              <span>{text.length}/140 · 14 gün kalır</span>
            </p>
          </form>

          {weekly && (
            <div className="mt-2 rounded-2xl bg-amber-50 p-3 text-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-700">Haftanın en sevileni</p>
              <p className="mt-1 break-words font-semibold text-slate-900">“{weekly.text}”</p>
            </div>
          )}

          <ul className="mt-3 space-y-2">
            {notes.map((note) => (
              <li key={note._id} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3">
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm text-slate-900">{note.text}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {note.name ?? "İsimsiz"} ·{" "}
                    <button
                      onClick={() => confirm("Bu yazı herkes için silinsin mi?") && remove({ id: note._id })}
                      className="underline"
                    >
                      kaldır
                    </button>
                  </p>
                </div>
                <button
                  onClick={() => pop(note)}
                  aria-label={`Beğen, ${note.likes} beğeni`}
                  aria-pressed={liked.includes(note._id)}
                  className={`h-11 shrink-0 rounded-full px-3 text-sm font-bold ${liked.includes(note._id) ? "bubble-pop bg-sky-100 text-sky-700" : "bg-white shadow"}`}
                >
                  💙 {note.likes}
                </button>
              </li>
            ))}
            {loaded?.length === 0 && <li className="py-4 text-center text-sm text-slate-400">Duvar tertemiz. İlk yazan sen ol.</li>}
          </ul>
        </div>
      </dialog>
    </>
  )
}
