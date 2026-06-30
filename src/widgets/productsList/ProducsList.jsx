import {
  useGetByCategoryIdQuery,
  useGetProductsQuery,
} from "@/entities/product/api/productsApi";
import ProductCard from "@/entities/product/ui/ProductCard";
import Loader from "@/shared/Loader/Loader";
import { useState } from "react";

function ProductsList() {
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const query = {};
  if (selectedPrice) query.price = selectedPrice;
  if (selectedCategory) query.category = selectedCategory;

  const { data, isLoading, isError, error } = useGetProductsQuery({
    filters: query,
  });
  const {
    data: categoriesData,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    errorCategories,
  } = useGetByCategoryIdQuery();

  const products = Array.isArray(data) ? data : data?.products || [];

  const errorMsg = "text-red-500 text-lg mt-2";
  const productsList =
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-4 md:gap-y-6 md:gap-x-6 mb-[2.75rem]";

  const checkboxInput = "appearance-none leading-[0] checked:bg-(--primary)";
  const checkboxLabel =
    "flex gap-x-2 items-center cursor-pointer before:content-[''] before:inline-block before:w-4 before:h-4 before:border before:border-[#DCDCDC] before:rounded-sm before:bg-white checked:before:bg-(--primary)";

  if (isLoading || isCategoriesLoading) {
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

  if (isCategoriesError) {
    console.error("Categories fetch error", errorCategories);
    return (
      <div className="error__container">
        <h1 className={errorMsg}>Error loading products</h1>
      </div>
    );
  }

  return (
    <div className="products-list__container">
      <div className="flex flex-col gap-0.5 pt-9 md:flex-row">
        <aside className="py-5 flex gap-x-4 w-full md:w-[20%]">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="flex justify-between md:flex-col gap-3 md:gap-8">
              <select
                name="category"
                id="category"
                className="md:hidden bg-(--light-gray) py-4 px-5 text-(--dark-gray) w-30.75"
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categoriesData?.categories?.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <div className="hidden md:block">
                <h5 className="text-(length:--headline-five) mb-5">Category</h5>
                <div className="flex flex-col gap-y-0.5">
                  <div>
                    <input
                      type="radio"
                      id="category-all"
                      name="category"
                      value=""
                      checked={selectedCategory === ""}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className={`checkbox__input ${checkboxInput}`}
                    />
                    <label
                      htmlFor="category-all"
                      className={`checkbox__label ${checkboxLabel}`}
                    >
                      All
                    </label>
                  </div>
                  {categoriesData?.categories?.map((category) => (
                    <div key={category.id}>
                      <input
                        type="radio"
                        id={`category-${category.id}`}
                        name="category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className={`checkbox__input ${checkboxInput}`}
                      />
                      <label
                        htmlFor={`category-${category.id}`}
                        className={`checkbox__label ${checkboxLabel}`}
                      >
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <select
                name="price"
                id="price"
                className="md:hidden bg-(--light-gray) py-4 px-5 text-(--dark-gray) w-30.75"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
              >
                <option value="">Price</option>
                <option value="0-1000">Under $1000</option>
                <option value="1000-5000">$1000 - $5000</option>
                <option value="5000+">Over $5000</option>
              </select>
              <div className="hidden md:block">
                <h5 className="text-(length:--headline-five) mb-5">Price</h5>
                <div className="flex flex-col gap-y-0.5">
                  <div>
                    <input
                      type="radio"
                      id="price-all"
                      name="price"
                      value=""
                      checked={selectedPrice === ""}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className={`checkbox__input ${checkboxInput}`}
                    />
                    <label
                      htmlFor="price-all"
                      className={`checkbox__label ${checkboxLabel}`}
                    >
                      All
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      id="price0-1000"
                      name="price"
                      value="0-1000"
                      checked={selectedPrice === "0-1000"}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className={`checkbox__input ${checkboxInput}`}
                    />

                    <label
                      htmlFor="price0-1000"
                      className={`checkbox__label ${checkboxLabel}`}
                    >
                      Under $1000
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      id="price1000-5000"
                      name="price"
                      value="1000-5000"
                      checked={selectedPrice === "1000-5000"}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className={`checkbox__input ${checkboxInput}`}
                    />
                    <label
                      htmlFor="price1000-5000"
                      className={`checkbox__label ${checkboxLabel}`}
                    >
                      $1000 - $5000
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      id="price5000-100000"
                      name="price"
                      value="5000-100000"
                      checked={selectedPrice === "5000-100000"}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className={`checkbox__input ${checkboxInput}`}
                    />
                    <label
                      htmlFor="price5000-100000"
                      className={`checkbox__label ${checkboxLabel}`}
                    >
                      Over $5000
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </aside>
        <ul className={productsList}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProductsList;
