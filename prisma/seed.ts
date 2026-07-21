import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// -----------------------------------------------------------------------------
// REAL PRODUCERS
// Directory data only: name, location, and a factual description of what they
// raise. Coordinates verified via Google Places. No product or pricing data —
// this project is not affiliated with any producer listed here.
// -----------------------------------------------------------------------------

const realProducers = [
  {
    name: "Richardson Farms",
    description:
      "Family farm raising pastured pork, grass-fed beef, pastured poultry, and free-range eggs. Sells at Austin-area farmers markets and on-farm.",
    certifications: ["pasture-raised", "grass-fed"],
    latitude: 30.7268177,
    longitude: -97.1293819,
    address: "2850 Co Rd 412, Rockdale, TX 76567",
    city: "Rockdale",
    productTypes: ["beef", "pork", "chicken", "eggs", "dairy"],
    websiteUrl: "https://www.richardsonfarms.com",
  },
  {
    name: "Bastrop Cattle Company",
    description:
      "100% grass-fed and grass-finished beef raised on family-owned ranches in Bastrop and Fayette counties. No added hormones or antibiotics.",
    certifications: ["grass-fed", "grass-finished", "no added hormones"],
    latitude: 30.0835128,
    longitude: -97.3668761,
    address: "510 TX-304, Bastrop, TX 78602",
    city: "Bastrop",
    productTypes: ["beef"], 
    websiteUrl: "https://www.bastropcattlecompany.com",
  },
  {
    name: "Watterson Ranch",
    description:
      "Pasture-raised beef, pork, and chicken managed with holistic grazing. Sells quarter and half animals direct, plus Austin-area farmers markets.",
    certifications: ["pasture-raised", "holistic grazing"],
    latitude: 29.9988715,
    longitude: -97.3660153,
    address: "Watterson Rd, Bastrop, TX 78602",
    city: "Bastrop",
    productTypes: ["beef", "pork", "chicken"], 
    websiteUrl: null,
  },
  {
    name: "Blessing Falls Family Farm",
    description:
      "Family farm operating since 2010, raising grass-fed cattle, pastured Red Wattle and Duroc pork, poultry, and eggs. Serves Austin, Round Rock, Georgetown, Hutto, and Taylor.",
    certifications: ["pasture-raised", "grass-fed", "no antibiotics"],
    latitude: 30.463946,
    longitude: -97.237343,
    address: "680 Co Rd 476, Thrall, TX 76578",
    city: "Thrall",
    productTypes: ["beef", "pork", "chicken", "eggs"], 
    websiteUrl: "https://blessingfalls.com",
  },
  {
    name: "Belle Vie Farm and Kitchen",
    description:
      "Grass-fed beef, pastured chicken, duck, pork, and lamb. Regular vendor at Austin-area farmers markets including Wolf Ranch.",
    certifications: ["pasture-raised", "grass-fed"],
    latitude: 30.4454315,
    longitude: -97.1976433,
    address: "4200 Co Rd 481, Thrall, TX 76578",
    city: "Thrall",
    productTypes: ["beef", "pork", "chicken", "duck", "lamb"], 
    websiteUrl: null,
  },
  {
    name: "Taylor Farm",
    description:
      "Non-GMO, humanely raised grass-fed beef, pastured pork, lamb, and goat, plus seasonal produce. Sold via CSA and Austin-area farmers markets.",
    certifications: ["non-GMO", "pasture-raised", "grass-fed"],
    latitude: 30.3743161,
    longitude: -97.1587197,
    address: "1003 Co Rd 308, Lexington, TX 78947",
    city: "Lexington",
    productTypes: ["beef", "pork", "lamb", "goat"], 
    websiteUrl: null,
  },
  {
    name: "Dewberry Hills Farm",
    description:
      "Pastured poultry and grass-fed beef raised on Polyface-style rotational methods, with seasonal ducks and heritage turkeys. Offers home delivery to the Austin area.",
    certifications: ["pasture-raised", "rotational grazing"],
    latitude: 30.354104,
    longitude: -97.0799688,
    address: "5619 FM 1624, Lexington, TX 78947",
    city: "Lexington",
    productTypes: ["chicken", "beef", "turkey", "duck"], 
    websiteUrl: "https://www.dhfarms.com",
  },
  {
    name: "Peach Creek Farm",
    description:
      "Traditional husbandry and on-farm butchering of ducks, geese, rabbits, chickens, pheasants, turkeys, and quail. Sells at the Austin Farmers' Market.",
    certifications: ["pasture-raised", "heritage breeds"],
    latitude: 29.884175,
    longitude: -97.330783,
    address: "375 Peach Creek Rd, Rosanky, TX 78953",
    city: "Rosanky",
    productTypes: ["chicken", "duck", "turkey", "rabbit", "quail"], 
    websiteUrl: "https://www.peachcreekfarm.us",
  },
  {
    name: "Coyote Creek Organic Farm & Feed Mill",
    description:
      "Certified organic farm and feed mill east of Austin, with a farm store selling organic eggs, chicken, sausage, and beef. Online ordering with on-site pickup.",
    certifications: ["certified organic", "pasture-raised"],
    latitude: 30.3621349,
    longitude: -97.4280338,
    address: "13817 Klaus Ln, Elgin, TX 78621",
    city: "Elgin",
    productTypes: ["chicken", "beef", "eggs"], 
    websiteUrl: null,
  },
  {
    name: "Countryside Farm",
    description:
      "Small farm and butcher operation raising whole hogs, with scratch-made sausage and confit. On-farm sales seven days a week.",
    certifications: ["pasture-raised"],
    latitude: 30.109474,
    longitude: -97.468733,
    address: "376 Jones Rd, Cedar Creek, TX 78612",
    city: "Cedar Creek",
    productTypes: ["pork"], 
    websiteUrl: null,
  },
  {
    name: "Munkebo Farm",
    description:
      "Small diversified farm in Manor raising ducks and seasonal produce, roughly 20 miles from central Austin. Sells at Austin-area farmers markets.",
    certifications: ["pasture-raised"],
    latitude: 30.261825,
    longitude: -97.482753,
    address: "20826 Blake Manor Rd, Manor, TX 78653",
    city: "Manor",
    productTypes: ["duck", "eggs"], 
    websiteUrl: null,
  },
  {
    name: "Historic Boggy Creek Farm",
    description:
      "Long-running East Austin urban farm with an on-site market carrying produce alongside meat, eggs, and goods from other local producers. Open Wednesday through Saturday mornings.",
    certifications: ["sustainably grown", "local"],
    latitude: 30.2619693,
    longitude: -97.7015719,
    address: "3414 Lyons Rd, Austin, TX 78702",
    city: "Austin",
    productTypes: ["beef", "chicken", "eggs"], 
    websiteUrl: null,
  },
  {
    name: "Skip Rock Ranch",
    description:
      "Grass-fed Angus, Devon, and Irish Dexter beef with no added hormones, antibiotics, or steroids. Serves Austin, San Marcos, and San Antonio on a seasonal butcher schedule.",
    certifications: ["grass-fed", "no added hormones"],
    latitude: 29.8817401,
    longitude: -97.9431452,
    address: "215 W San Antonio St #102, San Marcos, TX 78666",
    city: "San Marcos",
    productTypes: ["beef"], 
    websiteUrl: "https://skiprockranch.com",
  },
  {
    name: "Shirttail Creek Farm",
    description:
      "Regenerative farm raising grass-fed beef, pastured pork, chicken, and eggs. Ships and delivers into the Austin area, with a farm shop open Friday and Saturday.",
    certifications: ["regenerative", "pasture-raised", "grass-fed"],
    latitude: 30.0806777,
    longitude: -96.417929,
    address: "4200 Randle Hill Rd, Brenham, TX 77833",
    city: "Brenham",
    productTypes: ["beef", "pork", "chicken", "eggs"], 
    websiteUrl: null,
  },
];

