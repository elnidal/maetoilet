import { ConvexError, v } from "convex/values"
import { internalMutation, mutation, query, type QueryCtx } from "./_generated/server"
import type { Doc } from "./_generated/dataModel"
import { dayNumber } from "./questions"
import oyun from "../public/oyun/oyun.js"
import SOZLUK from "../public/oyun/sozluk.js"

/** "Hem de" oyununun tablosu. Yalnız takma ad tutulur; Taharet'teki isimle bağı yoktur. */
const KEEP_DAYS = 14
const MAX_PER_DAY = 200
const MAX_OBJECTIONS = 2
const HOUR = 60 * 60000

/** Haftanın pazartesisi (0. gün perşembeydi). */
const mondayOf = (day: number) => day - ((((day + 3) % 7) + 7) % 7)

type Entry = { kelime: string; ad: string; puan: number; kodlar: Set<string> }
type Rule = { yazi: string }
type Chain = Rule[] & { zor?: Rule }
type Verdict = { sonuc: string; kayit?: Entry }
const game = oyun as unknown as {
  sozlukYap: (raw: string) => Map<string, Entry>
  zincirUret: (dict: Map<string, Entry>, seed: string, day: number) => Chain
  zorYol: (chain: Chain) => Chain
  halkaPuani: (link: number, entry: Entry, objected: boolean, hard: boolean) => number
  YOL: number
  hakem: (dict: Map<string, Entry>, word: string, rules: Rule[], used: Set<string>) => Verdict
  sade: (s: string) => string
}
let dict: Map<string, Entry> | undefined

/** Puan telefondan alınmaz; kelimeler burada yeniden değerlendirilir. */
function judge(day: number, words: { kelime: string; itiraz: boolean }[], ending: "koptu" | "baglandi" | "tukendi", hard: boolean) {
  dict ??= game.sozlukYap(SOZLUK as unknown as string)
  const date = new Date(day * 24 * HOUR)
  let chain = game.zincirUret(dict, `${date.getUTCFullYear()}-${date.getUTCMonth() + 1}-${date.getUTCDate()}`, day)
  if (hard) {
    if (!chain.zor || words.length < game.YOL) throw new ConvexError("bad_game")
    chain = game.zorYol(chain)
  }
  const done = words.length === chain.length
  if (words.length > chain.length || done !== (ending === "tukendi") || (ending === "baglandi" && !words.length)) {
    throw new ConvexError("bad_game")
  }
  const used = new Set<string>()
  const judged = words.map(({ kelime, itiraz }, i) => {
    if (kelime.length > 30) throw new ConvexError("bad_game")
    const { sonuc, kayit } = game.hakem(dict!, kelime, chain.slice(0, i + 1), used)
    const ok = itiraz ? sonuc === "anlam" || sonuc === "bilinmiyor" : sonuc === "dogru"
    if (!ok || !kayit) throw new ConvexError("bad_game")
    used.add(game.sade(kayit.kelime))
    return { kelime: kayit.kelime, puan: game.halkaPuani(i, kayit, itiraz, hard), itiraz }
  })
  const objections = judged.filter((w) => w.itiraz).length
  if (objections > MAX_OBJECTIONS) throw new ConvexError("bad_game")
  const total = judged.reduce((sum, w) => sum + w.puan, 0)
  return { words: judged, objections, points: ending === "koptu" ? Math.floor(total / 2) : total }
}

const between = (ctx: QueryCtx, from: number, to: number) =>
  ctx.db
    .query("gameScores")
    .withIndex("by_day_player", (q) => q.gte("day", from).lte("day", to))
    .collect()

const nickKey = (nick: string) => game.sade(nick).replace(/\s/g, "")

async function checkNick(ctx: QueryCtx, raw: string, player: string) {
  const nick = raw.replace(/[\p{C}\s]+/gu, " ").trim()
  if (nick.length > 16 || nickKey(nick).length < 2) throw new ConvexError("bad_nick")
  const today = dayNumber(Date.now())
  const recent = await between(ctx, today - KEEP_DAYS, today + 1)
  if (recent.some((r) => r.player !== player && nickKey(r.nick) === nickKey(nick))) throw new ConvexError("nick_taken")
  return nick
}

const ofPlayer = (ctx: QueryCtx, player: string) =>
  ctx.db
    .query("gameScores")
    .withIndex("by_player", (q) => q.eq("player", player))
    .collect()

