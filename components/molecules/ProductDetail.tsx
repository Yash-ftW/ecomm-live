"use client";

import { Product } from "@/types/product";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../ui/dialog";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "../ui/button";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "react-toastify";
import { format, formatDate } from "date-fns";

interface Props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  product: Product | null | undefined;
}

const ProductDetail = ({ open, setOpen, product }: Props) => {
  console.log("Product", product);
  const { addCartItems } = useCartStore((state) => state);

  const addToCart = (product: Product) => {
    addCartItems({
      ...product,
      quantity: 0,
    });
    toast.success("Added to Cart");
  };

  if (!product) return;

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
      }}
    >
      <div className="sr-only">
        <DialogTitle>Product Details</DialogTitle>
        <DialogDescription>Details About the Product</DialogDescription>
      </div>
      <DialogContent className="lg:min-w-[900px]">
        <h2 className="font-bricolage text-2xl font-bold">{product.title}</h2>
        <div className="flex items-start gap-4 lg:flex-row flex-col max-lg:max-h-[700px] overflow-auto ">
          <div className="max-w-[500px]">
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
              <div className=" text-3xl font-bold font-raleway">
                ${product?.price}
              </div>
            </div>
            <div className="px-4 py-2 bg-pink-300 rounded-full text-xs inline-block">
              {product.brand ?? product.category}
            </div>
            <div className="mt-4">{product.description}</div>
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <Star />
                {product.rating}
              </div>
              <div>Stock: {product.stock}</div>
            </div>

            <div className="flex items-center mt-4">
              <Button onClick={() => addToCart(product)}>
                Add to cart <ShoppingCart />
              </Button>
            </div>
          </div>
          <div className="bg-blue-200 p-6 rounded-lg max-md:mt-5 space-y-2 w-full ">
            <p>See what our customers say</p>
            <div className="divide-y-2">
              {product.reviews?.map((review, index) => (
                <div key={index} className=" p-2 rounded-md font-raleway">
                  <div className="text-xl font-bold">{review.reviewerName}</div>
                  <div className="text-xs">{review.reviewerEmail}</div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                      <Star className="text-xs" />
                      {review.rating}
                    </div>
                    |<div>{format(new Date(review?.date), "MMM dd, yyyy")}</div>
                  </div>
                  <div className="pl-2 mt-2">{review.comment}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetail;
