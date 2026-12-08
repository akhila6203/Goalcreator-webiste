
const values = [
  {
    number: "01",
    title: "Quality",
    description:
      "We aim to deliver dependable machinery with a strong focus on product quality and manufacturing standards.",
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "We value continuous improvement, research and development, and practical engineering solutions.",
  },
  {
    number: "03",
    title: "Customer Focus",
    description:
      "We aim to understand customer requirements and provide machinery solutions suited to their needs.",
  },
  {
    number: "04",
    title: "Commitment",
    description:
      "We believe in long-term relationships, responsible service and consistent support for our customers.",
  },
];

function Breadcrumb() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-200">
      <a href="/" className="text-amber-400 hover:text-white">
        Home
      </a>
      <span>›</span>
      <span>About Us</span>
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section
        className="flex min-h-[285px] items-center bg-cover bg-center bg-no-repeat py-12 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.93),rgba(20,27,51,.55)),url('/images/production-machinery.jpg')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <span className="text-sm font-extrabold tracking-[0.18em] text-amber-400">
            GET TO KNOW US
          </span>

          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            About Goalcreator
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-100">
            Engineering reliable machinery solutions for the disposable
            hygiene products industry.
          </p>

          <Breadcrumb />
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <span className="text-sm font-extrabold tracking-widest text-[#e31b16]">
              WHO WE ARE
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#202b43] sm:text-4xl">
              Quanzhou Goalcreator Machine Manufacturing Co., Ltd.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Quanzhou Goalcreator Machine Manufacturing Co., Ltd. is
              engaged in the design and manufacturing of machinery for
              disposable healthcare and hygiene products.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Our equipment solutions cover different product categories,
              including baby care, adult care, feminine care, pet care and
              medical care. We focus on research and development,
              manufacturing, sales and customer-oriented machinery
              solutions.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Located in Anhai Town, Quanzhou City, Fujian Province, China,
              the company serves customers across international markets,
              including Europe, the Americas, Asia, Africa and the Middle
              East.
            </p>

            <a
              href="/products"
              className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#172b55] px-6 py-3.5 text-base font-bold text-white transition hover:bg-[#e31b16]"
            >
              Explore Our Products <span>→</span>
            </a>
          </div>

          <div className="relative">
            <img
              src="/images/production-machinery.jpg"
              alt="Goalcreator production machinery"
              className="h-[300px] w-full rounded-2xl object-cover shadow-xl sm:h-[420px]"
            />

            <div className="absolute -bottom-5 left-4 rounded-xl bg-[#172b55] px-6 py-4 text-white shadow-xl sm:-left-5">
              <p className="text-lg font-extrabold">Global Reach</p>
              <p className="mt-1 text-sm text-slate-200">
                Serving international markets
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="bg-[#f5f6fa] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-extrabold tracking-widest text-[#e31b16]">
              OUR DIRECTION
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#202b43] sm:text-4xl">
              Vision & Mission
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-500">
              Our guiding principles for developing machinery solutions
              and building lasting customer relationships.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl text-[#172b55]">
                ◈
              </div>

              <h3 className="text-2xl font-extrabold text-[#202b43]">
                Our Vision
              </h3>

              <p className="mt-4 text-base leading-8 text-slate-600">
                To contribute to the growth of the global hygiene industry
                through innovative, efficient and reliable machinery
                solutions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-3xl text-[#e31b16]">
                ◎
              </div>

              <h3 className="text-2xl font-extrabold text-[#202b43]">
                Our Mission
              </h3>

              <p className="mt-4 text-base leading-8 text-slate-600">
                To design and manufacture customer-focused production
                equipment through engineering, continuous improvement
                and dependable service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-extrabold tracking-widest text-[#e31b16]">
              WHAT GUIDES US
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#202b43] sm:text-4xl">
              Our Core Values
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-500">
              The principles that guide our approach to engineering,
              manufacturing and customer relationships.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-3xl font-extrabold text-[#e31b16]">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl font-extrabold text-[#202b43]">
                  {item.title}
                </h3>

                <p className="mt-3 text-base leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman Link */}
      <section className="bg-[#172b55] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <span className="text-sm font-bold tracking-widest text-amber-400">
              LEADERSHIP
            </span>

            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Meet Our Chairman & Managing Director
            </h2>

            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200">
              Learn about the leadership, education and professional
              journey behind Goalcreator.
            </p>
          </div>

          <a
            href="/chairman"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#e31b16] px-6 py-3.5 font-bold text-white transition hover:bg-white hover:text-[#172b55]"
          >
            View Profile <span>→</span>
          </a>
        </div>
      </section>
    </>
  );
}










// import Icon from "../components/Icon";
// import { Breadcrumb } from "./Products";
// export default function About() {
//   return (
//     <>
//       <section
//         className="page-hero"
//         style={{
//           backgroundImage:
//             "linear-gradient(90deg,rgba(20,27,51,.91),rgba(20,27,51,.42)),url(/images/company-profile-reference.jpg)",
//         }}
//       >
//         <div className="wrap">
//           <span className="eyebrow">ABOUT GOALCREATOR</span>
//           <h1>Engineering better production</h1>
//           <p>
//             Company background, leadership and our journey in hygiene machinery.
//           </p>
//           <Breadcrumb current="About Us" />
//         </div>
//       </section>
//       <section className="section">
//         <div className="wrap split">
//           <img
//             className="content-photo"
//             src="/images/production-machinery.jpg"
//             alt="Goalcreator production machinery"
//           />
//           <div className="section-copy">
//             <span className="eyebrow orange">WHO WE ARE</span>
//             <h2>Quanzhou Goalcreator Machine Manufacturing Co., Ltd.</h2>
//             <p>
//               Quanzhou Goalcreator Machine Manufacturing Co., Ltd. is located in
//               Anhai Town, Quanzhou City, Fujian Province, China. The company
//               profile describes Goalcreator as a designer and manufacturer of
//               equipment for disposable healthcare products.
//             </p>
//             <p>
//               Its product applications include baby care, adult care, feminine
//               care, pet care and medical care. The company profile highlights
//               research and development, production, sales, tailored equipment
//               solutions and customer satisfaction.
//             </p>
//             <p>
//               Goalcreator's equipment is presented as serving customers across
//               Europe, the Americas, Asia, Africa and the Middle East.
//             </p>
//           </div>
//         </div>
//       </section>
//       <section className="section soft">
//         <div className="wrap">
//           <div className="section-heading">
//             <span className="eyebrow orange">OUR JOURNEY</span>
//             <h2>Business milestones</h2>
//           </div>
//           <div className="timeline">
//             {[
//               ["2007", "Arrived in China."],
//               [
//                 "2011",
//                 "Completed MBBS and began cotton-linter trade between India and China.",
//               ],
//               ["2017", "Established Jinan Delight Cotton Products."],
//               ["2018", "Entered the hygiene industry."],
//               [
//                 "2023",
//                 "Started manufacturing machinery for the hygiene industry.",
//               ],
//             ].map(([y, t]) => (
//               <div key={y}>
//                 <b>{y}</b>
//                 <p>{t}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//       <section className="section" id="chairman">
//         <div className="wrap chairman-panel">
//           <div className="chairman-photo">
//             <img src="/images/managing-director.jpg" alt="Deependu Dandapat" />
//           </div>
//           <div className="chairman-copy">
//             <span className="eyebrow orange">LEADERSHIP</span>
//             <h2>Deependu Dandapat</h2>
//             <h3>Chairman / Managing Director</h3>
//             <p className="chairman-intro">
//               The supplied company profile introduces Deependu Dandapat as a
//               multifaceted entrepreneur with an education and career spanning
//               medicine, biotechnology, business and international trade.
//             </p>
//             <h4>Education</h4>
//             <ul className="education-list">
//               <li>
//                 <Icon name="school" />
//                 B.Sc. (Chemistry Honours)
//               </li>
//               <li>
//                 <Icon name="school" />
//                 M.Sc. Biotechnology
//               </li>
//               <li>
//                 <Icon name="school" />
//                 M.B.A. (International Trade)
//               </li>
//               <li>
//                 <Icon name="school" />
//                 M.B.B.S. (Clinical Medicine) — completed in China in 2011
//               </li>
//             </ul>
//             <h4>Career highlights</h4>
//             <ul className="education-list">
//               <li>
//                 <Icon name="check_circle" />
//                 2007 — Arrived in China
//               </li>
//               <li>
//                 <Icon name="check_circle" />
//                 2011 — Began cotton-linter trade between India and China
//               </li>
//               <li>
//                 <Icon name="check_circle" />
//                 2017 — Founded Jinan Delight Cotton Products
//               </li>
//               <li>
//                 <Icon name="check_circle" />
//                 2018 — Entered the hygiene industry
//               </li>
//               <li>
//                 <Icon name="check_circle" />
//                 2023 — Began hygiene machinery manufacturing
//               </li>
//             </ul>
//             <p className="chairman-note">
//               His profile reflects a transition from medicine to international
//               trade and manufacturing, with experience across India and China.
//             </p>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
