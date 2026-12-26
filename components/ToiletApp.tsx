"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import confetti from "canvas-confetti"
import { useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { api } from "@/convex/_generated/api"
import { getExistingSubscription, isPushSupported, requestPushSubscription } from "@/lib/push-client"
import { averageDurationMinutes } from "@/lib/stats"
import { BellIcon, ChartIcon } from "@/components/icons"
import { Mascot } from "@/components/Mascot"
import { Game } from "@/components/Game"
import { Bubbles } from "@/components/Bubbles"
import { Wall } from "@/components/Wall"
import { QuietBoundary } from "@/components/QuietBoundary"
import { WeekLeader } from "@/components/WeekLeader"
import { DailyQuestion } from "@/components/DailyQuestion"
import { InstallSection } from "@/components/InstallSection"
import { Toast, type ToastTone } from "@/components/Toast"

const JOKES_AVAILABLE = [
  "Yol açık, hadi bakalım 🚀",
  "Taht boş, kral sensin 👑",
  "Şu an dünyanın en sakin yeri burası",
  "Fırsat bu fırsat!",
  "Zil çalmadan yetiş 🔔",
  "Bu sefer kimse önünü kesmez",
  "Nöbetçi öğretmen bile bilmiyor, hadi git",
  "Kuşlar bile bu kadar özgür değil",
  "İçeride hiç kimse yok, tam sana göre",
  "Öğretmenler odası kadar sakin, hatta daha sakin",
  "Bu fırsatı kaçırma, teneffüs kısa sürer",
]

const JOKES_OCCUPIED = [
  "Sabır, güzellik ister 🧘",
  "İçeride ciddi işler dönüyor olabilir",
  "Bekleme odasına hoş geldin",
  "Bu arada bir kahve alsan?",
  "Zil çalarsa suç bizde değil",
  "Nöbetçi öğretmen sırada, sen de sıraya gir",
  "Bu kadar sabır dersin de yok herhalde",
  "Koridor turu atmanın tam zamanı",
  "İçeride kim var bilmiyoruz ama uzun sürüyor",
  "Bir sonraki teneffüse kadar sürebilir (umarım sürmez)",
  "Mutluluğun yolu tuvalette uzun kalmaktan geçer",
]

function pick(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function formatElapsed(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, "0")}`
}

const NAME_KEY = "taharet-name"
const VISIT_KEY = "taharet-my-visit"
const REMINDER_CHOICES = [3, 5, 10]

function readStored(key: string) {
  try {
    return localStorage.getItem(key) ?? ""
  } catch {
    return ""
  }
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {}
}

const PRIMARY =
  "h-14 w-full rounded-2xl text-lg font-bold shadow-lg transition active:scale-[0.98] disabled:opacity-50"

export function ToiletApp() {
  const status = useQuery(api.toilet.getStatus)
  const queue = useQuery(api.queue.list) ?? []
  const rawLogs = useQuery(api.usageLogs.listCompleted)
  const avgMinutes = useMemo(() => averageDurationMinutes(rawLogs ?? []), [rawLogs])

  const enterMutation = useMutation(api.toilet.enter)
  const exitMutation = useMutation(api.toilet.exit)
  const forceResetMutation = useMutation(api.toilet.forceReset)
  const reminderMutation = useMutation(api.toilet.setReminder)
  const subscribeMutation = useMutation(api.pushSubscriptions.subscribe)
  const unsubscribeMutation = useMutation(api.pushSubscriptions.unsubscribe)
  const joinQueueMutation = useMutation(api.queue.join)
  const leaveQueueMutation = useMutation(api.queue.leave)

  // İlk çizim "Yükleniyor" olduğu için localStorage burada güvenle okunabilir.
  const [userName, setUserName] = useState(() => readStored(NAME_KEY))
  const [myVisit, setMyVisit] = useState(() => readStored(VISIT_KEY))
  const [busy, setBusy] = useState(false)
  const [gameOpen, setGameOpen] = useState<"inside" | "waiting" | "free" | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [now, setNow] = useState<number | null>(null)
  const [browserSub, setBrowserSub] = useState<PushSubscription | null>(null)
  const [toast, setToast] = useState<{ message: string; tone: ToastTone } | null>(null)
  const wasOccupiedRef = useRef<boolean | null>(null)

  const subscriptionDoc = useQuery(
    api.pushSubscriptions.findByEndpoint,
    browserSub ? { endpoint: browserSub.endpoint } : "skip",
  )

  function showToast(message: string, tone: ToastTone = "error") {
    setToast({ message, tone })
  }

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(id)
  }, [toast])

  useEffect(() => {
    if (isPushSupported()) {
      getExistingSubscription().then(setBrowserSub)
    }
  }, [])

  useEffect(() => {
    if (status === undefined) return
    if (wasOccupiedRef.current === true && status?.isOccupied === false) {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } })
    }
    wasOccupiedRef.current = status?.isOccupied ?? false
  }, [status])

  const joke = useMemo(
    () => pick(status?.isOccupied ? JOKES_OCCUPIED : JOKES_AVAILABLE),
    [status?.isOccupied],
  )

  useEffect(() => {
    if (!status?.isOccupied) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [status?.isOccupied])

  const elapsedSeconds =
    status?.isOccupied && status.occupiedSince && now
      ? Math.max(0, Math.floor((now - status.occupiedSince) / 1000))
      : 0

  const remainingMinutes = avgMinutes ? avgMinutes - Math.floor(elapsedSeconds / 60) : null

  async function run(action: () => Promise<void>, errorMessage = "Bir şeyler ters gitti, tekrar dene.") {
    setBusy(true)
    try {
      await action()
    } catch (err) {
      console.error(err)
      // Sunucu kodları err.data ile, tarayıcı hataları message ile gelir.
      const msg = err instanceof ConvexError ? String(err.data) : err instanceof Error ? err.message : ""
      if (msg.includes("already_occupied")) showToast("Birileri tam senden önce girdi galiba 😅")
      else if (msg.includes("already_free")) showToast("Zaten boşaldı, hadi git!", "success")
      else if (msg.includes("visit_changed")) showToast("Bu arada içerideki değişmiş, ekrana tekrar bak.")
      else if (msg.includes("permission_denied") || msg.includes("push_not_supported"))
        showToast("Bildirim açılamadı. iPhone'da önce uygulamayı ana ekrana ekle.")
      else showToast(errorMessage)
    } finally {
      setBusy(false)
    }
  }

  /** Bu cihazın bildirim aboneliğini döndürür, yoksa izin isteyip oluşturur. */
  async function ensureSubscription(notifyAll: boolean) {
    if (subscriptionDoc) return subscriptionDoc._id
    const sub = browserSub ?? (await requestPushSubscription())
    const json = sub.toJSON()
    const id = await subscribeMutation({
      endpoint: json.endpoint!,
      p256dh: json.keys!.p256dh!,
      auth: json.keys!.auth!,
      userName,
      notifyAll: browserSub ? undefined : notifyAll,
    })
    setBrowserSub(sub)
    return id
  }

  const handleEnter = () =>
    run(async () => {
      store(NAME_KEY, userName.trim())
      const { logId } = await enterMutation({ userName, subscriptionId: subscriptionDoc?._id })
      store(VISIT_KEY, logId)
      setMyVisit(logId)
    })

  // Kapıdaki karekod /?gir=1 adresini açar: boşsa giriş kendiliğinden işaretlenir.
  const scanHandled = useRef(false)
  const [scanned, setScanned] = useState(false)
  const loaded = status !== undefined
  useEffect(() => {
    if (!loaded || scanHandled.current) return
    scanHandled.current = true
    const url = new URL(window.location.href)
    if (!url.searchParams.has("gir")) return
    // Sayfa yenilenince tekrar giriş yapılmasın.
    window.history.replaceState(null, "", url.pathname)

    setTimeout(() => {
      if (!status?.isOccupied) enterByScan()
      else if (status.currentLogId !== myVisit) setScanned(true)
    }, 0)
  })

  function enterByScan(replaceLogId?: NonNullable<typeof status>["currentLogId"]) {
    run(async () => {
      // Servis çalışanı hazır değilse giriş bekletilmez.
      const sub = isPushSupported()
        ? await Promise.race([
            getExistingSubscription(),
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
          ])
        : null
      const { logId } = await enterMutation({ userName, endpoint: sub?.endpoint, replaceLogId })
      store(VISIT_KEY, logId)
      setMyVisit(logId)
      setScanned(false)
      showToast("Girişin işaretlendi. Çıkınca “Çıktım”a bas.", "success")
    })
  }

  const handleExit = () =>
    run(async () => {
      await exitMutation({ logId: status?.currentLogId })
      showToast("Çıkış kaydedildi, sağ ol! 👋", "success")
    }, "Çıkış kaydedilemedi, tekrar dene.")

  const handleReminder = (minutes: number) =>
    run(async () => {
      // Ziyaret, izin penceresi açılmadan önce sabitlenir.
      const logId = status?.currentLogId
      if (!logId) return
      const subscriptionId = minutes > 0 ? await ensureSubscription(false) : undefined
      await reminderMutation({ logId, minutes, subscriptionId })
      showToast(minutes > 0 ? `${minutes} dk sonra hatırlatacağım ⏰` : "Hatırlatma iptal edildi", "success")
    })

  const handleNotifyWhenFree = () =>
    run(async () => {
      store(NAME_KEY, userName.trim())
      const subscriptionId = await ensureSubscription(false)
      await joinQueueMutation({ userName, subscriptionId })
      showToast("Boşalınca haber vereceğim 🎉", "success")
    })

  const handleEnableAll = () =>
    run(async () => {
      await ensureSubscription(true)
      showToast("Bildirimler açıldı 🔔", "success")
    })

  const handleToggleAll = () =>
    run(async () => {
      if (!browserSub || !subscriptionDoc) return
      const json = browserSub.toJSON()
      await subscribeMutation({
        endpoint: json.endpoint!,
        p256dh: json.keys!.p256dh!,
        auth: json.keys!.auth!,
        userName,
        notifyAll: subscriptionDoc.notifyAll === false,
      })
    })

  const handleDisable = () =>
    run(async () => {
      if (!browserSub) return
      await unsubscribeMutation({ endpoint: browserSub.endpoint })
      await browserSub.unsubscribe()
      setBrowserSub(null)
      showToast("Bildirimler kapatıldı", "success")
    })

  function handleForceReset() {
    if (!confirm("İçeride kimse yok mu? Durum 'Müsait' olarak sıfırlanacak.")) return
    run(async () => {
      await forceResetMutation({})
      showToast("Durum sıfırlandı", "success")
    }, "Sıfırlanamadı, tekrar dene.")
  }

  if (status === undefined) {
    return (
      <main key="loading" className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
        <Mascot busy={false} className="h-32" />
        <span className="sr-only">Yükleniyor…</span>
      </main>
    )
  }

  const isAvailable = !status?.isOccupied
  const isMine = !isAvailable && !!myVisit && status?.currentLogId === myVisit
  const notifOn = !!subscriptionDoc
  const allOn = notifOn && subscriptionDoc?.notifyAll !== false
  const myEntry = queue.find((q) => subscriptionDoc && q.subscriptionId === subscriptionDoc._id)
  const reminderLeft =
    status?.remindAt && now ? Math.max(1, Math.ceil((status.remindAt - now) / 60000)) : null

  // Sırada bekleyen varken içeridekini, boşalınca bekleyeni oyundan kaldırır.
  // Sıra boşalınca silindiği için bekleyen, oyunu açtığı andaki durumdan anlaşılır.
  const freedWhilePlaying = gameOpen === "waiting" && isAvailable
  const gameMessage = isMine
    ? queue.length > 0
      ? "Dışarıda bekleyen var, zinciri bağla!"
      : `İçeridesin, ${formatElapsed(elapsedSeconds)}`
    : isAvailable
      ? freedWhilePlaying
        ? "Boşaldı, hadi koş!"
        : "Tuvalet müsait"
      : `Dolu, ${formatElapsed(elapsedSeconds)}`

  return (
    <main
      key="app"
      className={`relative flex min-h-dvh flex-col items-center ${isAvailable ? "bg-free" : "bg-busy"}`}
    >
      <Bubbles />
      <div className="relative flex w-full max-w-md flex-1 flex-col">
        <header className="relative flex items-center justify-between px-5 pt-[max(1rem,env(safe-area-inset-top))] text-white">
          <h1 className="text-xl font-black tracking-tight">Taharet</h1>
          <div className="flex gap-2">
            <Link
              href="/istatistik"
              aria-label="İstatistik"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
            >
              <ChartIcon />
            </Link>
            <button
              onClick={() => setSettingsOpen((open) => !open)}
              aria-label="Bildirim ayarları"
              aria-expanded={settingsOpen}
              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                notifOn ? "bg-white text-indigo-600" : "bg-white/20 hover:bg-white/30"
              }`}
            >
              <BellIcon muted={!notifOn} />
            </button>
          </div>

          {settingsOpen && (
            <div className="absolute right-5 top-full z-10 mt-2 w-72 rounded-2xl bg-white p-4 text-sm text-slate-700 shadow-2xl">
              {notifOn ? (
                <>
                  <label className="flex items-center justify-between gap-3 font-semibold">
                    Her giriş-çıkışta bildir
                    <input type="checkbox" checked={allOn} onChange={handleToggleAll} disabled={busy} className="h-5 w-5 accent-indigo-600" />
                  </label>
                  <p className="mt-1 text-xs text-slate-500">
                    Kapalıyken yalnızca senin istediğin hatırlatmalar gelir.
                  </p>
                  <button onClick={handleDisable} disabled={busy} className="mt-3 text-xs font-semibold text-rose-600">
                    Bildirimleri tamamen kapat
                  </button>
                </>
              ) : (
                <>
                  <p>Boşalınca ve dolunca telefonuna haber gelsin.</p>
                  <button onClick={handleEnableAll} disabled={busy} className="mt-3 h-11 w-full rounded-xl bg-indigo-600 font-bold text-white">
                    Bildirimleri aç
                  </button>
                </>
              )}
            </div>
          )}
        </header>

        <section className="flex flex-1 flex-col items-center justify-center px-6 py-6 text-center text-white">
          <Mascot busy={!isAvailable} className="h-[min(13rem,23dvh)]" />
          <h2 className="mt-6 text-6xl font-black tracking-tight" aria-live="polite">
            {isAvailable ? "Müsait" : isMine ? "İçeridesin" : "Dolu"}
          </h2>
          <p className="mt-2 text-base font-medium text-white/90">{joke}</p>

          {!isAvailable && status && (
            <div className="mt-5">
              <p className="font-mono text-4xl font-black tabular-nums">{formatElapsed(elapsedSeconds)}</p>
              {!isMine && (
                <p className="mt-1 text-sm font-semibold">
                  {status.currentUserName}
                  {remainingMinutes !== null && remainingMinutes > 0 && ` · yaklaşık ${remainingMinutes} dk kaldı`}
                </p>
              )}
            </div>
          )}

          <QuietBoundary>
            <Wall large={!isAvailable} userName={userName} />
          </QuietBoundary>
        </section>

        <section className="rounded-t-[2rem] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-slate-700 shadow-2xl">
          {isAvailable && (
            <div className="space-y-3">
              <input
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="İsmin (bir kere yaz, hatırlarım)"
                aria-label="İsmin"
                autoComplete="given-name"
                enterKeyHint="go"
                onKeyDown={(e) => e.key === "Enter" && !busy && handleEnter()}
                className="h-12 w-full rounded-2xl border-2 border-slate-200 px-4 text-slate-900 outline-none focus:border-indigo-400"
              />
              <button onClick={handleEnter} disabled={busy} className={`${PRIMARY} bg-indigo-600 text-white`}>
                {busy ? "İşleniyor…" : "Giriyorum"}
              </button>
            </div>
          )}

          {isMine && (
            <div className="space-y-4">
              <button onClick={handleExit} disabled={busy} className={`${PRIMARY} bg-emerald-600 text-white`}>
                {busy ? "İşleniyor…" : "Çıktım"}
              </button>
              <div>
                <p className="mb-2 text-center text-sm font-semibold text-slate-500">
                  {reminderLeft ? `Yaklaşık ${reminderLeft} dk sonra hatırlatacağım` : "Çıkışı unutma, hatırlatayım mı?"}
                </p>
                <div className="flex gap-2">
                  {REMINDER_CHOICES.map((m) => (
                    <button key={m} onClick={() => handleReminder(m)} disabled={busy} className="h-11 flex-1 rounded-xl bg-slate-100 font-bold hover:bg-slate-200">
                      {m} dk
                    </button>
                  ))}
                  {reminderLeft !== null && (
                    <button onClick={() => handleReminder(0)} disabled={busy} className="h-11 rounded-xl px-3 text-sm font-semibold text-rose-600">
                      İptal
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {!isAvailable && !isMine && (
            <div className="space-y-3">
              {scanned && (
                <div className="rounded-2xl bg-amber-50 p-3 text-center">
                  <p className="text-sm font-semibold text-amber-900">Kapıdasın ama hâlâ “Dolu” görünüyor.</p>
                  <button
                    onClick={() => enterByScan(status?.currentLogId)}
                    disabled={busy}
                    className="mt-2 h-11 w-full rounded-xl bg-amber-500 font-bold text-white"
                  >
                    Önceki unutmuş, ben girdim
                  </button>
                </div>
              )}
              {myEntry ? (
                <button onClick={() => leaveQueueMutation({ id: myEntry._id })} className={`${PRIMARY} bg-slate-100 text-slate-700`}>
                  Haber vereceğim ✓ (vazgeç)
                </button>
              ) : (
                <>
                  <input
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="İsmin (sırada görünsün)"
                    aria-label="İsmin"
                    autoComplete="given-name"
                    className="h-12 w-full rounded-2xl border-2 border-slate-200 px-4 text-slate-900 outline-none focus:border-indigo-400"
                  />
                  <button onClick={handleNotifyWhenFree} disabled={busy} className={`${PRIMARY} bg-indigo-600 text-white`}>
                    🔔 Boşalınca haber ver
                  </button>
                </>
              )}
              {queue.length > 0 && (
                <p className="text-center text-sm text-slate-500">
                  Sırada: {queue.map((q) => q.userName).join(", ")}
                </p>
              )}
              <div className="flex justify-center gap-6 text-sm text-slate-500 underline underline-offset-2">
                <button onClick={handleExit} disabled={busy} className="py-2">
                  İçerideki bendim, çıktım
                </button>
                <button onClick={handleForceReset} disabled={busy} className="py-2">
                  Kimse yok, boşalt
                </button>
              </div>
            </div>
          )}

          <button
            onClick={() => setGameOpen(isMine ? "inside" : isAvailable ? "free" : "waiting")}
            className="mt-3 h-12 w-full rounded-2xl bg-amber-300 font-bold text-slate-900 transition active:scale-[0.98]"
          >
            {isMine ? "Hazır oturmuşken bir zincir?" : isAvailable ? "Kelime oyunu: Hem de" : "Beklerken bir zincir?"}
          </button>
          <QuietBoundary>
            <WeekLeader />
          </QuietBoundary>
          <QuietBoundary>
            <DailyQuestion />
          </QuietBoundary>

          <InstallSection />
        </section>
      </div>

      {gameOpen && (
        <Game
          inside={gameOpen === "inside"}
          message={gameMessage}
          urgent={isMine ? queue.length > 0 : freedWhilePlaying}
          onClose={() => setGameOpen(null)}
        />
      )}

      {toast && <Toast message={toast.message} tone={toast.tone} />}
    </main>
  )
}
