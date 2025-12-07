import { eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, games, gamePlayers, categories, answers, votes, gameResults, playerStats, InsertPlayerStats } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Game-related queries
 */

export async function createGame(creatorId: number, code: string, categoryIds: number[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(games).values({
    code,
    creatorId,
    categoryIds: JSON.stringify(categoryIds),
  });

  return result;
}

export async function getGameByCode(code: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(games).where(eq(games.code, code)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getGameById(gameId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(games).where(eq(games.id, gameId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateGameStatus(gameId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(games).set({ status: status as any }).where(eq(games.id, gameId));
}

export async function updateGameLetter(gameId: number, letter: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(games).set({ currentLetter: letter }).where(eq(games.id, gameId));
}

export async function updateGameTimer(gameId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(games).set({ timerStartedAt: new Date() }).where(eq(games.id, gameId));
}

/**
 * GamePlayers queries
 */

export async function addPlayerToGame(gameId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(gamePlayers).values({ gameId, userId });
  return result;
}

export async function getGamePlayers(gameId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(gamePlayers).where(eq(gamePlayers.gameId, gameId));
}

export async function updatePlayerScore(gameId: number, userId: number, score: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(gamePlayers).set({ score }).where(
    sql`${gamePlayers.gameId} = ${gameId} AND ${gamePlayers.userId} = ${userId}`
  );
}

/**
 * Categories queries
 */

export async function getDefaultCategories() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(categories).where(eq(categories.isDefault, 1));
}

export async function getCategoryById(categoryId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(categories).where(eq(categories.id, categoryId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Answers queries
 */

export async function saveAnswer(gameId: number, userId: number, categoryId: number, answer: string, isValid: boolean) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(answers).values({
    gameId,
    userId,
    categoryId,
    answer,
    isValid: isValid ? 1 : 0,
  });

  return result;
}

export async function getGameAnswers(gameId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(answers).where(eq(answers.gameId, gameId));
}

/**
 * Votes queries
 */

export async function saveVote(gameId: number, categoryId: number, voterId: number, answerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(votes).values({ gameId, categoryId, voterId, answerId });
  return result;
}

export async function getGameVotes(gameId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(votes).where(eq(votes.gameId, gameId));
}

/**
 * GameResults queries
 */

export async function saveGameResult(gameId: number, userId: number, finalScore: number, rank: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(gameResults).values({ gameId, userId, finalScore, rank });
  return result;
}

export async function getGameResults(gameId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(gameResults).where(eq(gameResults.gameId, gameId));
}

/**
 * PlayerStats queries
 */

export async function getPlayerStats(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(playerStats).where(eq(playerStats.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updatePlayerStats(userId: number, stats: Partial<InsertPlayerStats>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await getPlayerStats(userId);
  if (existing) {
    await db.update(playerStats).set(stats).where(eq(playerStats.userId, userId));
  } else {
    await db.insert(playerStats).values({ userId, ...stats });
  }
}

export async function getLeaderboard(limit: number = 100) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select()
    .from(playerStats)
    .orderBy(sql`${playerStats.totalScore} DESC`)
    .limit(limit);
}

/**
 * Initialize default categories if they don't exist
 */
export async function initializeDefaultCategories() {
  const db = await getDb();
  if (!db) return;

  try {
    const existing = await getDefaultCategories();
    if (existing.length === 0) {
      const defaultCategories = [
        { name: "Prénom", description: "Un prénom commençant par la lettre", isDefault: 1 },
        { name: "Ville", description: "Une ville commençant par la lettre", isDefault: 1 },
        { name: "Animal", description: "Un animal commençant par la lettre", isDefault: 1 },
        { name: "Objet", description: "Un objet commençant par la lettre", isDefault: 1 },
        { name: "Couleur", description: "Une couleur commençant par la lettre", isDefault: 1 },
        { name: "Métier", description: "Un métier commençant par la lettre", isDefault: 1 },
      ];

      for (const cat of defaultCategories) {
        await db.insert(categories).values(cat);
      }
    }
  } catch (error) {
    console.error("Failed to initialize default categories:", error);
  }
}
