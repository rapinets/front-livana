import { useParams, useNavigate } from "react-router-dom";
import {
  useGetByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
} from "@/entities/product/api/productsApi";
import { useState, useEffect } from "react";
import { frontAdminRoutes } from "@/shared/config/routes/frontRoutes";

const emptyData = {
  name: "",
  description: "",
  price: "",
  width: "",
  height: "",
  amount: "",
  category: "",
};

function ProductForm() {
  const { id } = useParams();
  const {
    data: product,
    isLoading,
    isError,
  } = useGetByIdQuery(id, { skip: !id });
  const [formData, setFormData] = useState(() => emptyData);
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const navigate = useNavigate();

  useEffect(() => {
    if (product) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(product);
    }
  }, [product]);

  const buttonTitle = id ? "Update Product" : "Create Product";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      await updateProduct({ id, ...formData });
      navigate(frontAdminRoutes.pages.ProductsPage.navigationPath);
    } else {
      await createProduct(formData);
      navigate(frontAdminRoutes.pages.ProductsPage.navigationPath);
    }
  };

  const handleImgPreview = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prevData) => ({ ...prevData, img: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const inputClass =
    "px-2 py-1 w-full rounded-xl border border-gray-600 bg-gray-800 text-gray-100 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition";
  const labelClass = "block mb-3 text-gray-100 font-semibold";
  const formClass = "max-w-3xl mx-auto p-4 bg-gray-900 rounded-lg shadow-md";

  if (isLoading || isCreating || isUpdating) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return (
      <div className="error__container">
        <p>Error occurred while fetching product data.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={formClass}>
      <label className={labelClass}>
        Name:
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Description:
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Price:
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Width:
        <input
          type="number"
          name="width"
          value={formData.width}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Height:
        <input
          type="number"
          name="height"
          value={formData.height}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Amount:
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Category:
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleInputChange}
          className={inputClass}
        />
      </label>
      <label className={labelClass}>
        Image:
        <input
          type="file"
          name="img"
          onChange={handleImgPreview}
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        className={`${inputClass} mt-3 bg-blue-500 hover:bg-blue-600 font-semibold cursor-pointer`}
      >
        {buttonTitle}
      </button>
    </form>
  );
}

export default ProductForm;
