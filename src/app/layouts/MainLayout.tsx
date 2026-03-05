import { Link, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Search" },
  { to: "/dashboard", label: "Owner Dashboard" },
];

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-semibold text-brand-primary">
            HomieSearch
          </Link>
          <div className="flex gap-4 text-sm">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-brand-primary">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};
