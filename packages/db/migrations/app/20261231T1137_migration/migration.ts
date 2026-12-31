#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/96a9e69a71ead2df732bc40ed52aecb030b9a97db48c7255a20da17c0e166805/contract';
import startContract from '../../snapshots/96a9e69a71ead2df732bc40ed52aecb030b9a97db48c7255a20da17c0e166805/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bf16f6eb3bc321b563f00f492f2dbc2ef58f9c611cdcb483539229f6fc2c0055/contract';
import endContract from '../../snapshots/bf16f6eb3bc321b563f00f492f2dbc2ef58f9c611cdcb483539229f6fc2c0055/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Submission',
        constraint: 'Submission_ContestToChallengeMappingId_fkey',
        kind: 'foreignKey',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'Submission',
        index: 'Submission_ContestToChallengeMappingId_idx_9fd7ddaa',
      }),
      this.dropColumn({
        schema: 'public',
        table: 'Submission',
        column: 'ContestToChallengeMappingId',
      }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'password' }),
      this.createTable({
        schema: 'public',
        table: 'ContestSubmission',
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
          col('submission', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Contest',
        column: 'endTime',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Submission',
        column: 'ChallangeId',
        type: 'text',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Submission',
        column: 'submission',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'ContestSubmission',
        index: 'ContestSubmission_ContestToChallengeMappingId_idx_9fd7ddaa',
        columns: ['ContestToChallengeMappingId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ContestSubmission',
        index: 'ContestSubmission_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Submission',
        index: 'Submission_ChallangeId_idx_9e86281d',
        columns: ['ChallangeId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ContestSubmission',
        foreignKey: {
          name: 'ContestSubmission_ContestToChallengeMappingId_fkey',
          columns: ['ContestToChallengeMappingId'],
          references: { schema: 'public', table: 'ContestToChallengeMapping', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ContestSubmission',
        foreignKey: {
          name: 'ContestSubmission_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Submission',
        foreignKey: {
          name: 'Submission_ChallangeId_fkey',
          columns: ['ChallangeId'],
          references: { schema: 'public', table: 'Challange', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
