import Image from "next/image";
import { notFound } from "next/navigation";
import { categories, enquiryLink, products } from "../../../../data/site";

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, product: p.slug }));
}

async function getProduct(params) {
  const { category, product } = await params;
  const item = products.find((entry) => entry.category === category && entry.slug === product);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }) {
  const item = await getProduct(params);
  return { title: item.name, description: item.description };
}

export default async function ProductPage({ params }) {
  const item = await getProduct(params);
  const category = categories.find((entry) => entry.slug === item.category);
  return (
    <main id="main" className="shell pad">
      <a href={`/portfolio/${category.slug}`}>← {category.name} collection</a>
      <article className="split pad">
        <Image className="product-photo" width={534} height={480} sizes="(max-width: 767px) 90vw, 45vw" src={item.image} alt={item.alt} />
        <div>
          <p className="eyebrow">{category.name}</p>
          <h1>{item.name}</h1>
          <p>{item.description}</p>
          <p>Contact our trade team for current bottle sizes, case configurations and availability in your market.</p>
          <dl>
            {Object.entries(item.facts ?? {}).map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <a className="button red" href={enquiryLink("Portfolio information", item.name)}>
            Enquire about {item.name}
          </a>
        </div>
      </article>
    </main>
  );
}
