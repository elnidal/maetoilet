import { ConvexError, v } from "convex/values"
import { mutation, query, internalMutation, type MutationCtx } from "./_generated/server"
import { internal } from "./_generated/api"
import { AUTO_RESET_AFTER_MINUTES, NUDGE_AFTER_MINUTES } from "./constants"

export const getStatus = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("toiletStatus").first()
  },
})

export const enter = mutation({
  args: {
    userName: v.optional(v.string()),
    subscriptionId: v.optional(v.id("pushSubscriptions")),
    /** Karekodla girişte abonelik kimliği henüz yüklenmemiş olabilir. */
    endpoint: v.optional(v.string()),
    /** Önceki kişi çıkışı unuttuysa: onun ziyaretini kapatıp yerine geç. */
    replaceLogId: v.optional(v.id("usageLogs")),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("toiletStatus").first()
    const now = Date.now()
    if (existing?.isOccupied) {
      if (!args.replaceLogId || existing.currentLogId !== args.replaceLogId) {
        throw new ConvexError("already_occupied")
      }
      // Boşalma duyurusu yapılmaz: tuvalet hâlâ dolu, bekleyenler sırada kalır.
      if (existing.reminderJobId) await ctx.scheduler.cancel(existing.reminderJobId)
      await ctx.db.patch(args.replaceLogId, {
        exitedAt: now,
        durationMinutes: Math.max(0, Math.round((now - (existing.occupiedSince ?? now)) / 60000)),
        autoReset: true,
      })
    }
    const displayName = args.userName?.trim().slice(0, 60) || "Biri"

    const endpoint = args.endpoint
    const subscriptionId =
      args.subscriptionId ??
      (endpoint
        ? (await ctx.db.query("pushSubscriptions").withIndex("by_endpoint", (q) => q.eq("endpoint", endpoint)).first())?._id
        : undefined)

    const logId = await ctx.db.insert("usageLogs", {
      userName: args.userName?.trim().slice(0, 60) || undefined,
      enteredAt: now,
      autoReset: false,
    })

    if (existing) {
      await ctx.db.patch(existing._id, {
        isOccupied: true,
        currentUserName: displayName,
        occupiedSince: now,
        nudgedAt: undefined,
        remindAt: undefined,
        reminderJobId: undefined,
        occupantSubscriptionId: subscriptionId,
        currentLogId: logId,
        lastUpdated: now,
      })
    } else {
      await ctx.db.insert("toiletStatus", {
        isOccupied: true,
        currentUserName: displayName,
        occupiedSince: now,
        occupantSubscriptionId: subscriptionId,
        currentLogId: logId,
        lastUpdated: now,
      })
    }

    await ctx.scheduler.runAfter(0, internal.push.broadcast, {
      title: "🚫 Tuvalet doldu",
      body: `${displayName} içeride. Boşuna yürüme, biraz bekle 😄`,
      tag: "toilet-status",
      excludeId: subscriptionId,
    })

    return { logId }
  },
})

/** İçerideki kişi için "X dakika sonra çıkışı hatırlat". minutes = 0 iptal eder. */
export const setReminder = mutation({
  args: {
    logId: v.id("usageLogs"),
    minutes: v.number(),
    subscriptionId: v.optional(v.id("pushSubscriptions")),
  },
  handler: async (ctx, args) => {
    const status = await ctx.db.query("toiletStatus").first()
    if (!status?.isOccupied || status.currentLogId !== args.logId) throw new ConvexError("visit_changed")
    if (status.reminderJobId) await ctx.scheduler.cancel(status.reminderJobId)

    if (args.minutes <= 0 || !args.subscriptionId) {
      await ctx.db.patch(status._id, { remindAt: undefined, reminderJobId: undefined })
      return
    }

    const delayMs = Math.min(args.minutes, AUTO_RESET_AFTER_MINUTES) * 60000
    const reminderJobId = await ctx.scheduler.runAfter(delayMs, internal.toilet.remind, {
      logId: args.logId,
      subscriptionId: args.subscriptionId,
    })
    await ctx.db.patch(status._id, {
      remindAt: Date.now() + delayMs,
      reminderJobId,
      occupantSubscriptionId: args.subscriptionId,
    })
  },
})

export const remind = internalMutation({
  args: { logId: v.id("usageLogs"), subscriptionId: v.id("pushSubscriptions") },
  handler: async (ctx, args) => {
    const status = await ctx.db.query("toiletStatus").first()
    if (!status?.isOccupied || status.currentLogId !== args.logId) return
    await ctx.db.patch(status._id, { remindAt: undefined, reminderJobId: undefined })
    await ctx.scheduler.runAfter(0, internal.push.sendToSubscription, {
      subscriptionId: args.subscriptionId,
      title: "⏰ Hatırlatma",
      body: "Çıktıysan \"Çıktım\" düğmesine basmayı unutma.",
      tag: "reminder",
    })
  },
})

