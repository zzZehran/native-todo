import { v } from 'convex/values';
import { mutation } from './_generated/server';

export const addCard = mutation({
  args: { title: v.string(), color: v.string() },
  handler: async (ctx, args) => {
    const newCard = await ctx.db.insert('cards', { title: args.title, color: args.color });
    return newCard; 
  },
});
