# Manual Acceptance Test

Use this checklist before submission.

## Initial state

1. Open `/` without search parameters.
2. Confirm Main Category contains Electronics and Apparel.
3. Confirm Sub-category and Brand are empty and disabled.
4. Confirm all eight products are visible.

## Electronics cascade

1. Select Electronics.
2. Confirm the URL is `?category=C1` and four products remain.
3. Confirm Sub-category contains Laptop and Smartphone.
4. Select Laptop and confirm the URL adds `subcategory=S1`.
5. Confirm Brand contains Asus and Apple and only two laptop products remain.
6. Select Asus and confirm the URL adds `brand=B1`.
7. Confirm only Asus ROG Zephyrus remains.
8. Refresh and confirm every selection and result persists.

## Parent reset behavior

1. With all Electronics filters selected, change Main Category to Apparel.
2. Confirm the sub-category and brand parameters disappear.
3. Select Men's Tops and Erigo.
4. Confirm only Erigo T-Shirt Black remains.

## Full reset

1. Click Reset Filter.
2. Confirm the URL has no search parameters.
3. Confirm all eight products return.
4. Confirm Sub-category and Brand are empty and disabled.

## DOM contract

1. Inspect the breadcrumb and confirm `.product-breadcrumb[aria-label="breadcrumb"]` exists.
2. Inspect the product list and confirm its wrapper is a `<section>`.
