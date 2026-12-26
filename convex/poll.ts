import { ConvexError, v } from "convex/values"
import { internalMutation, mutation, query } from "./_generated/server"
import { dayNumber, questionFor } from "./questions"

export const results = query({
  args: { day: v.number(), voter: v.string() },
  handler: async (ctx, args) => {
    const votes = await ctx.db
      .query("pollVotes")
      .withIndex("by_day_voter", (q) => q.eq("day", args.day))
      .collect()
    const counts = questionFor(args.day).options.map((_, i) => votes.filter((x) => x.choice === i).length)
    return { counts, mine: votes.find((x) => x.voter === args.voter)?.choice ?? null }
  },
})

export const vote = mutation({
  args: { day: v.number(), voter: v.string(), choice: v.number() },
  handler: async (ctx, args) => {
    const day = dayNumber(Date.now())
    // Ekranda dünün sorusu kalmış olabilir; oy başka soruya yazılmaz.
    if (args.day !== day) throw new ConvexError("day_changed")
    if (!questionFor(day).options[args.choice]) throw new ConvexError("bad_choice")
    const voter = args.voter.slice(0, 64)
    const existing = await ctx.db
      .query("pollVotes")
      .withIndex("by_day_voter", (q) => q.eq("day", day).eq("voter", voter))
      .first()
    if (existing) await ctx.db.patch(existing._id, { choice: args.choice })
    else await ctx.db.insert("pollVotes", { day, voter, choice: args.choice })
  },
})

export const prune = internalMutation({
  args: {},
  handler: async (ctx) => {
    const old = await ctx.db
      .query("pollVotes")
      .withIndex("by_day_voter", (q) => q.lt("day", dayNumber(Date.now()) - 1))
      .collect()
    await Promise.all(old.map((x) => ctx.db.delete(x._id)))
  },
})
