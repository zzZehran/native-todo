// import { v } from "convex/values";
// import { mutation } from "./_generated/server";

// export const addTodo = mutation({
//     args: {task: v.string()},
//     handler: async(ctx, args) =>{
//         const newTodo = await ctx.db.insert("tasks", {tasks: args.task, isCompleted: false})
//         return newTodo;
//     }
// })