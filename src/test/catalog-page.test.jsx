import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { CatalogPage, catalogLoader } from "../routes/CatalogPage";
import catalogData from "../data/catalog.json";

function renderCatalog(initialEntry = "/") {
  const router = createMemoryRouter(
    [
      {
        id: "catalog",
        path: "/",
        element: <CatalogPage />,
        loader: catalogLoader,
        shouldRevalidate: () => false,
      },
    ],
    {
      initialEntries: [initialEntry],
      hydrationData: { loaderData: { catalog: catalogData } },
    },
  );
  const view = render(<RouterProvider router={router} />);
  return { router, ...view };
}

describe("catalog page", () => {
  it("renders the required initial state and DOM contract", async () => {
    const { container } = renderCatalog();
    const category = await screen.findByLabelText("Main category");
    const subcategory = screen.getByLabelText("Sub-category");
    const brand = screen.getByLabelText("Brand");

    expect(category).toBeEnabled();
    expect(subcategory).toBeDisabled();
    expect(brand).toBeDisabled();
    expect(screen.getByText("8 items")).toBeInTheDocument();
    expect(container.querySelector('.product-breadcrumb[aria-label="breadcrumb"]')).toBeInTheDocument();
    expect(container.querySelector('section[aria-labelledby="products-heading"]')).toBeInTheDocument();
  });

  it("hydrates filter controls from URL parameters", async () => {
    renderCatalog("/?category=C2&subcategory=S4&brand=B8");
    expect(await screen.findByLabelText("Main category")).toHaveValue("C2");
    expect(screen.getByLabelText("Sub-category")).toHaveValue("S4");
    expect(screen.getByLabelText("Brand")).toHaveValue("B8");
    expect(screen.getByText("Adidas Ultraboost")).toBeInTheDocument();
    expect(screen.getByText("1 item")).toBeInTheDocument();
  });
});
