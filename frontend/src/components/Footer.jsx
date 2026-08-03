import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#234d35] text-white">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 sm:grid-cols-3">
        <div>
          <span className="text-lg font-semibold">BankUI</span>
          <p className="mt-2 text-sm text-[#d9c6a3]">
            Simple, secure, transparent banking for everyone.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-[#d9c6a3]">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-[#d9c6a3]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#d9c6a3]">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#d9c6a3]">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#d9c6a3]">
                Services
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-[#d9c6a3]">
            Contact
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>1-800-555-0199</li>
            <li>support@bankui.example</li>
            <li>500 Market Street, Springfield</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 px-6 py-4 text-center text-xs text-[#d9c6a3]">
        &copy; {year} BankUI. All rights reserved. Demo application &mdash;
        not a real financial institution.
      </div>
    </footer>
  );
}

export default Footer;
