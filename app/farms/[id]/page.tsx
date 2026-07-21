import { prisma } from "../../../lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function FarmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const farm = await prisma.farm.findUnique({
    where: { id },
    include: { products: true },
  });

  if (!farm) {
    notFound();
  }

  return (
    <main className="min-h-screen p-8 bg-stone-50">
      <Link href="/" className="text-sm text-stone-500 hover:text-stone-800">
        ← Back to all farms
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-2 text-stone-800">{farm.name}</h1>
      <p className="text-stone-600">{farm.address}</p>
      <p className="text-stone-700 mt-3 max-w-2xl">{farm.description}</p>

      <div className="flex gap-2 mt-4">
        {farm.certifications.map((cert) => (
          <span
            key={cert}
            className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full"
          >
            {cert}
          </span>
        ))}
      </div>

      <h2 className="text-xl font-semibold mt-8 mb-4 text-stone-800">
        Available Products
      </h2>

      <div className="grid gap-4 max-w-2xl">
        {farm.products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 bg-white shadow-sm">
            <p className="font-medium text-stone-800">{product.name}</p>
            <p className="text-stone-600 text-sm">{product.description}</p>
            <p className="text-stone-900 font-semibold mt-1">
              ${product.price.toString()}
            </p>
            <p className="text-xs text-stone-500 mt-2">
              {product.allowsPickup && "Local pickup available"}
              {product.allowsPickup && product.allowsShipping && " · "}
              {product.allowsShipping && "Ships nationwide"}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}