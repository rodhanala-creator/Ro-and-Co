import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { products } from "@/lib/products";

export function Products() {
  return (
    <section id="products" tabIndex={-1} aria-labelledby="products-heading" className="section-shell products-section">
      <Container>
        <div className="section-grid">
          <p className="eyebrow">04 / BUILT BY RO & CO</p>
          <div>
            <h2 id="products-heading" className="section-title">Products we build<br /><span className="text-olive">ourselves.</span></h2>
            <div className="studio-copy"><p>We make our own software when we see a problem that a small, focused tool could solve.</p></div>
          </div>
        </div>
        <div className="experiments-panel">
          <div className="experiment-mark" aria-hidden="true"><span /><span /><span /></div>
          <div><h3 className="eyebrow">Products & Experiments</h3>
            {products.length === 0 ? <><p className="experiment-title">Studio projects in development.</p><p className="experiment-note">A space for the work taking shape. We&apos;ll share more when there&apos;s something ready to show.</p></> : <ul className="product-list">{products.map((product) => <li key={product.name}><h4>{product.url ? <a className="text-link" href={product.url}>{product.name} <ArrowUpRight size={16} aria-hidden="true" /></a> : product.name}</h4><p>{product.description}</p><p className="eyebrow">{product.status}</p></li>)}</ul>}
          </div>
        </div>
      </Container>
    </section>
  );
}
