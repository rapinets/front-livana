import ProductsList from "@/widgets/productsList/ProducsList";

function ProductsPage() {
  return (
    <div>
      <section className="bg-product-hero">
        <div className="products-hero__container">
          <div className="py-8 flex justify-center h-36.5 md:h-52.25 md:justify-start items-end">
            <h1 className="text-(length:--headline-one) text-white">
              All products
            </h1>
          </div>
        </div>
      </section>
      <ProductsList />
    </div>
  );
}

export default ProductsPage;
