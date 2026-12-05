// LURE — Fashion Collection

const PRODUCTS = [
  {
    id: 1,
    name: "The Elegance Maxi Dress",
    category: "Dresses",
    price: 450,
    hue: 340,
    featured: true,
    image: "images/Jasmine dress 2.jpg",
    description: "A beautifully refined maxi dress for effortless elegance."
  },
  {
    id: 2,
    name: "The Signature Two-Piece Set",
    category: "Sets",
    price: 380,
    hue: 350,
    featured: true,
    image: "images/jasmine-1 (1).webp",
    description: "A coordinated look designed to make a confident statement."
  },
  {
    id: 3,
    name: "The Everyday Chic Top",
    category: "Tops",
    price: 2000,
    hue: 60,
    featured: true,
    image: "images/palma-1.webp",                                                
    description: "An easy-to-style essential that elevates everyday outfits."
  },
  {
    id: 4,
    name: "The Satin Beauty Bonnet",
    category: "Bonnets",
    price: 600,
    hue: 315,
    featured: true,
    image: "images/bonnet-black-1.webp",      
    description: "A stylish satin bonnet for a comfortable hair-care routine."
  },
  {
    id: 5,
    name: "The Modern Muse Dress",
    category: "Dresses",
    price: 1800,
    hue: 345,
    featured: false,
    image: "images/jasmine-1.webp",
    description: "A versatile statement piece for occasions and special outings."
  },
  {
    id: 6,
    name: "The Weekend Luxe Set",
    category: "Sets",
    price: 350,
    hue: 325,
    featured: false,
    image: "images/amel.jpg",
    description: "Relaxed sophistication for weekends and casual outings."
  },
  {
    id: 7,
    name: "The Essential Statement Top",
    category: "Tops",
    price: 2000,
    hue: 355,
    featured: false,
    image: "images/aurelia-1.webp",
    description: "A flattering wardrobe essential with a polished finish."
  },
  {
    id: 8,
    name: "The Classic Satin Bonnet",
    category: "Bonnets",
    price: 1500,
    hue: 305,
    featured: false,
    image: "images/aria-2.webp",
    description: "A timeless satin accessory for everyday hair protection."
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

function productMedia(p) {
  return p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
    : `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">
        ${p.name.charAt(0)}
      </div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">
        ${productMedia(p)}
      </div>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn" data-add="${p.id}">Add to bag</button>
        </div>
      </div>
    </article>
  `;
}