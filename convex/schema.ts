import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

export default defineSchema({
  toiletStatus: defineTable({
    isOccupied: v.boolean(),
    currentUserName: v.optional(v.string()),
    occupiedSince: v.optional(v.number()),
    nudgedAt: v.optional(v.number()),
    occupantSubscriptionId: v.optional(v.id("pushSubscriptions")),
    currentLogId: v.optional(v.id("usageLogs")),
    remindAt: v.optional(v.number()),
    reminderJobId: v.optional(v.id("_scheduled_functions")),
    lastUpdated: v.number(),
  }),

  usageLogs: defineTable({
    userName: v.optional(v.string()),
    enteredAt: v.number(),
    exitedAt: v.optional(v.number()),
    durationMinutes: v.optional(v.number()),
    autoReset: v.boolean(),
  }),

  pushSubscriptions: defineTable({
    endpoint: v.string(),
    p256dh: v.string(),
    auth: v.string(),
    userName: v.optional(v.string()),
    /** false: yalnızca istediği hatırlatmaları alır. Boş: her değişiklikte bildirim. */
    notifyAll: v.optional(v.boolean()),
  }).index("by_endpoint", ["endpoint"]),

  pollVotes: defineTable({
    day: v.number(),
    voter: v.string(),
    choice: v.number(),
  }).index("by_day_voter", ["day", "voter"]),

  gameScores: defineTable({
    day: v.number(),
    /** Cihaza özgü rastgele kimlik; dışarı verilmez. */
    player: v.string(),
    nick: v.string(),
    points: v.number(),
    objections: v.number(),
    ending: v.union(v.literal("koptu"), v.literal("baglandi"), v.literal("tukendi")),
    /** 4. halkada zor yol seçildi mi */
    hard: v.optional(v.boolean()),
    words: v.array(v.object({ kelime: v.string(), puan: v.number(), itiraz: v.boolean() })),
  })
    .index("by_day_player", ["day", "player"])
    .index("by_player", ["player"]),

  wallNotes: defineTable({
    text: v.string(),
    name: v.optional(v.string()),
    likes: v.number(),
  }),

  waitingQueue: defineTable({
    userName: v.string(),
    subscriptionId: v.optional(v.id("pushSubscriptions")),
    joinedAt: v.number(),
  }),
})
