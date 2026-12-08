

import { products } from "../data/siteData";
import Icon from "../components/Icon";

export function Breadcrumb({ current }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-white/80">
      <a href="/" className="transition-colors hover:text-white">
        Home
      </a>

      <Icon name="chevron_right" />

      <a href="/products" className="transition-colors hover:text-white">
        Products
      </a>

      {current && (
        <>
          <Icon name="chevron_right" />
          <span className="font-semibold text-white">{current}</span>
        </>
      )}
    </div>
  );
}

export default function Products() {
  return (
    <>
      {/* PAGE HERO */}
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center py-16 sm:min-h-[340px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.91),rgba(20,27,51,.42)),url(/images/production-machinery.jpg)",
        }}
      >
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">
          <span className="text-sm font-bold tracking-[2px] text-white/80">
            GOALCREATOR EQUIPMENT RANGE
          </span>

          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Our Products
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
            Explore our nine production-line categories for disposable hygiene
            products.
          </p>

          <Breadcrumb />
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">

          {/* SECTION HEADING */}
          <div className="mb-10 max-w-3xl">
            <span className="text-sm font-extrabold tracking-[2px] text-[#e31b16]">
              PRODUCT RANGE
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#30394e] sm:text-4xl">
              Production lines designed around your product
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Choose a product below to view its application, brochure-based
              overview and enquiry details.
            </p>
          </div>

          {/* PRODUCT GRID */}
          <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((p, i) => (
              <article
                key={p.slug}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                onClick={() => {
                  window.location.href = `/products/${p.slug}`;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.location.href = `/products/${p.slug}`;
                  }
                }}
                role="link"
                tabIndex={0}
              >
                {/* PRODUCT IMAGE */}
                <a
                  href={`/products/${p.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex h-[230px] w-full items-center justify-center overflow-hidden bg-white p-4 sm:h-[250px]"
                >
                  <img
                    src={p.image}
                    alt={`${p.short} machinery`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-md bg-[#e31b16] px-3 py-1.5 text-xs font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>

                {/* PRODUCT CONTENT */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#e31b16]">
                    {p.category}
                  </span>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-[#30394e] transition-colors group-hover:text-[#303f91]">
                    {p.short}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                    {p.summary}
                  </p>

                  <a
                    href={`/products/${p.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-[#e31b16] pb-1 text-sm font-bold text-[#30394e] transition-colors hover:text-[#e31b16]"
                  >
                    More
                    <Icon name="arrow_forward" />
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

/* =========================================
   PRODUCT DETAIL PAGE
========================================= */

export function ProductDetail({ product }) {
  return (
    <>
      {/* PRODUCT HERO */}
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center py-16 sm:min-h-[340px]"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(20,27,51,.92),rgba(20,27,51,.45)),url(${product.image})`,
        }}
      >
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">
          <span className="text-sm font-bold tracking-[2px] text-white/80">
            PRODUCT DETAILS
          </span>

          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            {product.short}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            {product.summary}
          </p>

          <Breadcrumb current={product.short} />
        </div>
      </section>

      {/* PRODUCT DETAILS CONTENT */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">

          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-14">

            {/* LEFT IMAGE */}
            <div className="flex min-h-[300px] items-center justify-center overflow-hidden bg-transparent sm:min-h-[420px] lg:min-h-[520px]">
              <img
                src={product.image}
                alt={`${product.short} machine`}
                className="h-full max-h-[520px] w-full object-contain"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-col justify-center">
              <span className="text-sm font-extrabold uppercase tracking-wider text-[#e31b16]">
                {product.category}
              </span>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#30394e] sm:text-3xl">
                {product.title}
              </h2>

              <p className="mt-5 text-base leading-8 text-gray-600">
                {product.details}
              </p>

              {/* FEATURES */}
              <h3 className="mt-7 text-xl font-bold text-[#30394e]">
                Key Features
              </h3>

              <ul className="mt-4 space-y-4">
                {product.features.map((x) => (
                  <li
                    key={x}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-700 sm:text-base"
                  >
                    <Icon
                      name="check_circle"
                      className="mt-1 shrink-0 text-xl text-[#e31b16]"
                    />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              {/* APPLICATION */}
              <div className="mt-7 grid grid-cols-1 gap-2 border-t border-gray-200 pt-5 sm:grid-cols-[130px_1fr]">
                <b className="text-sm font-bold text-[#30394e]">
                  Application
                </b>

                <span className="text-sm leading-7 text-gray-600">
                  {product.applications}
                </span>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#e31b16] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#303f91]"
                  href={`/contact?product=${encodeURIComponent(product.short)}`}
                >
                  Enquire Now
                  <Icon name="arrow_forward" />
                </a>

                <a
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#303f91] px-6 py-3 text-sm font-bold text-[#303f91] transition-colors hover:bg-[#303f91] hover:text-white"
                  href="/products"
                >
                  All Products
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="bg-gray-50 py-14 sm:py-20">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">

          <div className="mb-8">
            <span className="text-sm font-extrabold tracking-[2px] text-[#e31b16]">
              EXPLORE MORE
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#30394e]">
              Other Production Lines
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((p) => p.slug !== product.slug)
              .slice(0, 3)
              .map((p) => (
                <a
                  href={`/products/${p.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-lg"
                  key={p.slug}
                >
                  <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden bg-white">
                    <img
                      src={p.image}
                      alt={p.short}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <span className="flex-1 text-sm font-bold leading-6 text-[#30394e] group-hover:text-[#e31b16]">
                    {p.short}
                  </span>

                  <Icon
                    name="arrow_forward"
                    className="shrink-0 text-[#e31b16]"
                  />
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}









// import { products } from "../data/siteData";
// import Icon from "../components/Icon";
// export function Breadcrumb({ current }) {
//   return (
//     <div className="crumb">
//       <a href="/">Home</a>
//       <Icon name="chevron_right" />
//       <a href="/products">Products</a>
//       {current && (
//         <>
//           <Icon name="chevron_right" />
//           <span>{current}</span>
//         </>
//       )}
//     </div>
//   );
// }
// export default function Products() {
//   return (
//     <>
//       <section
//         className="page-hero"
//         style={{
//           backgroundImage:
//             "linear-gradient(90deg,rgba(20,27,51,.91),rgba(20,27,51,.42)),url(/images/production-machinery.jpg)",
//         }}
//       >
//         <div className="wrap">
//           <span className="eyebrow">GOALCREATOR EQUIPMENT RANGE</span>
//           <h1>Our Products</h1>
//           <p>
//             Explore our nine production-line categories for disposable hygiene
//             products.
//           </p>
//           <Breadcrumb />
//         </div>
//       </section>
//       <section className="section">
//         <div className="wrap">
//           <div className="section-heading">
//             <span className="eyebrow orange">PRODUCT RANGE</span>
//             <h2>Production lines designed around your product</h2>
//             <p>
//               Choose a product below to view its application, brochure-based
//               overview and enquiry details.
//             </p>
//           </div>
//           <div className="product-grid product-grid-wide">
//             {products.map((p, i) => (
//               <article
//                 className="product-card product-card-detail clickable-product"
//                 key={p.slug}
//                 role="link"
//                 tabIndex={0}
//                 onClick={() => (window.location.href = `/products/${p.slug}`)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     window.location.href = `/products/${p.slug}`;
//                   }
//                 }}
//               >
//                 <a className="product-image-link" href={`/products/${p.slug}`}>
//                   <img src={p.image} alt={`${p.short} machinery`} />
//                   <span className="image-count">0{i + 1}</span>
//                 </a>
//                 <div className="product-card-body">
//                   <span className="product-category">{p.category}</span>
//                   <h3>{p.short}</h3>
//                   <p>{p.summary}</p>
//                   <a className="more-link" href={`/products/${p.slug}`}>
//                     More <Icon name="arrow_forward" />
//                   </a>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
// export function ProductDetail({ product }) {
//   return (
//     <>
//       <section
//         className="page-hero"
//         style={{
//           backgroundImage: `linear-gradient(90deg,rgba(20,27,51,.92),rgba(20,27,51,.45)),url(${product.image})`,
//         }}
//       >
//         <div className="wrap">
//           <span className="eyebrow">PRODUCT DETAILS</span>
//           <h1>{product.short}</h1>
//           <p>{product.summary}</p>
//           <Breadcrumb current={product.short} />
//         </div>
//       </section>
//       <section className="section">
//         <div className="wrap product-detail-layout">
//           <div className="product-detail-image">
//             <img src={product.image} alt={`${product.short} machine`} />
//             <span>GOALCREATOR PRODUCTION LINE</span>
//           </div>
//           <div className="product-detail-copy">
//             <span className="eyebrow orange">{product.category}</span>
//             <h2>{product.title}</h2>
//             <p>{product.details}</p>
//             <h3>Key features</h3>
//             <ul className="feature-list">
//               {product.features.map((x) => (
//                 <li key={x}>
//                   <Icon name="check_circle" />
//                   {x}
//                 </li>
//               ))}
//             </ul>
//             <div className="detail-info">
//               <b>Application</b>
//               <span>{product.applications}</span>
//             </div>
//             <div className="detail-actions">
//               <a
//                 className="btn btn-primary"
//                 href={`/contact?product=${encodeURIComponent(product.short)}`}
//               >
//                 Enquire Now <Icon name="arrow_forward" />
//               </a>
//               <a className="btn btn-outline" href="/products">
//                 All Products
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//       <section className="section soft">
//         <div className="wrap">
//           <div className="section-heading">
//             <span className="eyebrow orange">EXPLORE MORE</span>
//             <h2>Other production lines</h2>
//           </div>
//           <div className="related-products">
//             {products
//               .filter((p) => p.slug !== product.slug)
//               .slice(0, 3)
//               .map((p) => (
//                 <a
//                   href={`/products/${p.slug}`}
//                   className="related-card"
//                   key={p.slug}
//                 >
//                   <img src={p.image} alt="" />
//                   <span>{p.short}</span>
//                   <Icon name="arrow_forward" />
//                 </a>
//               ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
