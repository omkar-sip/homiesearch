import { Link } from "react-router-dom";

export const TopNav = () => {
  return (
    <div className="flex gap-3 text-sm">
      <Link to="/">Home</Link>
      <Link to="/search">Search</Link>
      <Link to="/dashboard">Dashboard</Link>
    </div>
  );
};
