import { findProductRelations, formatRupiah } from "../../utils/catalog";

const productImages = {
  P1: "/product-image/asus-rog-zephyrus.png",
  P2: "/product-image/macbook-pro-m3.png",
  P3: "/product-image/samsung-galaxy-s24.png",
  P4: "/product-image/xiaomi-14-pro.png",
  P5: "/product-image/erigo-tshirt-black.png",
  P6: "/product-image/uniqlo-flannel-shirt.png",
  P7: "/product-image/nike-air-force-1.png",
  P8: "/product-image/adidas-ultraboost.png",
};

export function ProductCard({ product, data }) {
  const { brand, subcategory, category } = findProductRelations(data, product);

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-slate-200/70">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          alt={product.name}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          src={productImages[product.id]}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-slate-700 shadow-sm backdrop-blur">
          {category?.name}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-600">
          <span>{brand?.name}</span>
          <span className="size-1 rounded-full bg-slate-300" aria-hidden="true" />
          <span className="text-slate-400">{subcategory?.name}</span>
        </div>
        <h3 className="min-h-12 text-lg font-bold leading-snug text-slate-900">
          {product.name}
        </h3>
        <p className="mt-4 text-base font-extrabold tracking-tight text-slate-950">
          {formatRupiah(product.price)}
        </p>
      </div>
    </article>
  );
}
