"use client";

import { useCartStore } from "@/store/useCartStore";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const { cartItems } = useCartStore((state) => state);

  return (
    <header className="flex items-center justify-between py-3 ">
      <nav>ShopMe</nav>
      <ul className="flex items-center gap-6">
        <li>
          <Link href="/products">Products</Link>
        </li>
        <li>
          <Link href="/users">Users</Link>
        </li>
        <Link href="/posts">Posts</Link>
      </ul>
      <div className="relative">
        <Link href="/cart">
          <ShoppingCart />
          {cartItems?.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-300 rounded-full w-4 h-4 text-xs flex items-center justify-center">
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
