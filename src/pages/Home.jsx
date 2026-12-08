
import { useState } from "react";
import Icon from "../components/Icon";
import { products } from "../data/siteData";

const slides = [
  {
    image: "/images/production-machinery.jpg",
    tag: "ENGINEERING THE FUTURE",
    title: "Machinery solutions for a better tomorrow",
    text: "Explore equipment solutions for disposable hygiene, healthcare and personal-care manufacturing.",
  },
  {
    image: "/images/catalog/machine-01.jpg",
    tag: "SMART PRODUCTION",
    title: "Designed around your production needs",
    text: "Discover our machinery range and discuss a solution for your manufacturing requirements.",
  },
  {
    image: "/images/catalog/machine-03.jpg",
    tag: "GLOBAL PARTNERSHIPS",
    title: "Building connections across markets",
    text: "Working towards reliable service and long-term customer relationships.",
  },
];

const applications = [
  {
    number: "01",
    title: "Baby Care",
    text: "Equipment solutions for baby hygiene product manufacturing.",
    icon: "child-care",
  },
  {
    number: "02",
    title: "Adult Care",
    text: "Machinery solutions for adult hygiene product production.",
    icon: "health-and-safety",
  },
  {
    number: "03",
    title: "Feminine Care",
    text: "Production equipment for feminine hygiene applications.",
    icon: "favorite",
  },
  {
    number: "04",
    title: "Pet Care",
    text: "Manufacturing solutions for pet hygiene products.",
    icon: "pets",
  },
  {
    number: "05",
    title: "Medical Care",
    text: "Equipment for disposable medical and healthcare products.",
    icon: "medical-services",
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const s = slides[active];

  const move = (n) => {
    setActive((current) => (current + n + slides.length) % slides.length);
  };

  const featuredProducts = products.slice(0, 4);

  const handleContactSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const query = new URLSearchParams(formData).toString();

    window.location.href = `/contact?${query}`;
  };

  return (
    <>
      {/* ================= HERO SLIDER ================= */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(18,25,48,.90),rgba(18,25,48,.48)),url(${s.image})`,
        }}
      >
        <div
          className="wrap hero-inner"
          style={{ gridTemplateColumns: "1fr" }}
        >
          <div className="hero-copy" style={{ maxWidth: "760px" }}>
            <span className="eyebrow">{s.tag}</span>

            <h1>{s.title}</h1>

            <p>{s.text}</p>

            <div className="hero-actions">
              <a className="btn btn-red" href="/products">
                Explore Products
                <Icon name="arrow_forward" />
              </a>

              <a className="btn btn-outline" href="/contact">
                Talk to our team
              </a>
            </div>
          </div>
        </div>

        {/* Slider Arrows */}
        <button
          className="slider-arrow prev"
          onClick={() => move(-1)}
          aria-label="Previous slide"
          type="button"
        >
          <Icon name="chevron_left" />
        </button>

        <button
          className="slider-arrow next"
          onClick={() => move(1)}
          aria-label="Next slide"
          type="button"
        >
          <Icon name="chevron_right" />
        </button>

        {/* Slider Dots */}
        <div className="slider-dots">
          {slides.map((x, i) => (
            <button
              key={x.title}
              type="button"
              onClick={() => setActive(i)}
              className={active === i ? "selected" : ""}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="section about-preview">
        <div className="wrap split">
          <div className="about-image">
            <img
              src="/images/company-profile-reference.jpg"
              alt="Goalcreator company profile"
            />

            <div className="image-note">
              <b>2017</b>
              <span>Business established</span>
            </div>
          </div>

          <div className="section-copy">
            <span className="eyebrow orange">
              ABOUT GOALCREATOR
            </span>

            <h2>
              Engineering solutions for a changing hygiene industry
            </h2>

            <p>
              Quanzhou Goalcreator Machine Manufacturing Co., Ltd.
              is based in Anhai Town, Quanzhou, Fujian Province,
              China. The company focuses on designing and
              manufacturing equipment for disposable healthcare
              and hygiene product applications.
            </p>

            <p>
              With an emphasis on innovation, customer satisfaction
              and tailored equipment solutions, Goalcreator aims
              to support manufacturers across international markets.
            </p>

            <a className="text-link" href="/about">
              Discover our company
              <Icon name="arrow_forward" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= PRODUCT RANGE ================= */}
      {/* <section className="section products-section">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">
              OUR PRODUCT RANGE
            </span>

            <h2>Our production-line range</h2>

            <p>
              Explore our machinery solutions designed for
              different disposable hygiene and healthcare
              product manufacturing requirements.
            </p>
          </div>

          
          <div className="product-grid">
            {featuredProducts.map((p, i) => (
              <article
                className="product-card product-card-detail clickable-product"
                key={p.slug}
                role="link"
                tabIndex={0}
                onClick={() =>
                  (window.location.href = `/products/${p.slug}`)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.location.href = `/products/${p.slug}`;
                  }
                }}
              >
                <a
                  className="product-image-link"
                  href={`/products/${p.slug}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <img src={p.image} alt={p.short} />

                  <span className="image-count">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>

                <div className="product-card-body">
                  <span className="product-category">
                    {p.category}
                  </span>

                  <h3>{p.short}</h3>

                  <p>{p.summary}</p>

                  <a
                    className="more-link"
                    href={`/products/${p.slug}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Details
                    <Icon name="arrow_forward" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="center">
            <a className="btn btn-blue" href="/products">
              View All Products
              <Icon name="arrow_forward" />
            </a>
          </div>
        </div>
      </section> */}

{/* ================= PRODUCT RANGE ================= */}
<section className="bg-white py-16 sm:py-20">
  <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">

    {/* SECTION HEADING */}
    <div className="mb-10 max-w-3xl">
      <span className="text-sm font-extrabold tracking-[2px] text-[#e31b16]">
        OUR PRODUCT RANGE
      </span>

      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#30394e] sm:text-4xl">
        Our production-line range
      </h2>

      <p className="mt-4 text-base leading-7 text-gray-600">
        Explore our machinery solutions designed for different disposable
        hygiene and healthcare product manufacturing requirements.
      </p>
    </div>

    {/* PRODUCT CARDS */}
    <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 xl:grid-cols-4">

      {featuredProducts.map((p, i) => (
        <article
          key={p.slug}
          className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >

          {/* IMAGE AREA - FIXED HEIGHT */}
          <a
            href={`/products/${p.slug}`}
            className="relative flex h-[210px] w-full shrink-0 items-center justify-center overflow-hidden bg-[#f8f9fb] p-4 sm:h-[220px]"
          >
            <img
              src={p.image}
              alt={`${p.short} machinery`}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />

            <span className="absolute left-3 top-3 rounded-md bg-[#e31b16] px-3 py-1.5 text-xs font-bold text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
          </a>

          {/* CARD CONTENT */}
          <div className="flex flex-1 flex-col p-5">

            <span className="min-h-[32px] text-[11px] font-extrabold uppercase leading-5 tracking-wider text-[#e31b16]">
              {p.category}
            </span>

            <h3 className="mt-2 min-h-[72px] text-lg font-extrabold leading-6 text-[#30394e] transition-colors group-hover:text-[#303f91]">
              {p.short}
            </h3>

            <p className="mt-3 line-clamp-3 min-h-[72px] text-sm leading-6 text-gray-600">
              {p.summary}
            </p>

            {/* VIEW DETAILS */}
            <a
              href={`/products/${p.slug}`}
              className="mt-auto inline-flex w-fit items-center gap-2 border-b-2 border-[#e31b16] pt-5 pb-1 text-sm font-bold text-[#30394e] transition-colors hover:text-[#e31b16]"
            >
              View Details
              <Icon name="arrow_forward" />
            </a>

          </div>
        </article>
      ))}

    </div>

    {/* VIEW ALL BUTTON */}
    <div className="mt-10 flex justify-center">
      <a
        className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg bg-[#303f91] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#e31b16]"
        href="/products"
      >
        View All Products
        <Icon name="arrow_forward" />
      </a>
    </div>

  </div>
</section>


      {/* ================= APPLICATIONS ================= */}
      <section className="section bg-[#f5f6fa]">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">
              OUR APPLICATIONS
            </span>

            <h2>Solutions across hygiene and healthcare</h2>

            <p>
              Our machinery range supports different segments
              of the disposable hygiene and healthcare industry.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((item) => (
              <div
                key={item.number}
                className="group rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-widest text-[#e31b16]">
                    {item.number}
                  </span>

                  <span className="text-2xl text-[#172b55]">
                    {item.icon === "favorite"
                      ? "♡"
                      : item.icon === "pets"
                      ? "♧"
                      : item.icon === "child-care"
                      ? "✦"
                      : item.icon === "medical-services"
                      ? "+"
                      : "✚"}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#202b43] transition group-hover:text-[#e31b16]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR APPROACH ================= */}
      <section className="capability">
        <div className="wrap capability-inner">
          <div>
            <span className="eyebrow">OUR APPROACH</span>

            <h2>
              Revolutionize your production with cutting-edge equipment
            </h2>

            <p>
              We aim to provide tailored equipment solutions,
              responsive service and a strong focus on customer
              satisfaction. Our approach is built around
              understanding production needs and supporting
              long-term business relationships.
            </p>

            <a className="btn btn-red" href="/contact">
              Get in touch
              <Icon name="arrow_forward" />
            </a>
          </div>

          <img
            src="/images/production-machinery.jpg"
            alt="Goalcreator production machinery"
          />
        </div>
      </section>

      {/* ================= MANUFACTURING JOURNEY ================= */}
      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">
              OUR JOURNEY
            </span>

            <h2>Growing through experience and innovation</h2>

            <p>
              Our journey reflects the development of business
              experience and our expansion into hygiene machinery
              manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="text-3xl font-extrabold text-[#e31b16]">
                2017
              </span>

              <h3 className="mt-3 text-lg font-extrabold text-[#202b43]">
                Business Development
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Jinan Delight Cotton Products was established.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="text-3xl font-extrabold text-[#e31b16]">
                2018
              </span>

              <h3 className="mt-3 text-lg font-extrabold text-[#202b43]">
                Hygiene Industry
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Expanded into the hygiene products industry.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="text-3xl font-extrabold text-[#e31b16]">
                2023
              </span>

              <h3 className="mt-3 text-lg font-extrabold text-[#202b43]">
                Machinery Manufacturing
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Began manufacturing machinery for hygiene products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPANY STATISTICS ================= */}
      <section className="section bg-[#f5f6fa]">
        <div className="wrap">
          <div className="stats-grid">
            <div>
              <b>2017</b>
              <span>Business established</span>
            </div>

            <div>
              <b>2023</b>
              <span>Machinery manufacturing began</span>
            </div>

            <div>
              <b>9</b>
              <span>Production-line categories</span>
            </div>

            <div>
              <b>Global</b>
              <span>International business focus</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="section">
        <div className="wrap">
          <div className="grid items-start gap-12 lg:grid-cols-2">

            {/* Contact Information */}
            <div className="section-copy">
              <span className="eyebrow orange">
                CONTACT US
              </span>

              <h2>
                Let's discuss your manufacturing requirements
              </h2>

              <p>
                Looking for machinery solutions for your
                production requirements? Share your details
                with us. Our team can understand your needs
                and discuss suitable equipment solutions.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 font-bold text-[#e31b16]">
                    <Icon name="location_on" />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#202b43]">
                      Our Location
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Anhai Town, Quanzhou City,
                      Fujian Province, China.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 font-bold text-[#e31b16]">
                    <Icon name="business" />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#202b43]">
                      Company
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Quanzhou Goalcreator Machine
                      Manufacturing Co., Ltd.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
              <h3 className="text-2xl font-extrabold text-[#202b43]">
                Send an Inquiry
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fill in your details and tell us about your
                requirements.
              </p>

              <form
                className="mt-7 space-y-5"
                onSubmit={handleContactSubmit}
              >
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#e31b16] focus:ring-2 focus:ring-red-100"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      required
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#e31b16] focus:ring-2 focus:ring-red-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#e31b16] focus:ring-2 focus:ring-red-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Product Requirement
                  </label>

                  <select
                    name="product"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#e31b16] focus:ring-2 focus:ring-red-100"
                  >
                    <option value="" disabled>
                      Select a product category
                    </option>

                    {products.map((p) => (
                      <option key={p.slug} value={p.short}>
                        {p.short}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Tell us about your manufacturing requirements..."
                    required
                    className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#e31b16] focus:ring-2 focus:ring-red-100"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#e31b16] px-6 py-4 font-bold text-white transition hover:bg-[#172b55]"
                >
                  Submit Inquiry
                  <Icon name="arrow_forward" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}











// import { useState } from "react";
// import Icon from "../components/Icon";
// import { products } from "../data/siteData";
// const slides = [
//   {
//     image: "/images/production-machinery.jpg",
//     tag: "ENGINEERING THE FUTURE",
//     title: "Machinery solutions for a better tomorrow",
//     text: "Explore equipment solutions for disposable hygiene, healthcare and personal-care manufacturing.",
//   },
//   {
//     image: "/images/catalog/machine-01.jpg",
//     tag: "SMART PRODUCTION",
//     title: "Designed around your production needs",
//     text: "Discover our machinery range and discuss a solution for your manufacturing requirements.",
//   },
//   {
//     image: "/images/catalog/machine-03.jpg",
//     tag: "GLOBAL PARTNERSHIPS",
//     title: "Building connections across markets",
//     text: "Working towards reliable service and long-term customer relationships.",
//   },
// ];
// export default function Home() {
//   const [active, setActive] = useState(0),
//     s = slides[active];
//   const move = (n) => setActive((active + n + slides.length) % slides.length);
//   return (
//     <>
//       <section
//         className="hero"
//         style={{
//           backgroundImage: `linear-gradient(90deg,rgba(18,25,48,.88),rgba(18,25,48,.45)),url(${s.image})`,
//         }}
//       >
//         <div className="wrap hero-inner">
//           <div className="hero-copy">
//             <span className="eyebrow">{s.tag}</span>
//             <h1>{s.title}</h1>
//             <p>{s.text}</p>
//             <div className="hero-actions">
//               <a className="btn btn-red" href="/products">
//                 Explore Products <Icon name="arrow_forward" />
//               </a>
//               <a className="btn btn-outline" href="/contact">
//                 Talk to our team
//               </a>
//             </div>
//           </div>
//           <div className="hero-feature">
//             <img src={s.image} alt="Goalcreator machinery" />
//             <div className="feature-caption">
//               <span>GOALCREATOR</span>
//               <strong>Manufacturing equipment</strong>
//               <small>Innovation · Quality · Service</small>
//             </div>
//           </div>
//         </div>
//         <button
//           className="slider-arrow prev"
//           onClick={() => move(-1)}
//           aria-label="Previous slide"
//         >
//           <Icon name="chevron_left" />
//         </button>
//         <button
//           className="slider-arrow next"
//           onClick={() => move(1)}
//           aria-label="Next slide"
//         >
//           <Icon name="chevron_right" />
//         </button>
//         <div className="slider-dots">
//           {slides.map((x, i) => (
//             <button
//               key={x.title}
//               onClick={() => setActive(i)}
//               className={active === i ? "selected" : ""}
//               aria-label={`Go to slide ${i + 1}`}
//             />
//           ))}
//         </div>
//       </section>
//       <section className="section about-preview">
//         <div className="wrap split">
//           <div className="about-image">
//             <img
//               src="/images/company-profile-reference.jpg"
//               alt="Goalcreator company profile"
//             />
//             <div className="image-note">
//               <b>2017</b>
//               <span>Business established</span>
//             </div>
//           </div>
//           <div className="section-copy">
//             <span className="eyebrow orange">ABOUT GOALCREATOR</span>
//             <h2>Engineering solutions for a changing hygiene industry</h2>
//             <p>
//               Quanzhou Goalcreator Machine Manufacturing Co., Ltd. is based in
//               Anhai Town, Quanzhou, Fujian Province, China. The company profile
//               describes its focus on designing and manufacturing equipment for
//               disposable healthcare and hygiene product applications.
//             </p>
//             <p>
//               With an emphasis on innovation, customer satisfaction and tailored
//               equipment solutions, Goalcreator aims to support manufacturers
//               across international markets.
//             </p>
//             <a className="text-link" href="/about">
//               Discover our company <Icon name="arrow_forward" />
//             </a>
//           </div>
//         </div>
//       </section>
//       <section className="section products-section">
//         <div className="wrap">
//           <div className="section-heading">
//             <span className="eyebrow orange">OUR PRODUCT RANGE</span>
//             <h2>Our production-line range</h2>
//             <p>
//               Explore all nine production-line categories listed in the company
//               brochure.
//             </p>
//           </div>
//           <div className="product-grid">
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
//                   <img src={p.image} alt={p.short} />
//                   <span className="image-count">
//                     {String(i + 1).padStart(2, "0")}
//                   </span>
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
//           <div className="center">
//             <a className="btn btn-blue" href="/products">
//               View all products <Icon name="arrow_forward" />
//             </a>
//           </div>
//         </div>
//       </section>
//       <section className="capability">
//         <div className="wrap capability-inner">
//           <div>
//             <span className="eyebrow">OUR APPROACH</span>
//             <h2>Revolutionize your production with cutting-edge equipment</h2>
//             <p>
//               We aim to provide tailored equipment solutions, responsive service
//               and a strong focus on customer satisfaction.
//             </p>
//             <a className="btn btn-red" href="/contact">
//               Get in touch <Icon name="arrow_forward" />
//             </a>
//           </div>
//           <img
//             src="/images/production-machinery.jpg"
//             alt="Production machinery"
//           />
//         </div>
//       </section>
//       <section className="section">
//         <div className="wrap stats-grid">
//           <div>
//             <b>2017</b>
//             <span>Jinan Delight established</span>
//           </div>
//           <div>
//             <b>2023</b>
//             <span>Machinery manufacturing began</span>
//           </div>
//           <div>
//             <b>Global</b>
//             <span>International business reach</span>
//           </div>
//           <div>
//             <b>9</b>
//             <span>Listed production-line categories</span>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
