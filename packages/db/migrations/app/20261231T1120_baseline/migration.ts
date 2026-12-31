#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/96a9e69a71ead2df732bc40ed52aecb030b9a97db48c7255a20da17c0e166805/contract';
import endContract from '../../snapshots/96a9e69a71ead2df732bc40ed52aecb030b9a97db48c7255a20da17c0e166805/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Challange',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('maxPoints', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('notionDocId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Contest',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('startTime', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ContestToChallengeMapping',
        columns: [
          col('ChallangeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ContestId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('index', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Leaderboard',
        columns: [
          col('ContestId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rank', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Submission',
        columns: [
          col('ContestToChallengeMappingId', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('createAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('points', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('User_role_check_50757016', sql`"role" IN ('User', 'Admin')`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'ContestToChallengeMapping',
        constraint: 'ContestToChallengeMapping_ContestId_ChallangeId_key',
        columns: ['ContestId', 'ChallangeId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Leaderboard',
        constraint: 'Leaderboard_ContestId_rank_key',
        columns: ['ContestId', 'rank'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Leaderboard',
        constraint: 'Leaderboard_ContestId_userId_key',
        columns: ['ContestId', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ContestToChallengeMapping',
        index: 'ContestToChallengeMapping_ChallangeId_idx_9e86281d',
        columns: ['ChallangeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ContestToChallengeMapping',
        index: 'ContestToChallengeMapping_ContestId_idx_753e1295',
        columns: ['ContestId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Leaderboard',
        index: 'Leaderboard_ContestId_idx_753e1295',
        columns: ['ContestId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Leaderboard',
        index: 'Leaderboard_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Submission',
        index: 'Submission_ContestToChallengeMappingId_idx_9fd7ddaa',
        columns: ['ContestToChallengeMappingId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Submission',
        index: 'Submission_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ContestToChallengeMapping',
        foreignKey: {
          name: 'ContestToChallengeMapping_ChallangeId_fkey',
          columns: ['ChallangeId'],
          references: { schema: 'public', table: 'Challange', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ContestToChallengeMapping',
        foreignKey: {
          name: 'ContestToChallengeMapping_ContestId_fkey',
          columns: ['ContestId'],
          references: { schema: 'public', table: 'Contest', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Leaderboard',
        foreignKey: {
          name: 'Leaderboard_ContestId_fkey',
          columns: ['ContestId'],
          references: { schema: 'public', table: 'Contest', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Leaderboard',
        foreignKey: {
          name: 'Leaderboard_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Submission',
        foreignKey: {
          name: 'Submission_ContestToChallengeMappingId_fkey',
          columns: ['ContestToChallengeMappingId'],
          references: { schema: 'public', table: 'ContestToChallengeMapping', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Submission',
        foreignKey: {
          name: 'Submission_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
