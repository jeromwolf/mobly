import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pool: pg.Pool | undefined;
};

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL!;

  // Serverless 환경에 최적화된 연결 풀 설정
  const pool = new pg.Pool({
    connectionString,
    max: 3, // 최대 연결 수 제한
    idleTimeoutMillis: 10000, // 10초 후 유휴 연결 해제
    connectionTimeoutMillis: 5000, // 5초 연결 타임아웃
  });

  const adapter = new PrismaPg(pool);

  globalForPrisma.pool = pool;

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// 모든 환경에서 싱글톤 패턴 적용
globalForPrisma.prisma = prisma;

export default prisma;
