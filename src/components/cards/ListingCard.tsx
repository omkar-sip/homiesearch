import { Listing } from "../../types/listing";

type ListingCardProps = {
  listing: Listing;
};

export const ListingCard = ({ listing }: ListingCardProps) => {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold">{listing.title}</h3>
      <p className="text-sm text-slate-600">
        {listing.area}, {listing.city}
      </p>
      <p className="mt-2 text-sm font-medium">Rs. {listing.rent}/month</p>
    </article>
  );
};
