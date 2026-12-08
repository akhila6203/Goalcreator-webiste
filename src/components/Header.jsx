
import { useEffect, useState } from "react";

const products = [
  { name: "Feminine Napkin Production Line", slug: "feminine-napkin" },
  { name: "Panty Liner Production Line", slug: "panty-liner" },
  { name: "Adult/Feminine Pull-Up Diaper Production Line", slug: "adult-feminine-pull-up" },
  { name: "Adult Diaper Production Line", slug: "adult-diaper" },
  { name: "H-Shape Baby Pull-Up Diaper Production Line", slug: "h-shape-baby-pull-up" },
  { name: "Leg-Shape Baby Pull-Up Diaper Production Line", slug: "leg-shape-baby-pull-up" },
  { name: "Baby Pull-Up Diaper (H & Leg Shape) Production Line", slug: "baby-pull-up-h-leg" },
  { name: "Elastic Waistband Baby Diaper Production Line", slug: "elastic-waistband-baby-diaper" },
  { name: "T-Shape Big Ear Type Baby Diaper Production Line", slug: "t-shape-big-ear-baby-diaper" },
];

const phone = "+918882203789";
const email = "deependandapat@hotmail.com";

function Icon({ name, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined select-none ${className}`}
    >
      {name}
    </span>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const [desktopAboutOpen, setDesktopAboutOpen] = useState(false);
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);

  const currentPath = window.location.pathname;

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileAboutOpen(false);
    setMobileProductsOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMobileMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  const isActive = (href) => {
    if (href === "/") return currentPath === "/";
    return currentPath.startsWith(href);
  };

  const desktopLink =
    "flex h-full items-center whitespace-nowrap text-[15px] font-bold text-[#30394e] transition-colors hover:text-[#e31b16] xl:text-[16px]";

  const mobileLink =
    "flex min-h-[52px] w-full items-center justify-between border-b border-gray-200 text-left text-[16px] font-semibold text-[#46544d] transition-colors hover:text-[#e31b16]";

  return (
    <>
      {/* ================= MAIN HEADER ================= */}

      <header
        className={`fixed inset-x-0 top-0 h-[80px] border-b border-gray-200 bg-white shadow-md transition-opacity duration-200 ${
          mobileOpen
            ? "pointer-events-none z-[190] opacity-0 lg:pointer-events-auto lg:z-[200] lg:opacity-100"
            : "z-[200] opacity-100"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

          <a href="/" aria-label="Goalcreator Home" className="flex shrink-0 items-center">
            <img
              src="/images/goalcreator-logo.jpg"
              alt="Goalcreator"
              className="h-[68px] w-[95px] object-contain"
            />
          </a>

          {/* DESKTOP NAVIGATION */}

          <nav className="ml-auto hidden h-full items-center gap-4 lg:flex xl:gap-6">

            <a
              href="/"
              className={`${desktopLink} ${isActive("/") ? "!text-[#e31b16]" : ""}`}
            >
              Home
            </a>

            {/* ABOUT DROPDOWN */}

            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => setDesktopAboutOpen(true)}
              onMouseLeave={() => setDesktopAboutOpen(false)}
            >
              <button
                type="button"
                className={`${desktopLink} gap-1`}
                onClick={() => setDesktopAboutOpen(!desktopAboutOpen)}
              >
                About Us
                <Icon
                  name="expand_more"
                  className={`text-[20px] transition-transform ${desktopAboutOpen ? "rotate-180" : ""}`}
                />
              </button>

              {desktopAboutOpen && (
                <div className="absolute left-0 top-full z-[250] w-[260px] rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                  <a
                    href="/about"
                    className="block rounded-lg px-4 py-3 text-[15px] text-gray-700 hover:bg-gray-50 hover:text-[#e31b16]"
                  >
                    Company Overview
                  </a>
                  <a
                    href="/chairman"
                    onClick={closeMobileMenu}
                    className="flex min-h-[46px] items-center text-[15px] text-gray-700"
                  >
                    Chairman & Managing Director
                  </a>
                </div>
              )}
            </div>

            <a href="/global-specialty" className={desktopLink}>
              Global Specialty
            </a>

            <a href="/functionality" className={desktopLink}>
              Functionality
            </a>

            {/* PRODUCTS DROPDOWN */}

            <div
              className="relative flex h-full items-center"
              onMouseEnter={() => setDesktopProductsOpen(true)}
              onMouseLeave={() => setDesktopProductsOpen(false)}
            >
              <button
                type="button"
                className={`${desktopLink} gap-1`}
                onClick={() => setDesktopProductsOpen(!desktopProductsOpen)}
              >
                Products
                <Icon
                  name="expand_more"
                  className={`text-[20px] transition-transform ${desktopProductsOpen ? "rotate-180" : ""}`}
                />
              </button>

              {desktopProductsOpen && (
                <div className="absolute left-1/2 top-full z-[250] max-h-[75vh] w-[370px] -translate-x-1/2 overflow-y-auto rounded-xl border border-gray-100 bg-white p-3 shadow-2xl">
                  <h3 className="border-b border-gray-100 px-3 py-3 text-[16px] font-extrabold text-[#303f91]">
                    Our Production Lines
                  </h3>

                  {products.map((product, index) => (
                    <a
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="flex items-start gap-3 rounded-lg px-3 py-3 text-[15px] leading-6 text-gray-700 hover:bg-gray-50 hover:text-[#303f91]"
                    >
                      <span className="font-bold text-[#e31b16]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{product.name}</span>
                    </a>
                  ))}

                  <a
                    href="/products"
                    className="flex items-center justify-between border-t border-gray-100 px-3 py-3 text-[15px] font-bold text-[#303f91]"
                  >
                    View All Products
                    <Icon name="arrow_forward" />
                  </a>
                </div>
              )}
            </div>

            {/* <a href="/gallery" className={desktopLink}>
              Gallery
            </a> */}

            <a href="/contact" className={desktopLink}>
              Contact Us
            </a>
          </nav>

          {/* CALL NOW */}

          <a
            href={`tel:${phone}`}
            className="ml-5 hidden shrink-0 items-center gap-2 rounded-lg bg-[#e31b16] px-2 py-2 text-[15px] font-bold text-white hover:bg-[#303f91] xl:flex"
          >
            <Icon name="call" />
            Call Now
          </a>

          {/* MOBILE HAMBURGER */}

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gray-200 text-[#303f91] lg:hidden"
          >
            <Icon name="menu" className="text-[30px]" />
          </button>

        </div>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}

      {mobileOpen && (
        <>
          {/* BACKDROP */}

          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMobileMenu}
            className="fixed inset-0 z-[300] bg-black/40 lg:hidden"
          />

          {/* POPUP STARTS FROM TOP - COVERS ORIGINAL HEADER */}

          <aside className="fixed right-0 top-0 z-[310] flex h-[100dvh] w-[min(390px,90vw)] flex-col overflow-hidden border-l border-gray-200 bg-white shadow-2xl lg:hidden">

            {/* POPUP TOP HEADER */}

            <div className="flex h-[80px] shrink-0 items-center border-b border-gray-200 px-5">

              <a href="/" onClick={closeMobileMenu}>
                <img
                  src="/images/goalcreator-logo.jpg"
                  alt="Goalcreator Logo"
                  className="h-[65px] w-[95px] object-contain"
                />
              </a>

              <span className="ml-3 text-[16px] font-extrabold tracking-wider text-[#303f91]">
                MENU
              </span>

              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMobileMenu}
                className="ml-auto grid h-10 w-10 place-items-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100"
              >
                <Icon name="close" className="text-[25px]" />
              </button>
            </div>

            {/* MENU SCROLL AREA */}

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">

              <a href="/" onClick={closeMobileMenu} className={mobileLink}>
                Home
                <Icon name="chevron_right" />
              </a>

              {/* ABOUT */}

              <button
                type="button"
                onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                className={mobileLink}
                aria-expanded={mobileAboutOpen}
              >
                About Us
                <Icon name={mobileAboutOpen ? "expand_less" : "expand_more"} />
              </button>

              {mobileAboutOpen && (
                <div className="border-b border-gray-200 bg-gray-50 px-4">
                  <a
                    href="/about"
                    onClick={closeMobileMenu}
                    className="flex min-h-[46px] items-center text-[15px] text-gray-700"
                  >
                    Company Overview
                  </a>
                  <a
                    href="/about#chairman"
                    onClick={closeMobileMenu}
                    className="flex min-h-[46px] items-center text-[15px] text-gray-700"
                  >
                    Chairman & Managing Director
                  </a>
                </div>
              )}

              <a href="/global-specialty" onClick={closeMobileMenu} className={mobileLink}>
                Our Global Specialty
                <Icon name="chevron_right" />
              </a>

              <a href="/functionality" onClick={closeMobileMenu} className={mobileLink}>
                Our Functionality
                <Icon name="chevron_right" />
              </a>

              {/* PRODUCTS */}

              <button
                type="button"
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className={mobileLink}
                aria-expanded={mobileProductsOpen}
              >
                <span>
                  Products
                  <span className="ml-2 text-[13px] font-bold text-[#e31b16]">
                    9
                  </span>
                </span>
                <Icon name={mobileProductsOpen ? "expand_less" : "expand_more"} />
              </button>

              {mobileProductsOpen && (
                <div className="max-h-[300px] overflow-y-auto border-b border-l-2 border-gray-200 border-l-[#e31b16] bg-gray-50 px-3">
                  {products.map((product, index) => (
                    <a
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      onClick={closeMobileMenu}
                      className="flex min-h-[48px] items-center gap-3 border-b border-gray-100 text-[15px] leading-6 text-gray-700"
                    >
                      <span className="text-[13px] font-bold text-[#e31b16]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{product.name}</span>
                      <Icon name="chevron_right" className="text-gray-400" />
                    </a>
                  ))}

                  <a
                    href="/products"
                    onClick={closeMobileMenu}
                    className="flex min-h-[48px] items-center justify-between text-[15px] font-bold text-[#303f91]"
                  >
                    View All Products
                    <Icon name="arrow_forward" />
                  </a>
                </div>
              )}

              {/* <a href="/gallery" onClick={closeMobileMenu} className={mobileLink}>
                Gallery
                <Icon name="chevron_right" />
              </a> */}

              <a href="/contact" onClick={closeMobileMenu} className={mobileLink}>
                Contact Us
                <Icon name="chevron_right" />
              </a>

              {/* CALL NOW */}

              <a
                href={`tel:${phone}`}
                onClick={closeMobileMenu}
                className="mt-5 flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#e31b16] text-[16px] font-bold text-white hover:bg-[#303f91]"
              >
                <Icon name="call" />
                Call Now
              </a>

              {/* CONTACT DETAILS */}

              <div className="mt-5 rounded-lg bg-[#f5f7f6] p-4">
                <h3 className="mb-4 text-[16px] font-bold text-[#30394e]">
                  Contact Goalcreator
                </h3>

                <a href={`tel:${phone}`} className="mb-3 flex items-center gap-3 text-[15px] text-gray-700">
                  <Icon name="call" className="text-[#527469]" />
                  +91 8882203789
                </a>

                <a href={`mailto:${email}`} className="mb-3 flex items-center gap-3 break-all text-[15px] text-gray-700">
                  <Icon name="mail" className="text-[#527469]" />
                  {email}
                </a>

                <p className="flex items-start gap-3 text-[15px] leading-6 text-gray-700">
                  <Icon name="location_on" className="text-[#527469]" />
                  Kukatpally, Hyderabad, Telangana, India.
                </p>
              </div>

            </div>
          </aside>
        </>
      )}
    </>
  );
}



