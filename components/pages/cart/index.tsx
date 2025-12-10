"use client";

import { Button } from "@/components/ui/button";
import { Item, ItemDescription, ItemTitle } from "@/components/ui/item";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const CartIndex = () => {
  const {
    cartItems,
    removeAllCartItem,
    addCartItems,
    reduceCartItem,
    clearCart,
  } = useCartStore((state) => state);

  const router = useRouter();

  const handleRemove = (id: number) => {
    removeAllCartItem(id);
    toast.success("Item Removed Successfully");
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePurchase = () => {
    clearCart();
    toast.success("Items Purchased");
    router.push("/products");
  };

  return (
    <div>
      <h1 className="text-2xl mb-10">Cart</h1>
      {cartItems?.length < 1 ? (
        <div>Add Items to Cart to show here</div>
      ) : (
        <>
          <div className="space-y-2">
            {cartItems?.map((item) => (
              <Item
                key={item.id}
                className="flex items-center justify-between border border-black"
              >
                <div className="flex items-center gap-2">
                  <div>
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={200}
                      height={200}
                    />
                  </div>
                  <div>
                    <ItemTitle className="text-xl">{item.title}</ItemTitle>
                    <div>
                      <ItemDescription>
                        <span className="font-raleway text-xl font-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <span className="flex items-center gap-2">
                          <Button
                            onClick={() => reduceCartItem(item.id)}
                            disabled={item.quantity === 1}
                          >
                            -
                          </Button>
                          <span className="text-base border-black rounded-md p-4">
                            {item?.quantity}
                          </span>
                          <Button
                            onClick={() => addCartItems(item)}
                            disabled={item.quantity === item.stock}
                          >
                            +
                          </Button>
                        </span>
                      </ItemDescription>
                    </div>
                  </div>
                </div>

                <Button
                  variant={"destructive"}
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </Button>
              </Item>
            ))}
          </div>
          <div className="flex justify-end  w-full">
            <Table className="max-w-[400px] mt-4  justify-self-end-safe">
              <TableBody>
                <TableRow>
                  <TableCell>Subtotal</TableCell>
                  <TableCell>$ {totalPrice.toFixed()}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Tax</TableCell>
                  <TableCell>$ {0.1 * Number(totalPrice.toFixed())}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Grand Total</TableCell>
                  <TableCell>
                    ${" "}
                    {0.1 * Number(totalPrice.toFixed()) +
                      Number(totalPrice.toFixed())}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell />
                  <TableCell className="flex items-center justify-end">
                    <Button variant={"default"} onClick={handlePurchase}>
                      Purchase
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </>
      )}
    </div>
  );
};

export default CartIndex;
