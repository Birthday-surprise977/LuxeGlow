// LuxeGlow sample dropshipping catalog
// Each product includes Supplier Source link fields (AliExpress / Alibaba / CJ style URLs)
// NOTE: Images use stable placeholder URLs.

const usd = (n) => Number(n);

function makeProduct({
  id,
  name,
  category,
  price,
  popularity,
  scarcity,
  supplierType,
  supplierUrl,
  image,
  gallery
}) {
  return {
    id: String(id),
    name,
    category,
    price: usd(price),
    popularity, // 1..100
    scarcity, // {label, remaining}
    supplier: {
      type: supplierType,
      url: supplierUrl
    },
    images: {
      main: image,
      gallery: gallery || [image]
    },
    description:
      'Crafted for a luminous presence—premium finishing, luxury-inspired silhouette, and a statement-ready feel.' ,
    highlights: [
      'Luxury finish with gold-tone detailing',
      'Comfort-forward design for daily wear',
      'Dropship-ready sourcing with supplier linkage'
    ],
    reviews: [
      {
        author: 'A. Laurent',
        rating: 5,
        date: '2026-02-12',
        text: 'Exceptional quality and an elegant glow. Looks far more expensive than the price.'
      },
      {
        author: 'M. Chen',
        rating: 4,
        date: '2026-01-29',
        text: 'Beautiful design and premium feel. Delivery tracking UI was spot on.'
      }
    ]
  };
}

// Use picsum with fixed ids for stable placeholder images.
const img = (seed, w = 1200, h = 900) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const baseSuppliers = {
  aliexpress: 'https://www.aliexpress.com/item/1000000',
  alibaba: 'https://www.alibaba.com/product-detail/',
  cj: 'https://cjdropshipping.com/product/'
};

