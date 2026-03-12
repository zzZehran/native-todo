import { v } from 'convex/values';
import { mutation } from './_generated/server';

export const checkTodo = mutation({
  args: { isCompleted: v.boolean(), _id: v.id('tasks') },
  handler: async (ctx, args) => {
    const checkTodo = await ctx.db.patch('tasks', args._id, { isCompleted: args.isCompleted });
    return checkTodo;
  },
});
