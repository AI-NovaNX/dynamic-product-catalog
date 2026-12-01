import catalogData from "../data/catalog.json";
import { formatRupiah, getCatalogView } from "../utils/catalog";

describe("catalog filtering", () => {
  it("returns all products and no dependent options initially", () => {
    const view = getCatalogView(catalogData, new URLSearchParams());
    expect(view.products).toHaveLength(8);
    expect(view.subcategories).toEqual([]);
    expect(view.brands).toEqual([]);
  });
  it("filters products progressively through the URL state", () => {
    const categoryView = getCatalogView(catalogData, new URLSearchParams("category=C1"));
    expect(categoryView.subcategories).toHaveLength(2);
    expect(categoryView.products).toHaveLength(4);
    const subcategoryView = getCatalogView(catalogData, new URLSearchParams("category=C1&subcategory=S1"));
    expect(subcategoryView.brands).toHaveLength(2);
    expect(subcategoryView.products.map(({ id }) => id)).toEqual(["P1", "P2"]);
    const brandView = getCatalogView(catalogData, new URLSearchParams("category=C1&subcategory=S1&brand=B1"));
    expect(brandView.products.map(({ id }) => id)).toEqual(["P1"]);
  });
  it("ignores invalid dependent parameters", () => {
    const view = getCatalogView(catalogData, new URLSearchParams("category=C1&subcategory=S4&brand=B8"));
    expect(view.categoryId).toBe("C1");
    expect(view.subcategoryId).toBe("");
    expect(view.brandId).toBe("");
    expect(view.products).toHaveLength(4);
  });
  it("formats Indonesian Rupiah", () => {
    expect(formatRupiah(1500000)).toMatch(/Rp\s?1\.500\.000/);
  });
});
