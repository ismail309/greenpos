import { useEffect, useState } from "react";
import { toast } from "sonner";

import PageHeader from "@/shared/components/common/PageHeader";

import ProductGrid from "../components/ProductGrid";
import CartPanel from "../components/CartPanel";
import ReceiptPreview from "../components/ReceiptPreview";
import type { Product, CartItem, PaymentMethod, Sale } from "../types";

function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const [discount, setDiscount] = useState(0);

  const [paymentMethod, setPaymentMethod] = useState<
    "cash" | "jazzcash" | "easypaisa" | "bank_transfer"
  >("cash");

  const [paidAmount, setPaidAmount] = useState(0);

  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  function addToCart(product: Product) {
    setCart((previous) => {
      const existing = previous.find((item) => item.productId === product.id);

      if (existing) {
        return previous.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: Number(
                  (item.quantity + item.quantityStep).toFixed(3),
                ),
              }
            : item,
        );
      }

      return [
        ...previous,
        {
          productId: product.id,
          name: product.name,
          localName: product.localName,
          image: product.image,
          price: product.price,
          unit: product.unit,
          quantityStep: product.quantityStep,
          quantity: product.quantityStep,
        },
      ];
    });
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity < 0) {
      return;
    }

    setCart((previous) =>
      previous.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity,
            }
          : item,
      ),
    );
  }

  function removeItem(productId: number) {
    setCart((previous) =>
      previous.filter((item) => item.productId !== productId),
    );
  }

  const handleCompleteSale = (sale: Sale) => {
    if (sale.items.length === 0) {
      toast.success("Cart is empty");
      return;
    }
    setCompletedSale(sale);
    setCart([]);

    toast.success("Sale completed successfully");
  };

  useEffect(() => {
    if (cart.length === 0) {
      setDiscount(0);
      setPaidAmount(0);
      setPaymentMethod("cash");
    }
  }, [cart]);

  return (
    <div className="space-y-6">
      <PageHeader title="POS" description="Create a new sale" />

      <div
        className="
          grid
          gap-6
          xl:grid-cols-3
        "
      >
        <div
          className="
            xl:col-span-2
          "
        >
          <ProductGrid onAdd={addToCart} />
        </div>

        <div>
          <CartPanel
            cart={cart}
            updateQuantity={updateQuantity}
            removeItem={removeItem}
            discount={discount}
            setDiscount={setDiscount}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            paidAmount={paidAmount}
            setPaidAmount={setPaidAmount}
            onCompleteSale={handleCompleteSale}
          />

          {completedSale && (
            <ReceiptPreview
              sale={completedSale}
              onClose={() => setCompletedSale(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default POSPage;
