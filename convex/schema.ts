import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    tasks: v.string(),
    isCompleted : v.boolean(),
    card_id : v.id("cards")
    
  }).index("by_cards", ["card_id"]),
  cards: defineTable({
    title: v.string(),
    color: v.string(),
  }),
});