import Image from "next/image";
import { categories, products, enquiryLink } from "../data/site";
export function Categories() {
  return (
    <div className="category-grid">
      {categories.map((c) => (
        <article key={c.slug}>
          <a href={"/portfolio/" + c.slug} className="category-link">
            <div className="frame">
              <Image
                width={700}
                height={550}
                sizes="(max-width:600px) 94vw, (max-width:980px) 46vw, 23vw"
                src={"/images/" + c.slug + ".webp"}
                alt={c.alt}
              />
            </div>
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <span className="text-link">Explore {c.name} ↗</span>
          </a>
        </article>
      ))}
    </div>
  );
}
export function Collection({ category, featured = false }) {
  const items = products.filter(
    (p) => !category || p.category === category.slug,
  );
  if (!items.length)
    return (
      <div className="catalogue">
        <p>
          For the current{" "}
          {category
            ? category.name.toLowerCase() + " selection"
            : "product catalogue"}
          , packaging details and availability in your market, contact our trade
          team.
        </p>
        <a
          className="button red"
          href={enquiryLink(
            "Portfolio information",
            category?.name || "Signature collections",
          )}
        >
          Request the catalogue ↗
        </a>
      </div>
    );
  return (
    <div className="category-grid">
      {(featured ? items.slice(0, 4) : items).map((p) => (
        <article key={p.slug}>
          <a className="product-card" href={`/portfolio/${p.category}/${p.slug}`}>
            <Image className="product-photo" width={534} height={480} sizes="(max-width:600px) 90vw, (max-width:980px) 44vw, 22vw" src={p.image} alt={p.alt} />
            <p className="eyebrow">{p.category}</p>
            <h3>{p.name}</h3>
            <span className="text-link">Product details ↗</span>
          </a>
        </article>
      ))}
    </div>
  );
}
