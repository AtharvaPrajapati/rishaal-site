import { notFound } from "next/navigation";
import { information } from "../../../data/site";
export function generateStaticParams() {
  return Object.keys(information).map((slug) => ({ slug }));
}
async function entry(params) {
  const { slug } = await params;
  if (!Object.hasOwn(information, slug)) notFound();
  return information[slug];
}
export async function generateMetadata({ params }) {
  return { title: (await entry(params))[0] };
}
export default async function Page({ params }) {
  const [title, copy] = await entry(params);
  return (
    <main id="main" className="shell pad prose">
      <a href="/">← Home</a>
      <h1>{title}</h1>
      <p>{copy}</p>
      <a href="/#enquiry">Business enquiries ↗</a>
    </main>
  );
}
