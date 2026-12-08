
import Icon from "./Icon";
import { contacts, products, quickLinks } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="w-full bg-[#30343d] text-white">

      {/* FOOTER MAIN CONTENT */}

      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:py-16">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[30%_18%_30%_22%] lg:gap-0">

          {/* 1. ABOUT - 30% */}

          <div className="min-w-0 lg:pr-8">

            <a
              href="/"
              aria-label="Goalcreator Home"
              className="mb-5 inline-flex"
            >
              <img
                src="/images/goalcreator-logo.jpg"
                alt="Goalcreator Logo"
                className="h-[200px] w-[260px] rounded-md  bg-white object-contain p-2"
              />
            </a>

            <h3 className="mb-4 text-[18px] font-bold text-white">
              About Us
            </h3>

            <p className="text-[15px] leading-7 text-gray-300">
              Goalcreator specializes in machinery design and manufacturing
              for disposable hygiene and healthcare product applications.
              We focus on innovative technology, reliable production
              solutions and customer satisfaction.
            </p>

            {/* <a
              href="/about"
              className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#f0a23b] transition hover:text-white"
            >
              Read More
              <Icon name="arrow_forward" />
            </a> */}

          </div>

          {/* 2. QUICK LINKS - 18% */}

          <div className="min-w-0 lg:px-4">

            <h3 className="mb-6 border-b border-[#e63e24] pb-3 text-[18px] font-bold text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">

              {quickLinks.map(([title, url]) => (
                <a
                  href={url}
                  key={title}
                  className="flex items-center gap-2 text-[15px] text-gray-300 transition hover:translate-x-1 hover:text-[#dd3e35]"
                >
                  <Icon
                    name="chevron_right"
                    className="text-[18px] text-[#ef4629]"
                  />
                  {title}
                </a>
              ))}

            </div>

          </div>

          {/* 3. PRODUCTS - 30% */}

          <div className="min-w-0 lg:px-6">

            <h3 className="mb-6 border-b border-[#db452a] pb-3 text-[18px] font-bold text-white">
              Our Products
            </h3>

            <div className="flex flex-col gap-4">

              {products.slice(0, 8).map((product, index) => (
                <a
                  href={`/products/${product.slug}`}
                  key={product.slug}
                  className="group flex items-start gap-3 text-[15px] leading-6 text-gray-300 transition hover:text-[#e23529]"
                >
                  <span className="shrink-0 text-[14px] font-bold text-[#e73a1c]">
                    {String(index + 1).padStart(2, "0")}.
                  </span>

                  <span className="transition group-hover:translate-x-1">
                    {product.short}
                  </span>

                </a>
              ))}

            </div>

            <a
              href="/products"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-[#e23513] transition hover:text-white"
            >
              View All Products
              <Icon name="arrow_forward" />
            </a>

          </div>

          {/* 4. CONTACT US - 22% */}

          <div className="min-w-0 lg:pl-5">

            <h3 className="mb-6 border-b border-[#f02c2c] pb-3 text-[18px] font-bold text-white">
              Contact Us
            </h3>

            <ul className="flex flex-col gap-5">

              {/* CHINA ADDRESS */}

              <li className="flex items-start gap-3">

                <Icon
                  name="location_on"
                  className="mt-1 shrink-0 text-[21px] text-[#e8160f]"
                />

                <span className="break-words text-[15px] leading-6 text-gray-300">
                  {contacts.address}
                </span>

              </li>

              {/* CHINA PHONE */}

              <li className="flex items-center gap-3">

                <Icon
                  name="call"
                  className="shrink-0 text-[21px] text-[#e31f0d]"
                />

                <a
                  href="tel:+8615553172851"
                  className="text-[15px] text-gray-300 transition hover:text-[#ee401e]"
                >
                  {contacts.chinaPhone}
                </a>

              </li>

              {/* INDIA ADDRESS */}

              <li className="flex items-start gap-3">

                <Icon
                  name="location_on"
                  className="mt-1 shrink-0 text-[21px] text-[#e62323]"
                />

                <span className="break-words text-[15px] leading-6 text-gray-300">
                  {contacts.indiaAddress}
                </span>

              </li>

              {/* INDIA PHONE */}

              <li className="flex items-center gap-3">

                <Icon
                  name="call"
                  className="shrink-0 text-[21px] text-[#ed4a31]"
                />

                <a
                  href="tel:+918882203789"
                  className="text-[15px] text-gray-300 transition hover:text-[#eb332a]"
                >
                  {contacts.indiaPhone}
                </a>

              </li>

              {/* EMAIL */}

              <li className="flex items-start gap-3">

                <Icon
                  name="mail"
                  className="mt-1 shrink-0 text-[21px] text-[#f62c2c]"
                />

                <a
                  href={`mailto:${contacts.email}`}
                  className="break-all text-[15px] leading-6 text-gray-300 transition hover:text-[#e23a18]"
                >
                  {contacts.email}
                </a>

              </li>

            </ul>

          </div>

        </div>

      </div>

      {/* FOOTER BOTTOM */}

      <div className="border-t border-gray-600 bg-[#262a32]">

        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:px-8 md:flex-row md:text-left">

          <p className="text-[14px] leading-6 text-gray-400">
            © {new Date().getFullYear()} Goalcreator. All rights reserved.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-gray-300 transition hover:text-[#ee6452]"
          >
            Back to Top
            <Icon name="arrow_upward" />
          </a>

        </div>

      </div>

    </footer>
  );
}













