import { PrismaClient } from '../generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg' 

const prismaClientSingleton = () => {
  // On utilise l'objet pool de l'import par défaut
  const pool = new pg.Pool({ 
    connectionString: process.env.DATABASE_URL 
  })
  
  const adapter = new PrismaPg(pool as any)
  
  return new PrismaClient({ adapter })
}

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

export const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma
