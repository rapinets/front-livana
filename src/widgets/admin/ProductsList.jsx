import { useGetProductsQuery } from "@/entities/product/api/productsApi";
import Loader from "@/shared/Loader/Loader";
import { BASE_URL } from "@/shared/config/apiUrls";

function ProductsList() {
  const { data, isLoading, isError, error } = useGetProductsQuery();
  const products = Array.isArray(data) ? data : data?.products || [];

  const errorMsg = "text-red-500 text-lg mt-2";
  const listTd = "px-6 py-2";
  const imgWrapper = "w-16 h-16 overflow-hidden rounded";

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    console.error("Products fetch error", error);
    return (
      <div className="error__container">
        <h1 className={errorMsg}>Error loading products</h1>
      </div>
    );
  }

  return (
    <table className="w-full">
      <thead className="bg-(--gray-3)">
        <tr>
          <th className={listTd}>Photo</th>
          <th className={listTd}>Name</th>
          <th className={listTd}>Description</th>
          <th className={listTd}>Proportions h/w</th>
          <th className={listTd}>Price</th>
          <th className={listTd}>Amount</th>
          <th className={listTd}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product?._id} className="even:bg-(--gray-5)">
            <td className={listTd}>
              <div className={imgWrapper}>
                <img
                  crossOrigin="anonymous"
                  src={
                    product?.photo
                      ? `${BASE_URL}/${product.photo}`
                      : `${BASE_URL}/images/nophoto.webp`
                  }
                  alt={product?.name}
                />
              </div>
            </td>
            <td className={listTd}>{product?.name}</td>
            <td className={listTd}>{product?.description}</td>
            <td className={listTd}>
              {product?.height} / {product?.width}
            </td>
            <td className={listTd}>{product?.price}</td>
            <td className={listTd}>{product?.amount}</td>
            <td className={listTd + " flex flex-col gap-y-4 justify-center items-center"}>
              <button className="bg-blue-500 text-white px-4 py-2 rounded w-full cursor-pointer">
                Edit
              </button>
              <button className="bg-red-500 text-white px-4 py-2 rounded w-full cursor-pointer">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductsList;
