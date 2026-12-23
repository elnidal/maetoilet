"use client"

export type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

let deferred: InstallPromptEvent | null = null
let installed = false
const listeners = new Set<() => void>()

function set(event: InstallPromptEvent | null) {
  deferred = event
  listeners.forEach((notify) => notify())
}

// Tarayıcı bu olayı sayfa açılırken bir kez gönderir; bileşenlerden önce yakalanmalı.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault()
    set(e as InstallPromptEvent)
  })
  window.addEventListener("appinstalled", () => {
    installed = true
    set(null)
  })
}

export function subscribeInstall(notify: () => void) {
  listeners.add(notify)
  return () => {
    listeners.delete(notify)
  }
}

export const getInstallPrompt = () => deferred
export const getInstalled = () => installed

export async function promptInstall() {
  if (!deferred) return
  await deferred.prompt()
  await deferred.userChoice
  set(null)
}
