"use client";

import { Product, ProductWithCount } from "@/types/product";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ShoppingCart, Star } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "react-toastify";

interface Props {
  product: Product;
  handleDetail: (product: Product) => void;
}

const ProductCard = ({ handleDetail, product }: Props) => {
  const { addCartItems } = useCartStore((state) => state);

  const addToCart = (product: Product) => {
    addCartItems({
      ...product,
      quantity: 0,
    });

    toast.success("Added to Cart");
  };

  return (
    <div
      key={product.id}
      className="p-6 border rounded-md space-y-2 hover:shadow-md cursor-pointer transition-all duration-500"
      onClick={() => handleDetail(product)}
      role="button"
    >
      <div className="p-2 border rounded-md mb-5 relative">
        <Image
          src={product?.thumbnail ?? ""}
          alt={product.title}
          width={360}
          height={400}
        />
        {product?.stock < 1 && (
          <div className="absolute right-3 top-3">
            <Badge variant={"destructive"}>Out of Stock</Badge>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between">
        <h4 className="font-bricolage text-xl font-bold">{product.title}</h4>
        <div className=" text-3xl font-bold font-raleway">
          ${product?.price}
        </div>
      </div>
      <div className="px-4 py-2 bg-pink-300 rounded-full text-xs inline-block">
        {product.brand ?? product.category}
      </div>
      <div className="flex items-center gap-2">
        <Star />
        {product.rating}
      </div>
      <div className="flex items-center justify-end">
        <Button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
        >
          Add to cart <ShoppingCart />
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
