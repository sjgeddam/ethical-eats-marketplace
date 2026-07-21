import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const farm = await prisma.farm.create({
    data: {
      name: "Sunny Acres Farm",
      description: "Pasture-raised, regenerative grazing practices, no antibiotics or hormones.",
      certifications: ["grass-fed", "regenerative", "certified humane"],
      latitude: 30.4207,
      longitude: -97.6188,
      address: "Pflugerville, TX",
      products: {
        create: [
          {
            name: "Grass-Fed Ribeye Steak",
            description: "1 lb, dry-aged 21 days",
            price: 24.99,
            allowsPickup: true,
            allowsShipping: true,
          },
        ],
      },
    },
  });

  console.log("Seeded farm:", farm);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });