import { brand } from "../data/site";

export default function Brand() {
  return (
    <a href="/" className="brand" aria-label="Rishaal Industries home">
      <span className="brand-crest" aria-hidden="true">
        <img src={brand.logo} width="383" height="202" alt="" />
      </span>
      <span className="brand-name">Rishaal <small>Industries</small></span>
    </a>
  );
}
