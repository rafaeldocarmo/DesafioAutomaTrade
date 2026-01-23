import { z } from "zod";
import { desc, eq, count } from "drizzle-orm";
import {
  createTRPCRouter,
  protectedProcedure,
} from "~/server/api/trpc";
import { posts, user } from "~/server/db/schema";

const userIdSchema = z.object({
  id: z.string(),
});

export const userRouter = createTRPCRouter({
  getAll: protectedProcedure.query(({ ctx }) => {
    return ctx.db.query.user.findMany({
      orderBy: desc(user.createdAt),
    });
  }),

  me: protectedProcedure.query(async ({ ctx }) => {
    const [result] = await ctx.db
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        postCount: count(posts.id),
      })
      .from(user)
      .leftJoin(posts, eq(posts.userId, user.id))
      .where(eq(user.id, ctx.user.id))
      .groupBy(user.id);

    return result;
  }),
});
