export const categories = [
  {
    slug: "whisky",
    name: "Whisky",
    description: "Discover the blends and character of our whisky portfolio.",
    alt: "Amber whisky in cut crystal alongside oak",
  },
  {
    slug: "rum",
    name: "Rum",
    description: "Explore rum expressions for your trade selection.",
    alt: "Dark rum in a glass on caramel-coloured wood",
  },
  {
    slug: "gin",
    name: "Gin",
    description: "Explore the botanical character of our gin offering.",
    alt: "Clear gin, juniper and green botanicals",
  },
  {
    slug: "liqueurs",
    name: "Liqueurs",
    description: "Discover flavour-led additions to your spirits range.",
    alt: "Ruby liqueur with dark cherries",
  },
];
export const products = [
  {
    "name": "Mozaltov Blended Scotch Whisky",
    "slug": "mozaltov-blended-scotch-whisky",
    "category": "whisky",
    "image": "/products/mozaltove-spirit.webp",
    "alt": "Mozaltov bottle beside a tumbler on a sunlit table",
    "description": "A blended Scotch whisky presented with a gold-toned label."
  },
  {
    "name": "Golden Dram Café Rum",
    "slug": "golden-dram-cafe-rum",
    "category": "rum",
    "image": "/products/golden-dram.webp",
    "alt": "Golden Dram Café Rum bottle with a burgundy label",
    "description": "Roasted coffee and cocoa give this rum its distinctive profile."
  },
  {
    "name": "Yala Hills London Dry Gin",
    "slug": "yala-hills-london-dry-gin",
    "category": "gin",
    "image": "/products/yala-hills.webp",
    "alt": "Blue Yala Hills London Dry Gin bottle",
    "description": "Juniper and citrus peel feature in this dry gin."
  },
  {
    "name": "Ignis Honey Liquor",
    "slug": "ignis-honey-liquor",
    "category": "liqueurs",
    "image": "/products/ignis-honey.webp",
    "alt": "Amber Ignis Honey bottle with a white label",
    "description": "A honey-led expression with a touch of vanilla."
  },
  {
    "name": "Rancho Reserve Whisky",
    "slug": "rancho-reserve-whisky",
    "category": "whisky",
    "image": "/products/rancho-whiskey.webp",
    "alt": "Rancho Reserve bottle with its presentation carton",
    "description": "A reserve whisky presented in green glass with a matching carton."
  },
  {
    "name": "Kyro Whiskey",
    "slug": "kyro-whiskey",
    "category": "whisky",
    "image": "/products/kyro-whiskey.webp",
    "alt": "Kyro bottle and dark green carton",
    "description": "Orchard fruit and a hint of vanilla lead into a spiced finish."
  },
  {
    "name": "Ellen's Oak Whisky",
    "slug": "ellens-oak-whisky",
    "category": "whisky",
    "image": "/products/ellen-oak.webp",
    "alt": "Ellen’s Oak bottle alongside its cylindrical carton",
    "description": "Winter spice and subtle smoke shape this golden whisky."
  },
  {
    "name": "Rock Fall Superior Grain Whisky",
    "slug": "rock-fall-superior-grain-whisky",
    "category": "whisky",
    "image": "/products/rockfall.webp",
    "alt": "Rectangular Rock Fall whisky bottle with black and gold label",
    "description": "A grain whisky with notes of vanilla and toasted wood."
  },
  {
    "name": "Golden Dram Sugarcane Dark Rum",
    "slug": "golden-dram-sugarcane-dark-rum",
    "category": "rum",
    "image": "/products/golden-darkDram.webp",
    "alt": "Golden Dram dark rum bottle with a black label",
    "description": "A dark rum with molasses and oak spice notes."
  },
  {
    "name": "Jabari Sugarcane White Rum",
    "slug": "jabari-sugarcane-white-rum",
    "category": "rum",
    "image": "/products/jabari.webp",
    "alt": "Clear Jabari white rum bottle with a red and white label",
    "description": "Light cane and citrus notes mark this white rum."
  },
  {
    "name": "Ignis Fire Liqueur (Cinnamon Infused)",
    "slug": "ignis-fire-liqueur-cinnamon-infused",
    "category": "liqueurs",
    "image": "/products/ignis-fire.webp",
    "alt": "Ignis Fire bottle with orange cap and dark label",
    "description": "A cinnamon-led liqueur with a warming finish."
  }
];
export const brand = { logo: "/images/rishaals-logo.webp", email: "hello@rishaals.com", phone: "+919813666999", address: "Plot No. 78/10, Village Bakoli Alipur, New Delhi 110036, India" };
export const enquiryTypes = [
  "Portfolio information",
  "Distribution partnership",
  "Import enquiry",
  "Manufacturing enquiry",
  "Other business enquiry",
];
export const information = {
  "privacy-policy": [
    "Privacy Policy",
    "We use the contact details, company information and message you submit to respond to your business enquiry. When you choose email, your email provider handles the draft and delivery. Age confirmation is stored for your browser session. Contact hello@rishaals.com with questions about your enquiry or personal information.",
  ],
  "terms-and-conditions": [
    "Terms & Conditions",
    "For commercial terms relating to a specific product or market, please contact the trade team.",
  ],
  disclaimer: [
    "Disclaimer",
    "Category imagery is illustrative. Confirm product availability, packaging and market suitability directly with the team.",
  ],
  "responsible-drinking": [
    "Responsible Drinking",
    "This portfolio is intended for adult trade audiences. Follow the legal drinking age in your market. Please drink responsibly.",
  ],
};
export const links = [
  ["About", "/#about"],
  ["Our portfolio", "/#portfolio"],
  ["Manufacturing", "/#manufacturing"],
  ["Partnerships", "/#partnerships"],
];
export function enquiryLink(type, subject = "") {
  return "/?" + new URLSearchParams({ type, subject }) + "#enquiry";
}
