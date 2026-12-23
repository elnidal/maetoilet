"use node"

import { v } from "convex/values"
import webpush from "web-push"
import { internalAction, type ActionCtx } from "./_generated/server"
import { internal } from "./_generated/api"
import type { Doc } from "./_generated/dataModel"

let configured = false
function ensureConfigured() {
  if (configured) return
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT!,
    process.env.VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!,
  )
  configured = true
}

type Payload = { title: string; body: string; tag?: string }

async function sendOne(ctx: ActionCtx, sub: Doc<"pushSubscriptions">, payload: Payload) {
  ensureConfigured()
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify(payload),
    )
  } catch (err: unknown) {
    const statusCode = (err as { statusCode?: number })?.statusCode
    if (statusCode === 404 || statusCode === 410) {
      await ctx.runMutation(internal.pushSubscriptions.remove, { id: sub._id })
    } else {
      console.error("[push] gönderim hatası:", sub.endpoint, err)
    }
  }
}

export const broadcast = internalAction({
  args: {
    title: v.string(),
    body: v.string(),
    tag: v.optional(v.string()),
    excludeId: v.optional(v.id("pushSubscriptions")),
  },
  handler: async (ctx, { excludeId, ...payload }) => {
    const subs = await ctx.runQuery(internal.pushSubscriptions.listAll, {})
    const targets = subs.filter((s) => s.notifyAll !== false && s._id !== excludeId)
    await Promise.all(targets.map((s) => sendOne(ctx, s, payload)))
  },
})

export const sendToSubscription = internalAction({
  args: {
    subscriptionId: v.id("pushSubscriptions"),
    title: v.string(),
    body: v.string(),
    tag: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const sub = await ctx.runQuery(internal.pushSubscriptions.getById, { id: args.subscriptionId })
    if (!sub) return
    await sendOne(ctx, sub, args)
  },
})

/** Boşalma duyurusu: bekleyenlere kendi mesajı, diğer isteyenlere genel mesaj. */
export const announceFree = internalAction({
  args: {
    title: v.string(),
    body: v.string(),
    waiterIds: v.array(v.id("pushSubscriptions")),
    excludeId: v.optional(v.id("pushSubscriptions")),
  },
  handler: async (ctx, args) => {
    const subs = await ctx.runQuery(internal.pushSubscriptions.listAll, {})
    await Promise.all(
      subs.map(async (sub) => {
        const place = args.waiterIds.indexOf(sub._id)
        if (place === 0) {
          await sendOne(ctx, sub, { title: "🎉 Sıra sende!", body: "Tuvalet boşaldı, hadi git.", tag: "toilet-status" })
        } else if (place > 0 || (sub.notifyAll !== false && sub._id !== args.excludeId)) {
          await sendOne(ctx, sub, { title: args.title, body: args.body, tag: "toilet-status" })
        }
      }),
    )
  },
})
