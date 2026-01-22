import { z } from "zod";
import { and, eq } from "drizzle-orm";
import {
  createTRPCRouter,
  protectedProcedure,
} from "~/server/api/trpc";
import { posts } from "~/server/db/schema";

/**
 * Schemas
 */
const idSchema = z.object({
  id: z.number(),
});

const postSchema = z.object({
  name: z.string().min(1),
});

const postUpdateSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
});

/**
 * Router
 */
export const postRouter = createTRPCRouter({
  // get all posts from logged user
  getAll: protectedProcedure.query(({ ctx }) => {
    return ctx.db.query.posts.findMany({
      where: (posts, { eq }) => eq(posts.userId, ctx.user.id),
      orderBy: (posts, { desc }) => desc(posts.createdAt),
    });
  }),

  // get post by id
  getOne: protectedProcedure
    .input(idSchema)
    .query(({ input, ctx }) => {
      return ctx.db.query.posts.findFirst({
        where: (posts, { and, eq }) =>
          and(
            eq(posts.id, input.id),
            eq(posts.userId, ctx.user.id),
          ),
      });
    }),

  // create post
  create: protectedProcedure
    .input(postSchema)
    .mutation(({ input, ctx }) => {
      return ctx.db.insert(posts).values({
        name: input.name,
        userId: ctx.user.id,
      });
    }),

  // update post
  update: protectedProcedure
    .input(postUpdateSchema)
    .mutation(({ input, ctx }) => {
      return ctx.db
        .update(posts)
        .set({ name: input.name })
        .where(
          and(
            eq(posts.id, input.id),
            eq(posts.userId, ctx.user.id),
          ),
        );
    }),

  // delete post
  delete: protectedProcedure
    .input(idSchema)
    .mutation(({ input, ctx }) => {
      return ctx.db
        .delete(posts)
        .where(
          and(
            eq(posts.id, input.id),
            eq(posts.userId, ctx.user.id),
          ),
        );
    }),
});
