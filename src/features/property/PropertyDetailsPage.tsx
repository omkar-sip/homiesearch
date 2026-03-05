import { useParams } from "react-router-dom";

export const PropertyDetailsPage = () => {
  const { listingId } = useParams();

  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-semibold">Property Details</h1>
      <p className="text-slate-600">Listing: {listingId ?? "unknown"}</p>
    </section>
  );
};
