import { mascotSvg } from "@/lib/mascot.mjs"

export function Mascot({ busy, className }: { busy: boolean; className?: string }) {
  return (
    <svg
      key={busy ? "busy" : "free"}
      viewBox="0 0 200 220"
      className={`mascot ${busy ? "mascot-busy" : "mascot-free"} overflow-visible ${className ?? ""}`}
      aria-hidden="true"
      // Sabit, projeye ait çizim; kullanıcı verisi içermez.
      dangerouslySetInnerHTML={{ __html: mascotSvg(busy) }}
    />
  )
}
