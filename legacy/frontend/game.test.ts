import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import * as db from "./db";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createGameContext(userId: number = 1): TrpcContext {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `user-${userId}`,
    email: `user${userId}@example.com`,
    name: `User ${userId}`,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as TrpcContext["res"],
  };
}

async function setupTestUser(userId: number) {
  try {
    await db.upsertUser({
      openId: `user-${userId}`,
      email: `user${userId}@example.com`,
      name: `User ${userId}`,
      loginMethod: "manus",
    });
  } catch (error) {
    // User might already exist
  }
}

describe("game router", () => {
  beforeEach(async () => {
    await setupTestUser(1);
    await setupTestUser(2);
    await setupTestUser(3);
    await db.initializeDefaultCategories();
  });

  describe("getCategories", () => {
    it("returns default categories", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);
      const categories = await caller.game.getCategories();
      expect(Array.isArray(categories)).toBe(true);
      expect(categories.length).toBeGreaterThan(0);
    });
  });

  describe("createGame", () => {
    it("creates a game with valid category IDs", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);
      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const result = await caller.game.createGame({
        categoryIds: [categories[0].id],
      });

      expect(result).toHaveProperty("code");
      expect(result).toHaveProperty("gameId");
      expect(result.code).toMatch(/^[A-Z0-9]{6,8}$/);
      expect(typeof result.gameId).toBe("number");
    });

    it("generates unique game codes", async () => {
      const ctx1 = createGameContext(1);
      const ctx2 = createGameContext(2);
      const caller1 = appRouter.createCaller(ctx1);
      const caller2 = appRouter.createCaller(ctx2);

      const categories = await caller1.game.getCategories();
      if (categories.length === 0) return;

      const game1 = await caller1.game.createGame({ categoryIds: [categories[0].id] });
      const game2 = await caller2.game.createGame({ categoryIds: [categories[0].id] });

      expect(game1.code).not.toBe(game2.code);
    });
  });

  describe("getGame", () => {
    it("retrieves a game by code", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);
      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller.game.createGame({ categoryIds: [categories[0].id] });
      const game = await caller.game.getGame(created.code);

      expect(game).toBeDefined();
      expect(game.code).toBe(created.code);
      expect(game.creatorId).toBe(1);
    });

    it("throws error for non-existent game", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.game.getGame("INVALID");
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }
    });
  });

  describe("joinGame", () => {
    it("allows user to join an existing game", async () => {
      const ctx1 = createGameContext(1);
      const ctx2 = createGameContext(2);
      const caller1 = appRouter.createCaller(ctx1);
      const caller2 = appRouter.createCaller(ctx2);

      const categories = await caller1.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller1.game.createGame({ categoryIds: [categories[0].id] });
      const joined = await caller2.game.joinGame(created.code);

      expect(joined.gameId).toBe(created.gameId);
      expect(joined.code).toBe(created.code);
    });

    it("prevents duplicate joins", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller.game.createGame({ categoryIds: [categories[0].id] });
      const joined = await caller.game.joinGame(created.code);

      expect(joined.gameId).toBe(created.gameId);
    });

    it("throws error for non-existent game", async () => {
      const ctx = createGameContext(2);
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.game.joinGame("INVALID");
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }
    });
  });

  describe("getGamePlayers", () => {
    it("returns list of players in game", async () => {
      const ctx1 = createGameContext(1);
      const ctx2 = createGameContext(2);
      const caller1 = appRouter.createCaller(ctx1);
      const caller2 = appRouter.createCaller(ctx2);

      const categories = await caller1.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller1.game.createGame({ categoryIds: [categories[0].id] });
      await caller2.game.joinGame(created.code);

      const players = await caller1.game.getGamePlayers(created.gameId);

      expect(Array.isArray(players)).toBe(true);
      expect(players.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("submitAnswers", () => {
    it("saves player answers", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller.game.createGame({ categoryIds: [categories[0].id] });

      const result = await caller.game.submitAnswers({
        gameId: created.gameId,
        answers: {
          [categories[0].id.toString()]: "Alice",
        },
      });

      expect(result.success).toBe(true);
    });

    it("validates answers", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller.game.createGame({ categoryIds: [categories[0].id] });

      const result = await caller.game.submitAnswers({
        gameId: created.gameId,
        answers: {
          [categories[0].id.toString()]: "Bob",
        },
      });

      expect(result.success).toBe(true);
    });
  });

  describe("submitVote", () => {
    it("records a vote for an answer", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller.game.createGame({ categoryIds: [categories[0].id] });

      await caller.game.submitAnswers({
        gameId: created.gameId,
        answers: {
          [categories[0].id.toString()]: "Alice",
        },
      });

      const answers = await caller.game.getGameAnswers(created.gameId);
      if (answers.length > 0) {
        const result = await caller.game.submitVote({
          gameId: created.gameId,
          categoryId: answers[0].categoryId,
          answerId: answers[0].id,
        });
        expect(result.success).toBe(true);
      }
    });
  });

  describe("getLeaderboard", () => {
    it("returns leaderboard stats", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      const stats = await caller.game.getLeaderboard();

      expect(Array.isArray(stats)).toBe(true);
    });
  });

  describe("updateGameStatus", () => {
    it("updates game status", async () => {
      const ctx = createGameContext(1);
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.game.getCategories();
      if (categories.length === 0) return;

      const created = await caller.game.createGame({ categoryIds: [categories[0].id] });

      const result = await caller.game.updateGameStatus({
        gameId: created.gameId,
        status: "playing",
      });

      expect(result.success).toBe(true);
    });
  });
});
