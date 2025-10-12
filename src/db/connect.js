import { PrismaClient } from '../generated/prisma'

const prisma = new PrismaClient();
if (!prisma) {
    throw new Error("Prisma client not initialized");
}

export default prisma;