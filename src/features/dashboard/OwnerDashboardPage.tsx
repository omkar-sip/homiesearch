import { Link } from "react-router-dom";

export const OwnerDashboardPage = () => {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Owner Dashboard</h1>
      <div className="flex flex-wrap gap-3">
        <Link className="rounded bg-brand-primary px-4 py-2 text-white" to="/dashboard/listings/new">
          Add Listing
        </Link>
        <Link className="rounded border border-slate-300 px-4 py-2" to="/dashboard/listings/manage">
          Manage Listings
        </Link>
        <Link className="rounded border border-slate-300 px-4 py-2" to="/dashboard/enquiries">
          Enquiries
        </Link>
      </div>
    </section>
  );
};
