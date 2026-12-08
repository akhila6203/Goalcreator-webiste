import { products } from "../data/siteData";
import Icon from "../components/Icon";
export function Breadcrumb({ current }) {
  return (
    <div className="crumb">
      <a href="/">Home</a>
      <Icon name="chevron_right" />
      <a href="/products">Products</a>
      {current && (
        <>
          <Icon name="chevron_right" />
          <span>{current}</span>
        </>
      )}
    </div>
  );
}
export default function Products() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.91),rgba(20,27,51,.42)),url(/images/production-machinery.jpg)",
        }}
      >
        <div className="wrap">
          <span className="eyebrow">GOALCREATOR EQUIPMENT RANGE</span>
          <h1>Our Products</h1>
          <p>
            Explore our nine production-line categories for disposable hygiene
            products.
          </p>
          <Breadcrumb />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">PRODUCT RANGE</span>
            <h2>Production lines designed around your product</h2>
            <p>
              Choose a product below to view its application, brochure-based
              overview and enquiry details.
            </p>
          </div>
          <div className="product-grid product-grid-wide">
            {products.map((p, i) => (
              <article
                className="product-card product-card-detail clickable-product"
                key={p.slug}
                role="link"
                tabIndex={0}
                onClick={() => (window.location.href = `/products/${p.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.location.href = `/products/${p.slug}`;
                  }
                }}
              >
                <a className="product-image-link" href={`/products/${p.slug}`}>
                  <img src={p.image} alt={`${p.short} machinery`} />
                  <span className="image-count">0{i + 1}</span>
                </a>
                <div className="product-card-body">
                  <span className="product-category">{p.category}</span>
                  <h3>{p.short}</h3>
                  <p>{p.summary}</p>
                  <a className="more-link" href={`/products/${p.slug}`}>
                    More <Icon name="arrow_forward" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function ProductDetail({ product }) {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(20,27,51,.92),rgba(20,27,51,.45)),url(${product.image})`,
        }}
      >
        <div className="wrap">
          <span className="eyebrow">PRODUCT DETAILS</span>
          <h1>{product.short}</h1>
          <p>{product.summary}</p>
          <Breadcrumb current={product.short} />
        </div>
      </section>
      <section className="section">
        <div className="wrap product-detail-layout">
          <div className="product-detail-image">
            <img src={product.image} alt={`${product.short} machine`} />
            <span>GOALCREATOR PRODUCTION LINE</span>
          </div>
          <div className="product-detail-copy">
            <span className="eyebrow orange">{product.category}</span>
            <h2>{product.title}</h2>
            <p>{product.details}</p>
            <h3>Key features</h3>
            <ul className="feature-list">
              {product.features.map((x) => (
                <li key={x}>
                  <Icon name="check_circle" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="detail-info">
              <b>Application</b>
              <span>{product.applications}</span>
            </div>
            <div className="detail-actions">
              <a
                className="btn btn-primary"
                href={`/contact?product=${encodeURIComponent(product.short)}`}
              >
                Enquire Now <Icon name="arrow_forward" />
              </a>
              <a className="btn btn-outline" href="/products">
                All Products
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">EXPLORE MORE</span>
            <h2>Other production lines</h2>
          </div>
          <div className="related-products">
            {products
              .filter((p) => p.slug !== product.slug)
              .slice(0, 3)
              .map((p) => (
                <a
                  href={`/products/${p.slug}`}
                  className="related-card"
                  key={p.slug}
                >
                  <img src={p.image} alt="" />
                  <span>{p.short}</span>
                  <Icon name="arrow_forward" />
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
