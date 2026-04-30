import { db } from "../server/db";
import { categories, users, vendors, products } from "../shared/schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("Seeding database...");

  // Idempotency: skip if data exists
  const existing = await db.select().from(categories);
  if (existing.length > 0) {
    console.log("Database already seeded. Skipping.");
    process.exit(0);
  }

  // Categories
  const cats = await db
    .insert(categories)
    .values([
      {
        name: "Skincare",
        slug: "skincare",
        imageUrl:
          "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "Makeup",
        slug: "makeup",
        imageUrl:
          "https://images.unsplash.com/photo-1522335789203-aaa6a14d8b89?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "Fragrance",
        slug: "fragrance",
        imageUrl:
          "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "Hair Care",
        slug: "hair-care",
        imageUrl:
          "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800",
      },
    ])
    .returning();

  // Users (vendor owners)
  const usrs = await db
    .insert(users)
    .values([
      {
        username: "luna_beauty",
        email: "luna@example.com",
        password: "hashed_placeholder",
        role: "vendor",
      },
      {
        username: "rosegold",
        email: "rose@example.com",
        password: "hashed_placeholder",
        role: "vendor",
      },
      {
        username: "demo_customer",
        email: "demo@example.com",
        password: "hashed_placeholder",
        role: "customer",
      },
    ])
    .returning();

  // Vendors
  const vnds = await db
    .insert(vendors)
    .values([
      {
        userId: usrs[0].id,
        brandName: "Lunaire",
        description:
          "Botanical skincare crafted with sustainably sourced ingredients from across the globe.",
        logoUrl:
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=200",
        bannerUrl:
          "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=1600",
        isVerified: true,
      },
      {
        userId: usrs[1].id,
        brandName: "Rose & Gold",
        description:
          "Luxury makeup essentials with a romantic, timeless aesthetic.",
        logoUrl:
          "https://images.unsplash.com/photo-1583241800698-9c2e1a3b9f0f?auto=format&fit=crop&q=80&w=200",
        bannerUrl:
          "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1600",
        isVerified: true,
      },
    ])
    .returning();

  const skincare = cats.find((c) => c.slug === "skincare")!;
  const makeup = cats.find((c) => c.slug === "makeup")!;
  const fragrance = cats.find((c) => c.slug === "fragrance")!;
  const hair = cats.find((c) => c.slug === "hair-care")!;

  // Products
  await db.insert(products).values([
    {
      vendorId: vnds[0].id,
      categoryId: skincare.id,
      name: "Hydra Glow Serum",
      description:
        "A weightless hydrating serum infused with hyaluronic acid and rose extract for an instant dewy glow.",
      price: "48.00",
      stock: 25,
      imageUrl:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
      ingredients:
        "Aqua, Sodium Hyaluronate, Glycerin, Rosa Damascena Flower Water, Niacinamide, Vitamin E.",
      howToUse:
        "Apply 2-3 drops to clean skin morning and night. Follow with moisturizer.",
      isFeatured: true,
    },
    {
      vendorId: vnds[0].id,
      categoryId: skincare.id,
      name: "Velvet Cream Cleanser",
      description:
        "A creamy, sulfate-free cleanser that gently dissolves makeup and impurities while preserving the skin barrier.",
      price: "32.00",
      stock: 40,
      imageUrl:
        "https://images.unsplash.com/photo-1556228852-80b6e5eeff06?auto=format&fit=crop&q=80&w=800",
      ingredients:
        "Aqua, Cocamidopropyl Betaine, Glycerin, Squalane, Chamomile Extract.",
      howToUse:
        "Massage onto damp skin in circular motions. Rinse with lukewarm water.",
      isFeatured: true,
    },
    {
      vendorId: vnds[0].id,
      categoryId: skincare.id,
      name: "Overnight Repair Mask",
      description:
        "Wake up to renewed, plump skin. This mask works overnight with peptides and ceramides.",
      price: "62.00",
      stock: 18,
      imageUrl:
        "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&q=80&w=800",
      ingredients: "Peptides, Ceramides, Squalane, Bakuchiol.",
      howToUse: "Apply a generous layer before bed 2-3 times a week.",
      isFeatured: false,
    },
    {
      vendorId: vnds[1].id,
      categoryId: makeup.id,
      name: "Silk Touch Lipstick",
      description:
        "A satin-finish lipstick with all-day comfort and a romantic muted-rose pigment.",
      price: "28.00",
      stock: 60,
      imageUrl:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800",
      ingredients: "Castor Seed Oil, Beeswax, Jojoba Oil, Mica, Vitamin E.",
      howToUse: "Apply directly to lips. Layer for deeper color.",
      isFeatured: true,
    },
    {
      vendorId: vnds[1].id,
      categoryId: makeup.id,
      name: "Luminous Blush Compact",
      description:
        "Silky-smooth pressed powder blush that delivers a natural flush of color.",
      price: "34.00",
      stock: 35,
      imageUrl:
        "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&q=80&w=800",
      ingredients: "Talc, Mica, Silica, Magnesium Stearate.",
      howToUse: "Sweep onto cheeks with a fluffy brush. Build for intensity.",
      isFeatured: true,
    },
    {
      vendorId: vnds[1].id,
      categoryId: makeup.id,
      name: "Define Lash Mascara",
      description:
        "Buildable, smudge-proof mascara that defines and lengthens without clumps.",
      price: "26.00",
      stock: 50,
      imageUrl:
        "https://images.unsplash.com/photo-1631730486572-226d1f595b68?auto=format&fit=crop&q=80&w=800",
      ingredients: "Aqua, Beeswax, Carnauba Wax, Provitamin B5.",
      howToUse: "Apply from root to tip in zig-zag motion.",
      isFeatured: false,
    },
    {
      vendorId: vnds[1].id,
      categoryId: fragrance.id,
      name: "Rose Noir Eau de Parfum",
      description:
        "An intoxicating blend of dark rose, oud, and warm amber for an unforgettable signature.",
      price: "120.00",
      stock: 15,
      imageUrl:
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800",
      ingredients: "Alcohol, Parfum, Aqua, Limonene.",
      howToUse: "Spray on pulse points for an all-day, evolving scent.",
      isFeatured: true,
    },
    {
      vendorId: vnds[0].id,
      categoryId: hair.id,
      name: "Botanical Repair Hair Oil",
      description:
        "A lightweight nourishing oil with argan and marula that smooths frizz and adds shine.",
      price: "44.00",
      stock: 22,
      imageUrl:
        "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800",
      ingredients: "Argan Oil, Marula Oil, Jojoba Oil, Vitamin E.",
      howToUse: "Apply a few drops to damp or dry hair, focusing on ends.",
      isFeatured: false,
    },
  ]);

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
