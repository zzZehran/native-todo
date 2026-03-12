import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
  args: {card_id : v.id("cards")},
  handler: async (ctx,args) => {
    return await ctx.db.query("tasks").withIndex("by_cards", (q) => q.eq("card_id", args.card_id));
  },
});

export const post = mutation({
    args: {task: v.string(), card_id : v.id("cards")},
    handler: async(ctx, args) =>{
        const newTodo = await ctx.db.insert("tasks", {tasks: args.task, isCompleted: false, card_id : args.card_id}, )
        return newTodo;
    }
})