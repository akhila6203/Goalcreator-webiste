
import { useState } from "react";

const tabs = ["Overall Profile", "Education", "Career Highlights"];

function Breadcrumb() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-200">
      <a href="/" className="text-amber-400 hover:text-white">
        Home
      </a>
      <span>›</span>
      <a href="/about" className="text-amber-400 hover:text-white">
        About Us
      </a>
      <span>›</span>
      <span>Chairman</span>
    </div>
  );
}

export default function Chairman() {
  const [activeTab, setActiveTab] = useState("Overall Profile");

  const education = [
    "B.Sc. – Chemistry Honours",
    "M.Sc. – Biotechnology",
    "MBA – International Trade",
    "MBBS – Clinical Medicine (China, 2011)",
  ];

  const career = [
    {
      year: "2007",
      title: "Arrived in China",
      description:
        "Began his professional and educational journey in China.",
    },
    {
      year: "2011",
      title: "MBBS & International Trade",
      description:
        "Completed MBBS in China and started cotton-linter trade between India and China.",
    },
    {
      year: "2017",
      title: "Jinan Delight Cotton Products",
      description: "Established Jinan Delight Cotton Products.",
    },
    {
      year: "2018",
      title: "Hygiene Industry",
      description: "Entered the hygiene products industry.",
    },
    {
      year: "2023",
      title: "Machinery Manufacturing",
      description:
        "Began manufacturing machinery for hygiene products.",
    },
  ];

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
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">
          <span className="text-sm font-extrabold tracking-[0.18em] text-amber-400">
            OUR LEADERSHIP
          </span>

          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            Chairman & Managing Director
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-100">
            Leadership, education and professional journey.
          </p>

          <Breadcrumb />
        </div>
      </section>

      {/* Chairman Profile - Image Left, Content Right */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]">

          <div className="grid items-center gap-9 md:grid-cols-[340px_1fr] lg:grid-cols-[380px_1fr] lg:gap-14">

            {/* Chairman Image */}
            <div className="mx-auto w-full max-w-[380px]">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl">
                <img
                  src="/images/chairman.jpg"
                  alt="Deependu Dandapat - Chairman and Managing Director"
                  className="aspect-[4/5] w-full object-cover object-[center_20%]"
                />
              </div>
            </div>

            {/* Chairman Introduction */}
            <div className="py-3">
              <span className="text-sm font-extrabold tracking-[0.18em] text-[#e31b16]">
                MEET OUR LEADER
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#202b43] sm:text-4xl lg:text-5xl">
                Deependu Dandapat
              </h2>

              <h3 className="mt-3 text-lg font-bold text-[#e31b16] sm:text-xl">
                Chairman & Managing Director
              </h3>

              <div className="mt-5 h-1 w-16 rounded-full bg-[#e31b16]" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Deependu Dandapat brings together an educational
                background in science, biotechnology, clinical medicine
                and international trade with professional experience
                across business and the hygiene industry.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                His professional journey includes international trade,
                cotton products and the development of hygiene product
                manufacturing and machinery operations.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <span className="text-sm font-bold tracking-wide text-[#e31b16]">
                    EDUCATION
                  </span>
                  <p className="mt-2 font-bold leading-7 text-[#202b43]">
                    Science, Biotechnology, MBA and MBBS
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <span className="text-sm font-bold tracking-wide text-[#e31b16]">
                    INDUSTRY
                  </span>
                  <p className="mt-2 font-bold leading-7 text-[#202b43]">
                    International Trade & Hygiene Machinery
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs - Full Width Below Image and Content */}
          <div className="mt-16 border-t border-slate-200 pt-10">

            <div className="flex flex-wrap gap-2 border-b border-slate-200">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-t-lg px-4 py-3 text-sm font-bold transition sm:px-7 sm:text-base ${
                    activeTab === tab
                      ? "border-b-[3px] border-[#e31b16] bg-red-50 text-[#e31b16]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#172b55]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Overall Profile Tab */}
            {activeTab === "Overall Profile" && (
              <div className="py-8">
                <h3 className="text-2xl font-extrabold text-[#202b43]">
                  Professional Overview
                </h3>

                <p className="mt-4 max-w-4xl text-base leading-8 text-slate-600">
                  His career reflects experience in international
                  business, cotton-related products, healthcare
                  education and hygiene machinery manufacturing.
                  His journey combines academic knowledge with
                  experience in international trade and industry.
                </p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                    <span className="text-sm font-bold tracking-wider text-[#e31b16]">
                      EDUCATION
                    </span>
                    <p className="mt-3 text-lg font-bold text-[#202b43]">
                      Science, Biotechnology, MBA and MBBS
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                    <span className="text-sm font-bold tracking-wider text-[#e31b16]">
                      PROFESSIONAL EXPERIENCE
                    </span>
                    <p className="mt-3 text-lg font-bold text-[#202b43]">
                      International Trade & Hygiene Machinery
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Education Tab */}
            {activeTab === "Education" && (
              <div className="py-8">
                <h3 className="text-2xl font-extrabold text-[#202b43]">
                  Educational Qualifications
                </h3>

                <p className="mt-3 text-base leading-7 text-slate-600">
                  Academic background and educational achievements.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {education.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 font-extrabold text-[#e31b16]">
                        {index + 1}
                      </span>

                      <p className="text-base font-semibold leading-7 text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Career Highlights Tab */}
            {activeTab === "Career Highlights" && (
              <div className="py-8">
                <h3 className="text-2xl font-extrabold text-[#202b43]">
                  Career Journey
                </h3>

                <p className="mt-3 text-base leading-7 text-slate-600">
                  Key milestones in his professional journey.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  {career.map((item) => (
                    <div
                      key={item.year}
                      className="relative rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <span className="text-sm font-extrabold tracking-widest text-[#e31b16]">
                        {item.year}
                      </span>

                      <h4 className="mt-2 text-lg font-extrabold text-[#202b43]">
                        {item.title}
                      </h4>

                      <p className="mt-3 text-base leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Back to About */}
      <section className="bg-[#f5f6fa] py-10">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] text-center sm:w-[calc(100%-3rem)]">
          <a
            href="/about"
            className="inline-flex items-center gap-2 rounded-lg bg-[#172b55] px-6 py-3.5 font-bold text-white transition hover:bg-[#e31b16]"
          >
            ← Back to About Us
          </a>
        </div>
      </section>
    </>
  );
}
