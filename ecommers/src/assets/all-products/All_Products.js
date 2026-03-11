import boyShirt1 from "./boy-shirt-1.png";
import boyShirt2 from "./boy-shirt-2.png";
import boyShirt3 from "./boy-shirt-3.png";
import boyShirt4 from "./boy-shirt-4.png";
import boyShirt5 from "./boy-shirt-5.png";

import kidsDress1 from "./kids-dress-1.png";
import kidsDress2 from "./kids-dress-2.png";
import kidsDress3 from "./kids-dress-3.png";
import kidsDress4 from "./kids-dress-4.png";
import kidsDress5 from "./kids-dress-5.png";

import womenDress1 from "./women-dress-1.png";
import womenDress2 from "./women-dress-2.png";
import womenDress3 from "./women-dress-3.png";
import womenDress4 from "./women-dress-4.png";
import womenDress5 from "./women-dress-5.png";

const All_Products = [
  // --- MENS CATEGORY (Boy Shirts) ---
  {
    id: 1,
    name: "Casual cotton shirt, perfect for school and play.",
    category: "mens",
    image: boyShirt1,
    new_price: 500,
    old_price: 800
  },
  {
    id: 2,
    name: "Lightweight shirt with cool stripes, easy to wash.",
    category: "mens",
    image: boyShirt2,
    new_price: 450,
    old_price: 750
  },
  {
    id: 3,
    name: "Formal shirt for occasions, soft cotton fabric.",
    category: "mens",
    image: boyShirt3,
    new_price: 480,
    old_price: 780
  },
  {
    id: 4,
    name: "Bright and comfortable shirt for daily wear.",
    category: "mens",
    image: boyShirt4,
    new_price: 520,
    old_price: 820
  },
  {
    id: 5,
    name: "Trendy shirt with modern patterns for kids.",
    category: "mens",
    image: boyShirt5,
    new_price: 500,
    old_price: 800
  },

  // --- KIDS CATEGORY ---
  {
    id: 6,
    name: "Cute floral dress for playful days.",
    category: "kids",
    image: kidsDress1,
    new_price: 300,
    old_price: 500
  },
  {
    id: 7,
    name: "Comfortable cotton dress with soft lining.",
    category: "kids",
    image: kidsDress2,
    new_price: 320,
    old_price: 520
  },
  {
    id: 8,
    name: "Party dress with shiny prints for little girls.",
    category: "kids",
    image: kidsDress3,
    new_price: 310,
    old_price: 510
  },
  {
    id: 9,
    name: "Everyday dress with fun colors and patterns.",
    category: "kids",
    image: kidsDress4,
    new_price: 330,
    old_price: 530
  },
  {
    id: 10,
    name: "Soft and cozy dress for toddlers and kids.",
    category: "kids",
    image: kidsDress5,
    new_price: 300,
    old_price: 500
  },

  // --- WOMEN CATEGORY ---
  {
    id: 11,
    name: "Elegant evening dress with floral embroidery.",
    category: "women",
    image: womenDress1,
    new_price: 600,
    old_price: 900
  },
  {
    id: 12,
    name: "Casual summer dress with comfortable fit.",
    category: "women",
    image: womenDress2,
    new_price: 620,
    old_price: 920
  },
  {
    id: 13,
    name: "Chic dress for brunch and day outings.",
    category: "women",
    image: womenDress3,
    new_price: 610,
    old_price: 910
  },
  {
    id: 14,
    name: "Classic dress with stylish silhouette.",
    category: "women",
    image: womenDress4,
    new_price: 630,
    old_price: 930
  },
  {
    id: 15,
    name: "Trendy dress with elegant design details.",
    category: "women",
    image: womenDress5,
    new_price: 600,
    old_price: 900
  },
  {
    id: 16,
    name: "Casual cotton shirt, perfect for school and play.",
    category: "mens",
    image: boyShirt1,
    new_price: 500,
    old_price: 800
  },
  {
    id: 17,
    name: "Lightweight shirt with cool stripes, easy to wash.",
    category: "mens",
    image: boyShirt2,
    new_price: 450,
    old_price: 750
  },
  {
    id: 18,
    name: "Formal shirt for occasions, soft cotton fabric.",
    category: "mens",
    image: boyShirt3,
    new_price: 480,
    old_price: 780
  },
  {
    id: 19,
    name: "Bright and comfortable shirt for daily wear.",
    category: "mens",
    image: boyShirt4,
    new_price: 520,
    old_price: 820
  },
  {
    id: 20,
    name: "Trendy shirt with modern patterns for kids.",
    category: "mens",
    image: boyShirt5,
    new_price: 500,
    old_price: 800
  },

  // --- KIDS CATEGORY ---
  {
    id: 21,
    name: "Cute floral dress for playful days.",
    category: "kids",
    image: kidsDress1,
    new_price: 300,
    old_price: 500
  },
  {
    id: 22,
    name: "Comfortable cotton dress with soft lining.",
    category: "kids",
    image: kidsDress2,
    new_price: 320,
    old_price: 520
  },
  {
    id: 23,
    name: "Party dress with shiny prints for little girls.",
    category: "kids",
    image: kidsDress3,
    new_price: 310,
    old_price: 510
  },
  {
    id: 24,
    name: "Everyday dress with fun colors and patterns.",
    category: "kids",
    image: kidsDress4,
    new_price: 330,
    old_price: 530
  },
  {
    id: 25,
    name: "Soft and cozy dress for toddlers and kids.",
    category: "kids",
    image: kidsDress5,
    new_price: 300,
    old_price: 500
  },

  // --- WOMEN CATEGORY ---
  {
    id: 26,
    name: "Elegant evening dress with floral embroidery.",
    category: "women",
    image: womenDress1,
    new_price: 600,
    old_price: 900
  },
  {
    id: 27,
    name: "Casual summer dress with comfortable fit.",
    category: "women",
    image: womenDress2,
    new_price: 620,
    old_price: 920
  },
  {
    id: 28,
    name: "Chic dress for brunch and day outings.",
    category: "women",
    image: womenDress3,
    new_price: 610,
    old_price: 910
  },
  {
    id: 29,
    name: "Classic dress with stylish silhouette.",
    category: "women",
    image: womenDress4,
    new_price: 630,
    old_price: 930
  },
  {
    id: 30,
    name: "Trendy dress with elegant design details.",
    category: "women",
    image: womenDress5,
    new_price: 600,
    old_price: 900
  },
  {
    id: 31,
    name: "Casual cotton shirt, perfect for school and play.",
    category: "mens",
    image: boyShirt1,
    new_price: 500,
    old_price: 800
  },
  {
    id: 32,
    name: "Lightweight shirt with cool stripes, easy to wash.",
    category: "mens",
    image: boyShirt2,
    new_price: 450,
    old_price: 750
  },
  {
    id: 33,
    name: "Formal shirt for occasions, soft cotton fabric.",
    category: "mens",
    image: boyShirt3,
    new_price: 480,
    old_price: 780
  },
  {
    id: 34,
    name: "Bright and comfortable shirt for daily wear.",
    category: "mens",
    image: boyShirt4,
    new_price: 520,
    old_price: 820
  },
  {
    id: 35,
    name: "Trendy shirt with modern patterns for kids.",
    category: "mens",
    image: boyShirt5,
    new_price: 500,
    old_price: 800
  },

  // --- KIDS CATEGORY ---
  {
    id: 36,
    name: "Cute floral dress for playful days.",
    category: "kids",
    image: kidsDress1,
    new_price: 300,
    old_price: 500
  },
  {
    id: 37,
    name: "Comfortable cotton dress with soft lining.",
    category: "kids",
    image: kidsDress2,
    new_price: 320,
    old_price: 520
  },
  {
    id: 38,
    name: "Party dress little girls.",
    category: "kids",
    image: kidsDress3,
    new_price: 310,
    old_price: 510
  },
  {
    id: 39,
    name: "Everyday dress with  patterns.",
    category: "kids",
    image: kidsDress4,
    new_price: 330,
    old_price: 530
  },
  {
    id: 40,
    name: "Soft and cozy dress for toddlers and kids.",
    category: "kids",
    image: kidsDress5,
    new_price: 300,
    old_price: 500
  },

  // --- WOMEN CATEGORY ---
  {
    id: 41,
    name: "Elegant evening dress with floral embroidery.",
    category: "women",
    image: womenDress1,
    new_price: 600,
    old_price: 900
  },
  {
    id: 42,
    name: "Casual summer dress with comfortable fit.",
    category: "women",
    image: womenDress2,
    new_price: 620,
    old_price: 920
  },
  {
    id: 43,
    name: "Chic dress for brunch and day outings.",
    category: "women",
    image: womenDress3,
    new_price: 610,
    old_price: 910
  },
  {
    id: 44,
    name: "Classic dress with stylish silhouette.",
    category: "women",
    image: womenDress4,
    new_price: 630,
    old_price: 930
  },
  {
    id: 45,
    name: "Trendy dress with elegant design details.",
    category: "women",
    image: womenDress5,
    new_price: 600,
    old_price: 900
  }
];

export default All_Products;