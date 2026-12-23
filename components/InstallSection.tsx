"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import { getInstalled, getInstallPrompt, promptInstall, subscribeInstall } from "@/lib/install"

const STEPS = {
  iphone: [
    "Bu sayfayı Safari'de aç.",
    "Paylaş düğmesine dokun (yukarı oklu kare).",
    "“Ana Ekrana Ekle”yi seç, sonra “Ekle”.",
    "Ana ekrandaki baloncuktan aç, zile dokunup bildirimlere izin ver.",
  ],
  android: [
    "Bu sayfayı Chrome'da aç.",
    "Sağ üstteki ⋮ menüsüne dokun.",
    "“Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç.",
    "Ana ekrandaki baloncuktan aç, zile dokunup bildirimlere izin ver.",
  ],
}

type Platform = keyof typeof STEPS

/** Yalnız tarayıcıda çizilir (ana ekran "Yükleniyor"dan sonra). */
export function InstallSection() {
  const dialog = useRef<HTMLDialogElement>(null)
  const prompt = useSyncExternalStore(subscribeInstall, getInstallPrompt, () => null)
  const [platform, setPlatform] = useState<Platform>(() =>
    /android/i.test(navigator.userAgent) ? "android" : "iphone",
  )
  const justInstalled = useSyncExternalStore(subscribeInstall, getInstalled, () => false)
  const [standalone] = useState(
    () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true,
  )

  if (standalone || justInstalled) return null

  return (
    <>
      <button
        onClick={() => dialog.current?.showModal()}
        className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-indigo-50 px-4 py-3 text-left text-indigo-950 active:scale-[0.98]"
      >
        <span className="text-2xl" aria-hidden="true">📲</span>
        <span className="flex-1">
          <span className="block text-sm font-bold">Uygulama gibi kullan</span>
          <span className="block text-xs text-indigo-700">Ana ekrana ekle, bildirim al</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto mb-0 w-full max-w-md rounded-t-[2rem] bg-white p-0 text-slate-700 backdrop:bg-slate-950/60"
      >
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Ana ekrana ekle</h2>
            <button onClick={() => dialog.current?.close()} aria-label="Kapat" className="h-10 w-10 rounded-full bg-slate-100">
              ✕
            </button>
          </div>

          <div className="mt-3 flex gap-1 rounded-full bg-slate-100 p-1">
            {(["iphone", "android"] as const).map((value) => (
              <button
                key={value}
                onClick={() => setPlatform(value)}
                aria-pressed={platform === value}
                className={`flex-1 rounded-full py-2 text-sm font-bold ${platform === value ? "bg-white shadow" : "text-slate-500"}`}
              >
                {value === "iphone" ? "iPhone" : "Android"}
              </button>
            ))}
          </div>

          {platform === "android" && prompt && (
            <button onClick={promptInstall} className="mt-4 h-12 w-full rounded-2xl bg-indigo-600 font-bold text-white">
              Şimdi yükle
            </button>
          )}

          <ol className="mt-4 space-y-3 text-sm">
            {STEPS[platform].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </>
  )
}
