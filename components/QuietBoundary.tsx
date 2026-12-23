"use client"

import { Component, type ReactNode } from "react"

/** Ek bir bölüm hata verirse (ör. sunucu henüz güncellenmedi) ana ekran çökmesin. */
export class QuietBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
