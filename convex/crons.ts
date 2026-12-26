import { cronJobs } from "convex/server"
import { internal } from "./_generated/api"

const crons = cronJobs()

crons.interval("check toilet timers", { minutes: 1 }, internal.toilet.checkTimers, {})

crons.interval("prune wall notes", { hours: 24 }, internal.wall.prune, {})

crons.interval("prune poll votes", { hours: 24 }, internal.poll.prune, {})

crons.interval("prune game scores", { hours: 24 }, internal.scores.prune, {})

export default crons
