import { createBrowserRouter } from "react-router-dom";

import HomePage from "../features/home/pages/HomePage";
import SearchResultsPage from "../features/search/pages/SearchResultsPage";
import CarDetailsPage from "../features/car-details/pages/CarDetailsPage";
import BookingPage from "../features/booking/pages/BookingPage";
import SuccessPage from "../features/booking/pages/SuccessPage";
import MyBookingsPage from "../features/my-bookings/pages/MyBookingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/search",
    element: <SearchResultsPage />,
  },
  {
    path: "/cars/:id",
    element: <CarDetailsPage />,
  },
  {
    path: "/booking",
    element: <BookingPage />,
  },
  {
    path: "/success",
    element: <SuccessPage />,
  },
  {
    path: "/bookings",
    element: <MyBookingsPage />,
  },
]);
