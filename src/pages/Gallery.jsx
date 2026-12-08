import Icon from "../components/Icon";
const imgs = Array.from(
  { length: 23 },
  (_, i) => `/images/catalog/machine-${String(i + 1).padStart(2, "0")}.jpg`,
);
export default function Gallery() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.88),rgba(20,27,51,.35)),url(/images/production-machinery.jpg)",
        }}
      >
        <div className="wrap">
          <span className="eyebrow">MACHINERY & COMPANY</span>
          <h1>Gallery</h1>
          <p>
            A selection of machinery and brochure images supplied for the
            website.
          </p>
          <div className="crumb">
            <a href="/">Home</a>
            <Icon name="chevron_right" />
            Gallery
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap gallery-grid">
          {imgs.map((src, i) => (
            <figure key={src}>
              <img src={src} alt={`Goalcreator machinery reference ${i + 1}`} />
              <figcaption>
                Machinery reference {String(i + 1).padStart(2, "0")}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
