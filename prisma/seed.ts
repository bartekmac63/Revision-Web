import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "./seed-lib";

const prisma = new PrismaClient();

async function main() {
  try {
    const { boards, topics, questionsCreated } = await seedDatabase(prisma);
    console.log(`Seeded ${boards} boards and ${topics} topics. Added ${questionsCreated} questions.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
