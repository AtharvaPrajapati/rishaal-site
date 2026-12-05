import { Categories, Collection } from "../../components/Portfolio";
export const metadata = { title: "Spirits portfolio", description: "Browse Rishaal’s whisky, rum, gin and liqueur catalogue by category or individual bottle." };
export default function PortfolioPage() {
  return (
    <main id="main" className="shell pad">
      <a href="/">← Home</a>
      <p className="eyebrow mt-5">Rishaal Industries</p>
      <h1>Our spirits portfolio</h1>
      <h2 className="h3 mt-5">Browse by category</h2>
      <Categories />
      <section id="collection" className="pad">
        <h2>Signature collections</h2>
        <Collection />
      </section>
    </main>
  );
}
