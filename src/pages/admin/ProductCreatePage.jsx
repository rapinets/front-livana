import ProductForm from "../../widgets/admin/ProductForm";

function ProductCreatePage() {
  return (
    <div className="rounded-[0.875rem] bg-white py-6">
      <h1 className="text-(--gray-2) text-(length:--headline-one) font-bold px-6 pb-6">
        Create Product
      </h1>
      <ProductForm />
    </div>
  );
}

export default ProductCreatePage;
