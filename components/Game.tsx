"use client"

import { useEffect, useRef, useState } from "react"

type Props = {
  /** Oyuncu şu an tuvaletin içinde mi */
  inside: boolean
  /** Üst şeritteki durum yazısı */
  message: string
  /** Acele ettiren durumlarda (bekleyen var, boşaldı) şerit renklenir */
  urgent: boolean
  onClose: () => void
}

/**
 * "Hem de" kelime oyunu. public/oyun altında kendi başına duran bir sayfadır;
 * burada iframe ile açılır ki uygulama arkada canlı kalsın ve şerit güncellensin.
 */
export function Game({ inside, message, urgent, onClose }: Props) {
  // İçerideyken yalnız günün zinciri oynanır; durum değişince oyun baştan yüklenmesin.
  const [src] = useState(inside ? "/oyun/index.html#icerde" : "/oyun/index.html")
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  return (
    <div role="dialog" aria-modal="true" aria-label="Hem de kelime oyunu" className="fixed inset-0 z-30 flex flex-col bg-[#17130F]">
      <div
        className={`flex items-center justify-between gap-3 px-5 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] text-sm font-bold ${
          urgent ? "bg-rose-600 text-white" : "bg-[#17130F] text-white"
        }`}
      >
        <p aria-live="polite">{message}</p>
        <button ref={closeRef} onClick={onClose} className="h-11 shrink-0 rounded-xl bg-white/20 px-4 hover:bg-white/30">
          Oyunu kapat
        </button>
      </div>
      <iframe src={src} data-server={process.env.NEXT_PUBLIC_CONVEX_URL} title="Hem de" allow="clipboard-write; autoplay" className="w-full flex-1 border-0" />
    </div>
  )
}
