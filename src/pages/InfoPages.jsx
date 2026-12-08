import Icon from "../components/Icon";
import { Breadcrumb } from "./Products";
export function GlobalSpecialty() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.9),rgba(20,27,51,.4)),url(/images/production-machinery.jpg)",
        }}
      >
        <div className="wrap">
          <span className="eyebrow">GLOBAL SPECIALTY</span>
          <h1>Our Global Specialty</h1>
          <p>Equipment solutions for hygiene product manufacturing markets.</p>
          <Breadcrumb current="Our Global Specialty" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">GLOBAL REACH</span>
            <h2>Serving customers across markets</h2>
            <p>
              The company profile describes exports and customer relationships
              across multiple international regions.
            </p>
          </div>
          <div className="info-card-grid">
            {[
              ["public", "Europe"],
              ["language", "Americas"],
              ["travel_explore", "Asia"],
              ["public", "Africa"],
              ["hub", "Middle East"],
            ].map(([ic, t]) => (
              <article className="info-card" key={t}>
                <Icon name={ic} />
                <h3>{t}</h3>
                <p>
                  Goalcreator's company profile lists this region among its
                  international markets.
                </p>
              </article>
            ))}
          </div>
          <div className="global-note">
            <h3>International partnerships</h3>
            <p>
              The company states that it is establishing strategic partnerships
              across the globe to provide quality service and customer
              satisfaction.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export function Functionality() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.9),rgba(20,27,51,.4)),url(/images/production-machinery.jpg)",
        }}
      >
        <div className="wrap">
          <span className="eyebrow">OUR FUNCTIONALITY</span>
          <h1>From design to production</h1>
          <p>
            How Goalcreator supports disposable hygiene product manufacturing.
          </p>
          <Breadcrumb current="Our Functionality" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow orange">OUR CAPABILITIES</span>
            <h2>Equipment and service capabilities</h2>
            <p>Based on the company profile and product brochure.</p>
          </div>
          <div className="info-card-grid">
            {[
              [
                "design_services",
                "Independent equipment design",
                "The company profile says it independently designs equipment for disposable healthcare product categories.",
              ],
              [
                "precision_manufacturing",
                "Manufacturing",
                "Production of machinery for baby care, adult care, feminine care, pet care and medical care applications.",
              ],
              [
                "science",
                "Research and development",
                "Research and development are identified as part of the company’s business activities.",
              ],
              [
                "tune",
                "Tailored solutions",
                "Equipment solutions are configured to meet specific customer and product requirements.",
              ],
              [
                "support_agent",
                "Customer service",
                "The company profile emphasises customer satisfaction and service.",
              ],
              [
                "public",
                "International sales",
                "The profile describes sales and exports to multiple global regions.",
              ],
            ].map(([ic, t, d]) => (
              <article className="info-card" key={t}>
                <Icon name={ic} />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