// -----------------------------------------------------------------------------
// DEMO PRODUCER
// Fictional. Exists solely to exercise the cart and checkout flow against
// Stripe test mode. Clearly labeled in the UI so it is not mistaken for a
// real listing.
// -----------------------------------------------------------------------------

const demoProducer = {
  name: "Demo Ranch (Sample Data)",
  description:
    "Not a real business. This listing exists to demonstrate the cart and checkout flow. All products and prices below are fictional.",
  certifications: ["demo"],
  latitude: 30.4207,
  longitude: -97.6188,
  address: "Pflugerville, TX",
  city: "Pflugerville",
  websiteUrl: null,
  productTypes: ["beef"],
  products: [
    {
      name: "Sample Ribeye Steak",
      description: "Demo product — 1 lb",
      price: 24.99,
      allowsPickup: true,
      allowsShipping: true,
    },
    {
      name: "Sample Ground Beef",
      description: "Demo product — 2 lb",
      price: 16.5,
      allowsPickup: true,
      allowsShipping: true,
    },
    {
      name: "Sample Whole Chicken",
      description: "Demo product — 4-5 lb",
      price: 28.0,
      allowsPickup: true,
      allowsShipping: false,
    },
    {
      name: "Sample Gulf Shrimp",
      description: "Demo product — 1 lb, shipping only",
      price: 19.75,
      allowsPickup: false,
      allowsShipping: true,
    },
  ],
};

async function main() {
  // Delete children before parents — foreign keys are ON DELETE RESTRICT
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.farm.deleteMany();

  for (const producer of realProducers) {
    await prisma.farm.create({ data: producer });
  }

  const { products, ...demoFarmData } = demoProducer;
  await prisma.farm.create({
    data: {
      ...demoFarmData,
      products: { create: products },
    },
  });

  const farmCount = await prisma.farm.count();
  const productCount = await prisma.product.count();
  console.log(
    `Seeded ${farmCount} producers (${realProducers.length} real, 1 demo) and ${productCount} demo products`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });