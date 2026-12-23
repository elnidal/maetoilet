import { ConvexError, v } from "convex/values"
import { mutation, query } from "./_generated/server"

export const list = query({
  args: {},
  handler: async (ctx) => {
    const entries = await ctx.db.query("waitingQueue").collect()
    return entries.sort((a, b) => a.joinedAt - b.joinedAt)
  },
})

export const join = mutation({
  args: { userName: v.string(), subscriptionId: v.optional(v.id("pushSubscriptions")) },
  handler: async (ctx, args) => {
    const status = await ctx.db.query("toiletStatus").first()
    if (!status?.isOccupied) throw new ConvexError("already_free")
    const userName = args.userName.trim().slice(0, 60) || "Biri"
    if (args.subscriptionId) {
      const entries = await ctx.db.query("waitingQueue").collect()
      if (entries.some((e) => e.subscriptionId === args.subscriptionId)) return
    }
    await ctx.db.insert("waitingQueue", {
      userName,
      subscriptionId: args.subscriptionId,
      joinedAt: Date.now(),
    })
  },
})

export const leave = mutation({
  args: { id: v.id("waitingQueue") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
  },
})
