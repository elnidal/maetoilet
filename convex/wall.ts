import { ConvexError, v } from "convex/values"
import { internalMutation, mutation, query } from "./_generated/server"

const MAX_LENGTH = 140
const KEEP_DAYS = 14
const MAX_NOTES = 100
/** Uygulamada giriş yok; duvarın doldurulmasını yavaşlatır. */
const MAX_PER_MINUTE = 5

export const list = query({
  args: {},
  handler: async (ctx) => await ctx.db.query("wallNotes").order("desc").take(MAX_NOTES),
})

export const add = mutation({
  args: { text: v.string(), name: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const text = args.text.replace(/\s+/g, " ").trim()
    if (!text || text.length > MAX_LENGTH) throw new ConvexError("bad_length")

    const notes = await ctx.db.query("wallNotes").order("desc").collect()
    const minuteAgo = Date.now() - 60000
    if (notes.filter((n) => n._creationTime > minuteAgo).length >= MAX_PER_MINUTE) throw new ConvexError("too_fast")
    await Promise.all(notes.slice(MAX_NOTES - 1).map((n) => ctx.db.delete(n._id)))

    await ctx.db.insert("wallNotes", { text, name: args.name?.trim().slice(0, 30) || undefined, likes: 0 })
  },
})

export const like = mutation({
  args: { id: v.id("wallNotes") },
  handler: async (ctx, args) => {
    const note = await ctx.db.get(args.id)
    if (note) await ctx.db.patch(args.id, { likes: note.likes + 1 })
  },
})

export const remove = mutation({
  args: { id: v.id("wallNotes") },
  handler: async (ctx, args) => {
    if (await ctx.db.get(args.id)) await ctx.db.delete(args.id)
  },
})

export const prune = internalMutation({
  args: {},
  handler: async (ctx) => {
    const limit = Date.now() - KEEP_DAYS * 24 * 60 * 60000
    const notes = await ctx.db.query("wallNotes").collect()
    await Promise.all(notes.filter((n) => n._creationTime < limit).map((n) => ctx.db.delete(n._id)))
  },
})
