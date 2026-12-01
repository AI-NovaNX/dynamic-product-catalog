import { createBrowserRouter } from "react-router-dom";
import { CatalogPage, catalogLoader } from "./routes/CatalogPage";
import { ErrorPage } from "./routes/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <CatalogPage />,
    loader: catalogLoader,
    errorElement: <ErrorPage />,
  },
]);