export const exit = mutation({
  args: { logId: v.optional(v.id("usageLogs")) },
  handler: async (ctx, args) => {
    const status = await ctx.db.query("toiletStatus").first()
    // Gecikmiş bir "Çıktım" başkasının ziyaretini kapatmasın.
    if (args.logId && status?.currentLogId !== args.logId) throw new ConvexError("visit_changed")
    const result = await freeToilet(ctx, { autoReset: false })
    if (!result) throw new ConvexError("not_occupied")
    return result
  },
})

/** Durum takılı kalırsa (ör. biri çıkışı işaretlemeden gitti) elle sıfırlama. */
export const forceReset = mutation({
  args: {},
  handler: async (ctx) => {
    const result = await freeToilet(ctx, { autoReset: true, reason: "forced" })
    if (!result) throw new ConvexError("not_occupied")
    return result
  },
})

export const checkTimers = internalMutation({
  args: {},
  handler: async (ctx) => {
    const status = await ctx.db.query("toiletStatus").first()
    if (!status || !status.isOccupied || !status.occupiedSince) return

    const elapsedMinutes = (Date.now() - status.occupiedSince) / 60000

    if (elapsedMinutes >= AUTO_RESET_AFTER_MINUTES) {
      await freeToilet(ctx, { autoReset: true })
      return
    }

    if (elapsedMinutes >= NUDGE_AFTER_MINUTES && !status.nudgedAt) {
      await ctx.db.patch(status._id, { nudgedAt: Date.now() })
      if (status.occupantSubscriptionId) {
        await ctx.scheduler.runAfter(0, internal.push.sendToSubscription, {
          subscriptionId: status.occupantSubscriptionId,
          title: "👀 Hâlâ orada mısın?",
          body: `${NUDGE_AFTER_MINUTES} dakikadır içeridesin. Sorun yoksa boşver, unuttuysan çıkışı yapmayı unutma!`,
          tag: "nudge",
        })
      }
    }
  },
})

async function freeToilet(
  ctx: MutationCtx,
  opts: { autoReset: boolean; reason?: "forced" },
) {
  const status = await ctx.db.query("toiletStatus").first()
  if (!status || !status.isOccupied || !status.occupiedSince) return null

  const now = Date.now()
  const durationMinutes = Math.max(0, Math.round((now - status.occupiedSince) / 60000))

  await ctx.db.patch(status._id, {
    isOccupied: false,
    currentUserName: undefined,
    occupiedSince: undefined,
    nudgedAt: undefined,
    occupantSubscriptionId: undefined,
    currentLogId: undefined,
    remindAt: undefined,
    reminderJobId: undefined,
    lastUpdated: now,
  })
  if (status.reminderJobId) await ctx.scheduler.cancel(status.reminderJobId)

  if (status.currentLogId) {
    await ctx.db.patch(status.currentLogId, {
      exitedAt: now,
      durationMinutes,
      autoReset: opts.autoReset,
    })
  }

  const title =
    opts.reason === "forced"
      ? "🛠️ Elle sıfırlandı"
      : opts.autoReset
        ? "⏰ Otomatik boşaltıldı"
        : "✅ Tuvalet boşaldı!"
  const body =
    opts.reason === "forced"
      ? `${status.currentUserName ?? "Biri"} ${durationMinutes} dakikadır görünüyordu, biri durumu elle sıfırladı.`
      : opts.autoReset
        ? `${status.currentUserName ?? "Biri"} ${durationMinutes} dakikadır içerideydi, sistem otomatik boşalttı.`
        : "Artık kullanıma hazır 🚽"

  // Bekleyenler aynı işlemde okunup silinir; böylece kimse iki bildirim almaz.
  const waiting = await ctx.db.query("waitingQueue").collect()
  waiting.sort((a, b) => a.joinedAt - b.joinedAt)
  await Promise.all(waiting.map((entry) => ctx.db.delete(entry._id)))

  await ctx.scheduler.runAfter(0, internal.push.announceFree, {
    title,
    body,
    waiterIds: waiting.flatMap((entry) => (entry.subscriptionId ? [entry.subscriptionId] : [])),
    excludeId: opts.autoReset ? undefined : status.occupantSubscriptionId,
  })

  return { durationMinutes }
}
