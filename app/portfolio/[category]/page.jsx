import { notFound } from "next/navigation";
import Image from "next/image";
import { categories } from "../../../data/site";
import { Collection } from "../../../components/Portfolio";
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}
async function getCategory(params) {
  const { category } = await params;
  const item = categories.find((c) => c.slug === category);
  if (!item) notFound();
  return item;
}
export async function generateMetadata({ params }) {
  const c = await getCategory(params);
  return { title: c.name + " portfolio", description: c.description };
}
export default async function Page({ params }) {
  const c = await getCategory(params);
  return (
    <main id="main" className="shell pad">
      <a href="/#portfolio">← Our portfolio</a>
      <div className="split pad">
        <div>
          <p className="eyebrow">Spirits portfolio</p>
          <h1>{c.name}</h1>
          <p>{c.description}</p>
        </div>
        <Image
          className="editorial-image"
          width={700}
          height={460}
          src={"/images/" + c.slug + ".webp"}
          alt={c.alt}
        />
      </div>
      <h2>Our {c.name.toLowerCase()} collection</h2>
      <Collection category={c} />
    </main>
  );
}
