import Link from "next/link";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

export default function Home() {
  return (
    <div className="min-h-screen container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Listing App - Property Detail Demo</h1>
      <p className="text-gray-600 mb-4">Click a property to view its detail page.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROPERTYLISTINGSAMPLE.map((p) => (
          <Link key={p.name} href={`/property/${encodeURIComponent(p.name)}`} className="block">
            <div className="border rounded-lg overflow-hidden hover:shadow-md transition bg-white">
              <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.address.city}, {p.address.country}</p>
                <p className="text-sm text-yellow-600 mt-1">{p.rating} stars</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
