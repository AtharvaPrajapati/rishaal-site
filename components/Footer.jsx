import Brand from "./Brand";
import { brand, categories, information, links } from "../data/site";
export default function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Spirits portfolio, manufacturing and business partnerships.</p>
          </div>
          <div>
            <h2>Company</h2>
            <a href="/">Home</a>
            {links.map(([l, u]) => (
              <a key={u} href={u}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <h2>Portfolio</h2>
            {categories.map((c) => (
              <a key={c.slug} href={"/portfolio/" + c.slug}>
                {c.name}
              </a>
            ))}
          </div>
          <div>
            <h2>Contact</h2>
            <a href="/#enquiry">Business enquiry ↗</a>
            {brand.email && <a href={"mailto:" + brand.email}>{brand.email}</a>}
            {brand.phone && <a href={"tel:" + brand.phone}>{brand.phone}</a>}
            {brand.address && <address>{brand.address}</address>}
          </div>
        </div>
        <div className="fine">
          {Object.entries(information).map(([k, [v]]) => (
            <a href={"/information/" + k} key={k}>
              {v}
            </a>
          ))}
        </div>
        <small>For adult trade audiences. Please drink responsibly.</small>
      </div>
    </footer>
  );
}
