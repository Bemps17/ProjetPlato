import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  game: router({
    getCategories: publicProcedure.query(async () => {
      const categories = await db.getDefaultCategories();
      return categories;
    }),

    createGame: protectedProcedure
      .input(z.object({ categoryIds: z.array(z.number()) }))
      .mutation(async ({ ctx, input }) => {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        
        await db.createGame(ctx.user.id, code, input.categoryIds);
        const game = await db.getGameByCode(code);
        
        if (!game) {
          throw new Error("Failed to create game");
        }

        // Add creator as first player
        await db.addPlayerToGame(game.id, ctx.user.id);

        return { code: game.code, gameId: game.id };
      }),

    getGame: publicProcedure
      .input(z.string())
      .query(async ({ input: code }) => {
        const game = await db.getGameByCode(code);
        if (!game) {
          throw new Error("Game not found");
        }
        return game;
      }),

    joinGame: protectedProcedure
      .input(z.string())
      .mutation(async ({ ctx, input: code }) => {
        const game = await db.getGameByCode(code);
        if (!game) {
          throw new Error("Game not found");
        }

        // Check if already in game
        const players = await db.getGamePlayers(game.id);
        const alreadyJoined = players.some(p => p.userId === ctx.user.id);
        
        if (!alreadyJoined) {
          await db.addPlayerToGame(game.id, ctx.user.id);
        }

        return { gameId: game.id, code: game.code };
      }),

    getGamePlayers: publicProcedure
      .input(z.number())
      .query(async ({ input: gameId }) => {
        const players = await db.getGamePlayers(gameId);
        return players;
      }),

    updateGameStatus: protectedProcedure
      .input(z.object({ gameId: z.number(), status: z.string() }))
      .mutation(async ({ input }) => {
        await db.updateGameStatus(input.gameId, input.status);
        return { success: true };
      }),

    submitAnswers: protectedProcedure
      .input(z.object({
        gameId: z.number(),
        answers: z.record(z.string(), z.string())
      }))
      .mutation(async ({ ctx, input }) => {
        const { gameId, answers } = input;
        
        const game = await db.getGameById(gameId);
        if (!game) throw new Error("Game not found");

        for (const [categoryId, answer] of Object.entries(answers)) {
          const isValid = (answer as string).toUpperCase().startsWith(game.currentLetter || "");
          await db.saveAnswer(gameId, ctx.user.id, parseInt(categoryId), answer as string, isValid);
        }

        return { success: true };
      }),

    getGameAnswers: publicProcedure
      .input(z.number())
      .query(async ({ input: gameId }) => {
        const answers = await db.getGameAnswers(gameId);
        return answers;
      }),

    submitVote: protectedProcedure
      .input(z.object({
        gameId: z.number(),
        categoryId: z.number(),
        answerId: z.number()
      }))
      .mutation(async ({ ctx, input }) => {
        await db.saveVote(input.gameId, input.categoryId, ctx.user.id, input.answerId);
        return { success: true };
      }),

    getLeaderboard: publicProcedure.query(async () => {
      const stats = await db.getLeaderboard(100);
      return stats;
    }),
  }),
});

export type AppRouter = typeof appRouter;