export const products = [
  // Jewelry (rings, necklaces, bracelets, watches)
  makeProduct({
    id: 101,
    name: 'Aurum Halo Ring — 18K Gold Tone',
    category: 'Jewelry > Rings',
    price: 49.99,
    popularity: 92,
    scarcity: { label: 'Limited stock', remaining: 12 },
    supplierType: 'AliExpress',
    supplierUrl: `${baseSuppliers.aliexpress}-aurum-halo-ring`,
    image: img('luxering-aurum-101'),
    gallery: [img('luxering-aurum-101a'), img('luxering-aurum-101b'), img('luxering-aurum-101c')]
  }),
  makeProduct({
    id: 102,
    name: 'Noir Opaline Necklace — Luminous Pendant',
    category: 'Jewelry > Necklaces',
    price: 79.0,
    popularity: 86,
    scarcity: { label: 'Limited stock', remaining: 9 },
    supplierType: 'Alibaba',
    supplierUrl: `${baseSuppliers.alibaba}noir-opaline-necklace`,
    image: img('luxeneck-noir-102'),
    gallery: [img('luxeneck-noir-102a'), img('luxeneck-noir-102b')]
  }),
  makeProduct({
    id: 103,
    name: 'Velvet Twist Bracelet — Gold Rope Charm',
    category: 'Jewelry > Bracelets',
    price: 59.5,
    popularity: 88,
    scarcity: { label: 'Last pieces', remaining: 7 },
    supplierType: 'CJ Dropshipping',
    supplierUrl: `${baseSuppliers.cj}velvet-twist-bracelet`,
    image: img('luxebrace-velvet-103'),
    gallery: [img('luxebrace-velvet-103a'), img('luxebrace-velvet-103b')]
  }),
  makeProduct({
    id: 104,
    name: 'Chrona Luxe Watch — Midnight Dial',
    category: 'Jewelry > Watches',
    price: 129.99,
    popularity: 95,
    scarcity: { label: 'Limited stock', remaining: 4 },
    supplierType: 'AliExpress',
    supplierUrl: `${baseSuppliers.aliexpress}-chrona-luxe-midnight-watch`,
    image: img('luxwatch-chrona-104'),
    gallery: [img('luxwatch-chrona-104a'), img('luxwatch-chrona-104b'), img('luxwatch-chrona-104c')]
  }),

  // Fashion: streetwear + elegant outfits
  makeProduct({
    id: 201,
    name: 'Obsidian Silk Tee — Gold Stitch Edition',
    category: 'Fashion > Streetwear',
    price: 74.0,
    popularity: 84,
    scarcity: { label: 'Limited stock', remaining: 14 },
    supplierType: 'Alibaba',
    supplierUrl: `${baseSuppliers.alibaba}obsidian-silk-tee-gold-stitch`,
    image: img('luxfashion-silktee-201'),
    gallery: [img('luxfashion-silktee-201a'), img('luxfashion-silktee-201b')]
  }),
  makeProduct({
    id: 202,
    name: 'Gilded Crest Hoodie — Noir Edition',
    category: 'Fashion > Streetwear',
    price: 89.99,
    popularity: 90,
    scarcity: { label: 'Limited stock', remaining: 8 },
    supplierType: 'CJ Dropshipping',
    supplierUrl: `${baseSuppliers.cj}gilded-crest-hoodie-noir`,
    image: img('luxfashion-hoodie-202'),
    gallery: [img('luxfashion-hoodie-202a'), img('luxfashion-hoodie-202b'), img('luxfashion-hoodie-202c')]
  }),
  makeProduct({
    id: 203,
    name: 'Eclipse Tailored Jacket — Satin Black',
    category: 'Fashion > Elegant Outfits',
    price: 169.0,
    popularity: 87,
    scarcity: { label: 'Last pieces', remaining: 5 },
    supplierType: 'AliExpress',
    supplierUrl: `${baseSuppliers.aliexpress}-eclipse-tailored-jacket-satin-black`,
    image: img('luxfashion-jacket-203'),
    gallery: [img('luxfashion-jacket-203a'), img('luxfashion-jacket-203b')]
  }),
  makeProduct({
    id: 204,
    name: 'Regal Night Dress — Gold Lining',
    category: 'Fashion > Elegant Outfits',
    price: 189.99,
    popularity: 93,
    scarcity: { label: 'Limited stock', remaining: 6 },
    supplierType: 'Alibaba',
    supplierUrl: `${baseSuppliers.alibaba}regal-night-dress-gold-lining`,
    image: img('luxfashion-dress-204'),
    gallery: [img('luxfashion-dress-204a'), img('luxfashion-dress-204b'), img('luxfashion-dress-204c')]
  }),

  // Accessories: bags, sunglasses, etc.
  makeProduct({
    id: 301,
    name: 'Aurora Mini Bag — Black & Gold Hardware',
    category: 'Accessories > Bags',
    price: 99.0,
    popularity: 85,
    scarcity: { label: 'Limited stock', remaining: 10 },
    supplierType: 'CJ Dropshipping',
    supplierUrl: `${baseSuppliers.cj}aurora-mini-bag-black-gold`,
    image: img('luxbag-aurora-301'),
    gallery: [img('luxbag-aurora-301a'), img('luxbag-aurora-301b')]
  }),
  makeProduct({
    id: 302,
    name: 'Solar Noir Sunglasses — Gold Frame',
    category: 'Accessories > Sunglasses',
    price: 59.99,
    popularity: 91,
    scarcity: { label: 'Last pieces', remaining: 6 },
    supplierType: 'AliExpress',
    supplierUrl: `${baseSuppliers.aliexpress}-solar-noir-sunglasses-gold-frame`,
    image: img('luxsunglasses-solar-302'),
    gallery: [img('luxsunglasses-solar-302a'), img('luxsunglasses-solar-302b')]
  }),
  makeProduct({
    id: 303,
    name: 'Velour Wrap Scarf — Champagne Gold Trim',
    category: 'Accessories > Scarves',
    price: 39.5,
    popularity: 78,
    scarcity: { label: 'Limited stock', remaining: 18 },
    supplierType: 'Alibaba',
    supplierUrl: `${baseSuppliers.alibaba}velour-wrap-scarf-gold-trim`,
    image: img('luxscarf-velour-303'),
    gallery: [img('luxscarf-velour-303a'), img('luxscarf-velour-303b')]
  }),
  makeProduct({
    id: 304,
    name: 'Gilded Link Belt — Noir Leather Look',
    category: 'Accessories > Belts',
    price: 64.0,
    popularity: 80,
    scarcity: { label: 'Limited stock', remaining: 13 },
    supplierType: 'CJ Dropshipping',
    supplierUrl: `${baseSuppliers.cj}gilded-link-belt-noir`,
    image: img('luxbelt-gilded-304'),
    gallery: [img('luxbelt-gilded-304a'), img('luxbelt-gilded-304b')]
  }),

  // Generate remaining catalog items (mix jewelry/fashion/accessories) to reach 40.
  ...Array.from({ length: 36 }).map((_, i) => {
    const n = i + 305;
    const typeGroup = n % 4;
    const cat =
      typeGroup === 0
        ? 'Jewelry > Rings'
        : typeGroup === 1
          ? 'Fashion > Streetwear'
          : typeGroup === 2
            ? 'Accessories > Bags'
            : 'Jewelry > Necklaces';

    const supplierType =
      n % 3 === 0 ? 'AliExpress' : n % 3 === 1 ? 'Alibaba' : 'CJ Dropshipping';

    const supplierUrl =
      supplierType === 'AliExpress'
        ? `${baseSuppliers.aliexpress}-luxe-item-${n}`
        : supplierType === 'Alibaba'
          ? `${baseSuppliers.alibaba}luxe-item-${n}`
          : `${baseSuppliers.cj}luxe-item-${n}`;

    const label = n % 5 === 0 ? 'Last pieces' : 'Limited stock';
    const remaining = 3 + (n % 17);

    const price =
      typeGroup === 0
        ? 44 + (n % 30)
        : typeGroup === 1
          ? 69 + (n % 40)
          : typeGroup === 2
            ? 59 + (n % 50)
            : 55 + (n % 60);

    const pop = 60 + (n % 41);

    const name =
      typeGroup === 0
        ? `Aurum Crown Ring — Luxe Finish ${n}`
        : typeGroup === 1
          ? `Noir Atelier Hoodie — Gold Crest ${n}`
          : typeGroup === 2
            ? `Selene Signature Bag — Black & Gold ${n}`
            : `Noir Opaline Necklace — Pendant Glow ${n}`;

    return makeProduct({
      id: n,
      name,
      category: cat,
      price,
      popularity: pop,
      scarcity: { label, remaining },
      supplierType,
      supplierUrl,
      image: img(`lux-item-${n}-main`),
      gallery: [
        img(`lux-item-${n}-a`),
        img(`lux-item-${n}-b`),
        img(`lux-item-${n}-c`)
      ]
    });
  })
].slice(0, 40);

