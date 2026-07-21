import Link from "next/link";
import { prisma } from "../lib/prisma";

const PRODUCT_TYPES = [
  "beef",
  "pork",
  "chicken",
  "eggs",
  "lamb",
  "goat",
  "duck",
  "turkey",
  "rabbit",
  "quail",
  "dairy",
];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  const farms = await prisma.farm.findMany({
    where: type ? { productTypes: { has: type } } : undefined,
    orderBy: { name: "asc" },
  });

  return (
    <main className="min-h-screen p-8 bg-stone-50">
      <h1 className="text-3xl font-bold text-stone-800">Ethical Eats</h1>
      <p className="text-stone-600 mt-1 mb-6">
        Ethically raised meat and eggs from producers around Austin.
      </p>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/"
          className={`text-sm px-3 py-1.5 rounded-full border transition ${
            !type
              ? "bg-stone-800 text-white border-stone-800"
              : "bg-white text-stone-700 border-stone-300 hover:border-stone-500"
          }`}
        >
          All
        </Link>
        {PRODUCT_TYPES.map((t) => (
          <Link
            key={t}
            href={`/?type=${t}`}
            className={`text-sm px-3 py-1.5 rounded-full border transition capitalize ${
              type === t
                ? "bg-stone-800 text-white border-stone-800"
                : "bg-white text-stone-700 border-stone-300 hover:border-stone-500"
            }`}
          >
            {t}
          </Link>
        ))}
      </div>

      <p className="text-sm text-stone-500 mb-4">
        {farms.length} producer{farms.length === 1 ? "" : "s"}
        {type ? ` with ${type}` : ""}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {farms.map((farm) => (
          <div
            key={farm.id}
            className="border rounded-lg p-5 bg-white shadow-sm flex flex-col"
          >
            <Link href={`/farms/${farm.id}`}>
              <h2 className="text-lg font-semibold text-stone-800 hover:text-green-700 hover:underline">
                {farm.name}
              </h2>
            </Link>
            <p className="text-xs text-stone-500 mt-0.5">{farm.city}</p>
            <p className="text-stone-600 text-sm mt-2 flex-grow">
              {farm.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {farm.productTypes.map((pt) => (
                <span
                  key={pt}
                  className="text-xs bg-stone-100 text-stone-700 px-2 py-0.5 rounded capitalize"
                >
                  {pt}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-2">
              {farm.certifications.map((cert) => (
                <span
                  key={cert}
                  className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full"
                >
                  {cert}
                </span>
              ))}
            </div>

            {farm.websiteUrl && (
              <a
                href={farm.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-green-700 hover:underline mt-3"
              >
                Visit producer site →
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}