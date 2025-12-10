"use client";

import ProductCard from "@/components/molecules/ProductCard";
import ProductDetail from "@/components/molecules/ProductDetail";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import ProductService from "@/services/products.service";
import { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import { LoaderIcon } from "lucide-react";
import { useEffect, useState } from "react";

const ProductsIndex = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [productsList, setProductsList] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState<
    Product | null | undefined
  >();

  const [openDetail, setOpenDetail] = useState(false);

  // const debouncedSearchTerm = useDebounce(searchTerm, 400);

  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => ProductService.getAllProducts(),
  });

  const handleSearch = (newValue: string) => {
    setSearchTerm(newValue);
    if (newValue === "") {
      setProductsList(data?.products);
      return;
    }
    const tempFilter = data.products;
    const filteredList = tempFilter.filter((product: Product) => {
      return product.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
    setProductsList(filteredList);
  };

  const handleDetail = (product: Product) => {
    setSelectedProduct(product);
    setOpenDetail(true);
  };

  useEffect(() => {
    if (data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProductsList(data?.products);
    }
  }, [data]);

  return (
    <section>
      <h1 className="text-2xl">Products</h1>
      <p>All the products listed on our page</p>

      <div className="border p-5 rounded-2xl shadow-md mt-4">
        <h2>Filters:</h2>
        <label htmlFor="search">Search:</label>
        <Input
          className="max-w-[400px] ml-4"
          id="search"
          onChange={(e) => handleSearch(e.target.value)}
          value={searchTerm}
        />
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center h-screen">
          <LoaderIcon />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-15">
          {productsList?.length > 0 ? (
            productsList.map((product: Product) => (
              <ProductCard
                key={product.id}
                handleDetail={handleDetail}
                product={product}
              />
            ))
          ) : (
            <div className="flex items-center justify-center w-screen">
              No Products Found
            </div>
          )}
        </div>
      )}
      <ProductDetail
        open={openDetail}
        setOpen={setOpenDetail}
        product={selectedProduct}
      />
    </section>
  );
};

export default ProductsIndex;