// import Icon from "./Icon";
// import { contacts, products, quickLinks } from "../data/siteData";
// export default function Footer() {
//   return (
//     <footer className="footer">
//       <div className="wrap footer-grid">
//         <div className="footer-brand">
//           <a href="/" aria-label="Goalcreator home">
//             <img src="/images/goalcreator-logo.jpg" alt="Goalcreator logo" />
//           </a>
//           <p>
//             Machinery design and manufacturing for disposable hygiene and
//             healthcare product applications.
//           </p>
//         </div>
//         <div>
//           <h3>Quick Links</h3>
//           <div className="footer-links">
//             {quickLinks.map(([t, u]) => (
//               <a href={u} key={t}>
//                 {t}
//               </a>
//             ))}
//           </div>
//         </div>
//         <div>
//           <h3>Products</h3>
//           <div className="footer-links">
//             {products.map((p) => (
//               <a href={`/products/${p.slug}`} key={p.slug}>
//                 {p.short}
//               </a>
//             ))}
//           </div>
//           <a className="footer-all" href="/products">
//             View all products <Icon name="arrow_forward" />
//           </a>
//         </div>
//         <div>
//           <h3>Contact Us</h3>
//           <ul className="contact-list">
//             <li>
//               <Icon name="location_on" />
//               <span>{contacts.address}</span>
//             </li>
//             <li>
//               <Icon name="call" />
//               <a href="tel:+8615553172851">{contacts.chinaPhone}</a>
//             </li>
//             <li>
//               <Icon name="location_on" />
//               <span>{contacts.indiaAddress}</span>
//             </li>
//             <li>
//               <Icon name="call" />
//               <a href="tel:+918882203789">{contacts.indiaPhone}</a>
//             </li>
//             <li>
//               <Icon name="mail" />
//               <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
//             </li>
//           </ul>
//           <a
//             className="footer-wa"
//             href="https://wa.me/918882203789"
//             target="_blank"
//             rel="noreferrer"
//           >
//             <Icon name="chat" /> WhatsApp us
//           </a>
//         </div>
//       </div>
//       <div className="footer-bottom">
//         <div className="wrap">
//           <span>
//             © {new Date().getFullYear()} Goalcreator. All rights reserved.
//           </span>
//           <a href="#top">Back to top ↑</a>
//         </div>
//       </div>
//     </footer>
//   );
// }
