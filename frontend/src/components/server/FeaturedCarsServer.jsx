import FeaturedCarsClient from '@/components/FeaturedShowcaseClient';

function extractCars(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.cars)) return payload.cars;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

async function getFeaturedCars() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  try {
    const res = await fetch(`${baseUrl}/cars?limit=8&status=available&featured=true`, {
      next: { revalidate: 15 },
    });
    if (res.ok) {
      const featured = extractCars(await res.json());
      if (featured.length > 0) return featured;
    }

    // Fallback to latest available showroom cars when none are flagged featured
    const fallbackRes = await fetch(`${baseUrl}/cars?limit=8&status=available`, {
      next: { revalidate: 15 },
    });
    if (!fallbackRes.ok) return [];
    return extractCars(await fallbackRes.json());
  } catch {
    return [];
  }
}

export default async function FeaturedCarsServer() {
  const cars = await getFeaturedCars();
  return <FeaturedCarsClient cars={cars.slice(0, 8)} />;
}