type Line = { player: string; nick: string; points: number; objections: number }
/** Çok puan, eşitse az itiraz öne geçer; ikisi de eşitse sıra paylaşılır. Cihaz kimliği dışarı verilmez. */
function rank<T extends Line>(lines: T[], me: string) {
  const sorted = [...lines].sort((a, b) => b.points - a.points || a.objections - b.objections)
  return sorted.map((line) => ({
    line,
    place: 1 + sorted.findIndex((x) => x.points === line.points && x.objections === line.objections),
    mine: line.player === me,
  }))
}

export const today = query({
  args: { day: v.number(), player: v.string() },
  handler: async (ctx, args) => {
    const rows: Doc<"gameScores">[] = await between(ctx, args.day, args.day)
    // Kelimeler, o günün zincirini bitirmemiş kişiye gösterilmez.
    const played = rows.some((r) => r.player === args.player)
    const key = (w: string) => game.sade(w)
    const count = new Map<string, number>()
    for (const w of rows.flatMap((r) => r.words)) count.set(key(w.kelime), (count.get(key(w.kelime)) ?? 0) + 1)
    // Rozet kişi başına bir tane: yalnız onda çıkan, en ileri halkadaki kelime. İtirazlı kelime
    // uydurulabildiği için sayılmaz; iki kişiyle de karşılaştırma anlamlı olmaz.
    const marksOf = (words: Doc<"gameScores">["words"]) => {
      const best = rows.length < 3 ? -1 : words.findLastIndex((w) => !w.itiraz && count.get(key(w.kelime)) === 1)
      return words.map((w, i) => (w.itiraz ? "itiraz" : i === best ? "yalniz" : null))
    }
    return rank(rows, args.player).map(({ line, place, mine }) => ({
      place,
      mine,
      nick: line.nick,
      points: line.points,
      hard: line.hard ?? false,
      marks: played ? marksOf(line.words) : null,
      links: line.words.length,
      ending: line.ending,
      words: played ? line.words.map((w) => w.kelime) : null,
    }))
  },
})

export const week = query({
  args: { day: v.number(), player: v.string() },
  handler: async (ctx, args) => {
    const monday = mondayOf(args.day)
    const totals = new Map<string, Line & { days: number }>()
    for (const r of await between(ctx, monday, monday + 4)) {
      const t = totals.get(r.player) ?? { player: r.player, nick: r.nick, points: 0, objections: 0, days: 0 }
      totals.set(r.player, { ...t, nick: r.nick, points: t.points + r.points, objections: t.objections + r.objections, days: t.days + 1 })
    }
    return rank([...totals.values()], args.player).map(({ line, place, mine }) => ({
      place,
      mine,
      nick: line.nick,
      points: line.points,
      days: line.days,
    }))
  },
})

export const submit = mutation({
  args: {
    day: v.number(),
    player: v.string(),
    nick: v.string(),
    ending: v.union(v.literal("koptu"), v.literal("baglandi"), v.literal("tukendi")),
    words: v.array(v.object({ kelime: v.string(), itiraz: v.boolean() })),
    hard: v.optional(v.boolean()),
  },
  handler: async (ctx, { day, player, nick, ending, words, hard = false }) => {
    // Gece yarısından hemen önce bitirilen zincir bir saat daha kabul edilir.
    if (day !== dayNumber(Date.now()) && day !== dayNumber(Date.now() - HOUR)) throw new ConvexError("day_changed")
    if (player.length < 16 || player.length > 64) throw new ConvexError("bad_game")
    const rows = await between(ctx, day, day)
    // Günde tek hak: ilk gönderilen sonuç kalır.
    if (rows.some((r) => r.player === player)) return
    if (rows.length >= MAX_PER_DAY) throw new ConvexError("full")
    const result = judge(day, words, ending, hard)
    await ctx.db.insert("gameScores", { day, player, nick: await checkNick(ctx, nick, player), ending, hard, ...result })
  },
})

export const rename = mutation({
  args: { player: v.string(), nick: v.string() },
  handler: async (ctx, args) => {
    const nick = await checkNick(ctx, args.nick, args.player)
    await Promise.all((await ofPlayer(ctx, args.player)).map((r) => ctx.db.patch(r._id, { nick })))
    return nick
  },
})

/** Tablodan çıkan kişinin bütün kayıtları silinir. */
export const leave = mutation({
  args: { player: v.string() },
  handler: async (ctx, args) => {
    await Promise.all((await ofPlayer(ctx, args.player)).map((r) => ctx.db.delete(r._id)))
  },
})

export const prune = internalMutation({
  args: {},
  handler: async (ctx) => {
    const old = await between(ctx, 0, dayNumber(Date.now()) - KEEP_DAYS - 1)
    await Promise.all(old.map((r) => ctx.db.delete(r._id)))
  },
})
