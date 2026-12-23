import type { PaymentMethod, CartItem } from "../types";

type CartPanelProps = {
  cart: CartItem[];

  updateQuantity: (productId: number, quantity: number) => void;

  removeItem: (productId: number) => void;

  discount: number;

  setDiscount: (value: number) => void;

  paymentMethod: PaymentMethod;

  setPaymentMethod: (value: PaymentMethod) => void;

  paidAmount: number;

  setPaidAmount: (value: number) => void;

  onCompleteSale: (sale: {
    items: CartItem[];
    subtotal: number;
    discount: number;
    total: number;
    paymentMethod: PaymentMethod;
    paidAmount: number;
    change: number;
  }) => void;
};

function CartPanel({
  cart,
  updateQuantity,
  removeItem,
  discount,
  setDiscount,
  paymentMethod,
  setPaymentMethod,
  paidAmount,
  setPaidAmount,
  onCompleteSale,
}: CartPanelProps) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const total = subtotal - discount;

  const change = paidAmount > total ? paidAmount - total : 0;

  return (
    <div
      className="
        flex
        flex-col
        rounded-2xl
        border
        bg-white
        p-5
        shadow-sm
      "
    >
      {/* Cart Header */}
      <div
        className="
          mb-4
          flex
          items-center
          justify-between
        "
      >
        <div>
          <h2
            className="
              text-lg
              font-semibold
            "
          >
            🛒 Current Sale
          </h2>

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            {cart.length} {cart.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {/* Cart Items */}
      <div
        className="
          space-y-3
        "
      >
        {cart.length === 0 ? (
          <div
            className="
              py-8
              text-center
              text-gray-400
            "
          >
            No items added
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.productId}
              className="
                rounded-xl
                border
                p-3
              "
            >
              <div
                className="
                  flex
                  justify-between
                  gap-3
                "
              >
                <div>
                  <div className="font-medium">
                    {item.name}

                    {item.localName && ` (${item.localName})`}
                  </div>

                  <div
                    className="
                      text-sm
                      text-gray-500
                    "
                  >
                    Rs {item.price} / {item.unit}
                  </div>

                  <div
                    className="
                      text-sm
                      font-medium
                    "
                  >
                    Amount: Rs {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                  "
                >
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        Number((item.quantity - item.quantityStep).toFixed(3)),
                      )
                    }
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      border
                      bg-red-50
                      text-red-700
                      hover:bg-red-100
                    "
                  >
                    -
                  </button>

                  <input
                    type="number"
                    step={item.quantityStep}
                    value={item.quantity}
                    onChange={(e) => {
                      const value = e.target.value;

                      if (value === "") {
                        return;
                      }

                      updateQuantity(item.productId, Number(value));
                    }}
                    className="
                      h-9
                      w-20
                      rounded-lg
                      border
                      px-2
                      text-center
                    "
                  />

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        Number((item.quantity + item.quantityStep).toFixed(3)),
                      )
                    }
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      border
                      bg-green-50
                      text-green-700
                      hover:bg-green-100
                    "
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.productId)}
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-lg
                      bg-red-100
                      text-red-700
                      hover:bg-red-200
                    "
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Checkout Section */}
      <div
        className="
          mt-4
          space-y-3
          border-t
          pt-4
        "
      >
        <div
          className="
            flex
            justify-between
          "
        >
          <span>Subtotal</span>

          <span>Rs {subtotal.toFixed(2)}</span>
        </div>

        <div>
          <label className="text-sm">Discount</label>

          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value))}
            className="
              mt-1
              w-full
              rounded-lg
              border
              px-3
              py-2
            "
          />
        </div>

        <div
          className="
            flex
            justify-between
            text-lg
            font-semibold
          "
        >
          <span>Total</span>

          <span>Rs {total.toFixed(2)}</span>
        </div>

        <div>
          <label className="text-sm">Payment Method</label>

          <div
            className="
              mt-2
              grid
              grid-cols-2
              gap-2
            "
          >
            {[
              ["cash", "Cash"],
              ["jazzcash", "JazzCash"],
              ["easypaisa", "EasyPaisa"],
              ["bank_transfer", "Bank"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setPaymentMethod(value as PaymentMethod)}
                className={`
                  rounded-lg
                  border
                  px-3
                  py-2
                  ${paymentMethod === value ? "bg-green-700 text-white" : ""}
                `}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm">Paid Amount</label>

          <input
            type="number"
            value={paidAmount}
            onChange={(e) => setPaidAmount(Number(e.target.value))}
            className="
              mt-1
              w-full
              rounded-lg
              border
              px-3
              py-2
            "
          />
        </div>

        <div
          className="
            flex
            justify-between
          "
        >
          <span>Change</span>

          <span>Rs {change.toFixed(2)}</span>
        </div>

        <button
          onClick={() =>
            onCompleteSale({
              items: cart,
              subtotal,
              discount,
              total,
              paymentMethod,
              paidAmount,
              change,
              store: {
                organizationName: "Punjab Vegetable & Fruit Shop",
                branchName: "Main Branch, Collge Road, Lahore",
                contactNumber: "0300-1234567",
                logoUrl: "/public/logo/logo-green.png",
              },
              gst: 0,
              invoiceNumber: "INV-000001",
              createdAt: new Date(),
            })
          }
          disabled={cart.length === 0}
          className="
            w-full
            rounded-xl
            bg-green-700
            py-3
            font-semibold
            text-white
            disabled:opacity-50
          "
        >
          Complete Sale
        </button>
      </div>
    </div>
  );
}

export default CartPanel;
