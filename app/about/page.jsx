import Image from "next/image";
export const metadata = { title: "Our story", description: "Meet Rishaal Industries and explore its approach to spirits sourcing and trade relationships." };
export default function AboutPage() {
  return (
    <main className="shell pad" id="main">
      <a href="/">← Home</a>
      <article className="split pad">
        <div>
          <p className="eyebrow">About Rishaal Industries</p>
          <h1>Our story</h1>
          <p>Rishaal Industries is an Indian spirits business with a portfolio spanning whisky, rum, gin and liqueurs. Our work connects the identity of each bottle with the practical needs of the people bringing it to market.</p>
          <h2 className="h3">Working with trade partners</h2>
          <p>A sourcing conversation starts with your market. Tell us about your customers, the expressions you are looking for and your packaging requirements. Our team can discuss the range and coordinate the next steps.</p>
          <a className="text-link" href="/portfolio">Browse our portfolio ↗</a>
        </div>
        <Image className="editorial-image" src="/images/manufacturing.webp" width={800} height={620} alt="Illustrative copper distillation vessels and pipework" />
      </article>
    </main>
  );
}
