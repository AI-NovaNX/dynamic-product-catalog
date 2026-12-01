export const FILTER_KEYS = { category: "category", subcategory: "subcategory", brand: "brand" };

export function getCatalogView(data, searchParams) {
  const requestedCategoryId = searchParams.get(FILTER_KEYS.category) ?? "";
  const category = data.categories.find(({ id }) => id === requestedCategoryId);
  const categoryId = category?.id ?? "";
  const subcategories = categoryId ? data.subCategories.filter((item) => item.categoryId === categoryId) : [];
  const requestedSubcategoryId = searchParams.get(FILTER_KEYS.subcategory) ?? "";
  const subcategory = subcategories.find(({ id }) => id === requestedSubcategoryId);
  const subcategoryId = subcategory?.id ?? "";
  const brands = subcategoryId ? data.brands.filter((item) => item.subCategoryId === subcategoryId) : [];
  const requestedBrandId = searchParams.get(FILTER_KEYS.brand) ?? "";
  const brand = brands.find(({ id }) => id === requestedBrandId);
  const brandId = brand?.id ?? "";
  const subcategoryIds = new Set(subcategories.map(({ id }) => id));
  const availableBrandIds = new Set(data.brands.filter((item) => subcategoryIds.has(item.subCategoryId)).map(({ id }) => id));
  const selectedBrandIds = new Set(brands.map(({ id }) => id));
  const products = data.products.filter((product) => {
    if (brandId) return product.brandId === brandId;
    if (subcategoryId) return selectedBrandIds.has(product.brandId);
    if (categoryId) return availableBrandIds.has(product.brandId);
    return true;
  });
  return { category, categoryId, subcategory, subcategoryId, brand, brandId, subcategories, brands, products };
}

export function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

export function findProductRelations(data, product) {
  const brand = data.brands.find(({ id }) => id === product.brandId);
  const subcategory = data.subCategories.find(({ id }) => id === brand?.subCategoryId);
  const category = data.categories.find(({ id }) => id === subcategory?.categoryId);
  return { brand, subcategory, category };
}
