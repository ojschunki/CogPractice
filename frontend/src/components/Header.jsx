import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Services", to: "/services" },
];

function Header() {
  const { auth, logout } = useAuth();

  return (
    <header className="bg-[#234d35] text-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="text-lg font-semibold">BankUI</span>
        <ul className="flex items-center gap-6">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `hover:text-[#d9c6a3] ${isActive ? "text-[#d9c6a3]" : ""}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="border-l border-white/20 pl-6 text-sm">
            {auth ? (
              <span className="flex items-center gap-3">
                <span className="text-[#d9c6a3]">{auth.username}</span>
                <button
                  onClick={logout}
                  className="rounded border border-white/40 px-2 py-1 hover:bg-white/10"
                >
                  Log Out
                </button>
              </span>
            ) : (
              <NavLink
                to="/login"
                className="rounded border border-white/40 px-3 py-1 hover:bg-white/10"
              >
                Log In
              </NavLink>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
