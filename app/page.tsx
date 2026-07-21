import { prisma } from "../lib/prisma";
import Link from "next/link";

export default async function Home() {
  const farms = await prisma.farm.findMany({
    include: { products: true },
  });

  return (
    <main className="min-h-screen p-8 bg-stone-50">
      <h1 className="text-3xl font-bold mb-6 text-stone-800">
        Ethical Eats Marketplace
      </h1>

      <div className="grid gap-6">
        {farms.map((farm) => (
          <div key={farm.id} className="border rounded-lg p-6 bg-white shadow-sm">
            <Link href={`/farms/${farm.id}`}>
              <h2 className="text-xl font-semibold text-stone-800 hover:text-green-700 hover:underline">
                {farm.name}
              </h2>
            </Link>
            <p className="text-stone-600 mt-1">{farm.description}</p>
            <div className="flex gap-2 mt-2">
              {farm.certifications.map((cert) => (
                <span
                  key={cert}
                  className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full"
                >
                  {cert}
                </span>
              ))}
            </div>
            <div className="mt-4">
              {farm.products.map((product) => (
                <div key={product.id} className="border-t pt-3 mt-3">
                  <p className="font-medium text-stone-800">{product.name}</p>
                  <p className="text-stone-600 text-sm">{product.description}</p>
                  <p className="text-stone-900 font-semibold mt-1">
                    ${product.price.toString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}