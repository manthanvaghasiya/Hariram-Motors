const FALLBACK_CARS = [
  {
    _id: 'demo-harrier',
    slug: 'tata-harrier-2024',
    make: 'TATA',
    model: 'HARRIER',
    year: 2024,
    registerYear: 2024,
    price: 1590000,
    kms: 18500,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    images: [{ url: '/IMG_7914.JPEG' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-creta',
    slug: 'hyundai-creta-2023',
    make: 'HYUNDAI',
    model: 'CRETA',
    year: 2023,
    registerYear: 2023,
    price: 1345000,
    kms: 24200,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    images: [{ url: '/image.png' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-city',
    slug: 'honda-city-2022',
    make: 'HONDA',
    model: 'CITY',
    year: 2022,
    registerYear: 2022,
    price: 1085000,
    kms: 31000,
    fuelType: 'Petrol',
    transmission: 'CVT',
    bodyType: 'Sedan',
    images: [{ url: '/hero_bg_real.jpg' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-fortuner',
    slug: 'toyota-fortuner-2021',
    make: 'TOYOTA',
    model: 'FORTUNER',
    year: 2021,
    registerYear: 2021,
    price: 3250000,
    kms: 42000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    images: [{ url: '/IMG_7914.JPEG' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-seltos',
    slug: 'kia-seltos-2022',
    make: 'KIA',
    model: 'SELTOS',
    year: 2022,
    registerYear: 2022,
    price: 1290000,
    kms: 29500,
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'SUV',
    images: [{ url: '/image.png' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-baleno',
    slug: 'maruti-baleno-2023',
    make: 'MARUTI SUZUKI',
    model: 'BALENO',
    year: 2023,
    registerYear: 2023,
    price: 745000,
    kms: 16400,
    fuelType: 'CNG',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    images: [{ url: '/hero_bg_real.jpg' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-ertiga',
    slug: 'maruti-ertiga-2022',
    make: 'MARUTI SUZUKI',
    model: 'ERTIGA',
    year: 2022,
    registerYear: 2022,
    price: 995000,
    kms: 38000,
    fuelType: 'CNG',
    transmission: 'Manual',
    bodyType: 'MUV',
    images: [{ url: '/IMG_7914.JPEG' }],
    badges: ['Certified'],
    isDemo: true,
  },
  {
    _id: 'demo-verna',
    slug: 'hyundai-verna-2021',
    make: 'HYUNDAI',
    model: 'VERNA',
    year: 2021,
    registerYear: 2021,
    price: 925000,
    kms: 34200,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    images: [{ url: '/image.png' }],
    badges: ['Certified'],
    isDemo: true,
  },
];

function extractCars(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.cars)) return payload.cars;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

export async function getShowroomCarsServer(limit = 24) {
  const urlsToTry = [
    process.env.NEXT_PUBLIC_API_URL,
    'http://localhost:5000/api',
    'http://localhost:5001/api',
  ].filter((u, idx, arr) => Boolean(u) && arr.indexOf(u) === idx);

  for (const baseUrl of urlsToTry) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`${baseUrl}/cars?limit=${limit}&status=available`, {
        next: { revalidate: 15 },
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) continue;
      const list = extractCars(await res.json());
      if (list.length > 0) return list;
    } catch {
      // try next url
    }
  }

  return FALLBACK_CARS;
}
