// Products/categories ka data. seed.js isay database mein daalta hai.
export default {
  "categories": [
    {
      "slug": "cleanser",
      "name": "Cleanser",
      "title": "CLEANSER",
      "label": "CLEANSER",
      "banner": "/images/banner-cleanser.jpg",
      "description": "Gentle, pH-balanced cleansers that lift away dirt, oil and makeup without stripping your skin — the first step to your natural glow."
    },
    {
      "slug": "serums",
      "name": "Serums",
      "title": "SERUMS",
      "label": "SERUM",
      "banner": "/images/banner-serums.jpg",
      "description": "Concentrated serums packed with active ingredients to target dullness, dark spots and dehydration — little bottles, big results."
    },
    {
      "slug": "moisturizer",
      "name": "Moisturizer",
      "title": "MOISTURIZER",
      "label": "MOISTURIZER",
      "banner": "/images/banner-moisturizer.jpg",
      "description": "Lightweight to rich moisturizers that lock in hydration, protect your skin barrier and keep you glowing from morning to night."
    }
  ],
  "products": [
    {
      "id": "c1",
      "category": "cleanser",
      "name": "Dust-Free Cleanser",
      "desc": "Deep-cleans pores and removes daily dust and pollution while keeping skin soft.",
      "price": 1600,
      "size": "150 ml",
      "badge": "BESTSELLER",
      "rating": 4.9,
      "reviews": 214,
      "image": "/images/dust-free-cleanser.jpg"
    },
    {
      "id": "c2",
      "category": "cleanser",
      "name": "Rose Water Gel Cleanser",
      "desc": "A refreshing gel wash with rose water that calms and hydrates sensitive skin.",
      "price": 1250,
      "size": "120 ml",
      "badge": "NEW",
      "rating": 4.7,
      "reviews": 96,
      "image": "/images/rose-gel-cleanser.jpg"
    },
    {
      "id": "c3",
      "category": "cleanser",
      "name": "Gentle Foaming Cleanser",
      "desc": "Light foam that cleans without dryness — perfect for everyday morning use.",
      "price": 1450,
      "size": "150 ml",
      "badge": "POPULAR",
      "rating": 4.8,
      "reviews": 158,
      "image": "/images/foaming-cleanser.jpg"
    },
    {
      "id": "c4",
      "category": "cleanser",
      "name": "Vitamin C Face Wash",
      "desc": "Brightening face wash with Vitamin C for fresh, even-toned skin.",
      "price": 1350,
      "size": "100 ml",
      "badge": "GLOW",
      "rating": 4.6,
      "reviews": 87,
      "image": "/images/vitamin-c-facewash.jpg"
    },
    {
      "id": "c5",
      "category": "cleanser",
      "name": "Hydrating Cream Cleanser",
      "desc": "Creamy, non-foaming cleanser with ceramides for dry and normal skin.",
      "price": 1750,
      "size": "150 ml",
      "badge": "DRY SKIN",
      "rating": 4.8,
      "reviews": 121,
      "image": "/images/cream-cleanser.jpg"
    },
    {
      "id": "s1",
      "category": "serums",
      "name": "Vitamin C Serum",
      "desc": "Brightens dull skin, fades dark spots and gives a radiant, healthy glow.",
      "price": 2200,
      "size": "30 ml",
      "badge": "BESTSELLER",
      "rating": 4.9,
      "reviews": 305,
      "image": "/images/vitamin-c-serum.jpg"
    },
    {
      "id": "s2",
      "category": "serums",
      "name": "Niacinamide 10% Serum",
      "desc": "Minimises pores, controls oil and smooths uneven skin texture.",
      "price": 1900,
      "size": "30 ml",
      "badge": "POPULAR",
      "rating": 4.8,
      "reviews": 190,
      "image": "/images/niacinamide-serum.jpg"
    },
    {
      "id": "s3",
      "category": "serums",
      "name": "Hyaluronic Acid Serum",
      "desc": "Deep hydration that plumps skin and keeps it dewy all day long.",
      "price": 2100,
      "size": "30 ml",
      "badge": "HYDRATING",
      "rating": 4.8,
      "reviews": 176,
      "image": "/images/hyaluronic-serum.jpg"
    },
    {
      "id": "s4",
      "category": "serums",
      "name": "Retinol Night Serum",
      "desc": "Gentle retinol that renews skin overnight and softens fine lines.",
      "price": 2600,
      "size": "30 ml",
      "badge": "NIGHT CARE",
      "rating": 4.7,
      "reviews": 102,
      "image": "/images/retinol-serum.jpg"
    },
    {
      "id": "s5",
      "category": "serums",
      "name": "Rose Glow Serum",
      "desc": "Rose oil and peptides for soft, glowing, nourished skin.",
      "price": 2350,
      "size": "30 ml",
      "badge": "NEW",
      "rating": 4.7,
      "reviews": 64,
      "image": "/images/rose-glow-serum.jpg"
    },
    {
      "id": "m1",
      "category": "moisturizer",
      "name": "Rose Moisturizer",
      "desc": "Rose-infused cream that hydrates, soothes and leaves a soft glow.",
      "price": 1950,
      "size": "50 g",
      "badge": "BESTSELLER",
      "rating": 4.9,
      "reviews": 248,
      "image": "/images/rose-moisturizer.jpg"
    },
    {
      "id": "m2",
      "category": "moisturizer",
      "name": "Oil-Free Gel Moisturizer",
      "desc": "Water-light gel that hydrates oily and acne-prone skin without shine.",
      "price": 1700,
      "size": "50 ml",
      "badge": "OILY SKIN",
      "rating": 4.8,
      "reviews": 139,
      "image": "/images/gel-moisturizer.jpg"
    },
    {
      "id": "m3",
      "category": "moisturizer",
      "name": "Ceramide Barrier Cream",
      "desc": "Rich cream with ceramides that repairs and protects the skin barrier.",
      "price": 2300,
      "size": "50 g",
      "badge": "POPULAR",
      "rating": 4.8,
      "reviews": 117,
      "image": "/images/ceramide-cream.jpg"
    },
    {
      "id": "m4",
      "category": "moisturizer",
      "name": "SPF 50 Day Moisturizer",
      "desc": "Daily moisturizer with SPF 50 sun protection and no white cast.",
      "price": 2150,
      "size": "50 ml",
      "badge": "SUN CARE",
      "rating": 4.7,
      "reviews": 93,
      "image": "/images/spf-moisturizer.jpg"
    },
    {
      "id": "m5",
      "category": "moisturizer",
      "name": "Overnight Repair Cream",
      "desc": "Nourishing night cream that restores and refreshes skin while you sleep.",
      "price": 2450,
      "size": "50 g",
      "badge": "NEW",
      "rating": 4.8,
      "reviews": 71,
      "image": "/images/night-cream.jpg"
    }
  ],
  "bestSellerIds": [
    "s1",
    "m1",
    "c1"
  ]
}
