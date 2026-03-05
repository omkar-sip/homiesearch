import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { HomePage } from "../../features/home/HomePage";
import { SearchResultsPage } from "../../features/search/SearchResultsPage";
import { PropertyDetailsPage } from "../../features/property/PropertyDetailsPage";
import { OwnerDashboardPage } from "../../features/dashboard/OwnerDashboardPage";
import { AddListingPage } from "../../features/dashboard/AddListingPage";
import { ManageListingsPage } from "../../features/dashboard/ManageListingsPage";
import { EnquiriesPage } from "../../features/dashboard/EnquiriesPage";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/property/:listingId" element={<PropertyDetailsPage />} />
        <Route path="/dashboard" element={<OwnerDashboardPage />} />
        <Route path="/dashboard/listings/new" element={<AddListingPage />} />
        <Route path="/dashboard/listings/manage" element={<ManageListingsPage />} />
        <Route path="/dashboard/enquiries" element={<EnquiriesPage />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  );
};
