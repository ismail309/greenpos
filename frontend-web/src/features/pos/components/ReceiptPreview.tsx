import type { Sale } from "../types";

import {
  formatCurrency,
  formatQuantity,
  formatDateTime,
} from "@/shared/utils/formatter";

type ReceiptPreviewProps = {
  sale: Sale;
  onClose: () => void;
};

export default function ReceiptPreview({ sale, onClose }: ReceiptPreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[380px] rounded-lg bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="text-center">
          {sale.store.logoUrl && (
            <img
              src={sale.store.logoUrl}
              alt={sale.store.organizationName}
              className="mx-auto mb-2 h-16 w-16 object-contain"
            />
          )}

          <h2 className="text-xl font-bold">{sale.store.organizationName}</h2>

          <p className="text-sm">{sale.store.branchName}</p>

          <p className="text-sm text-gray-500">{sale.store.contactNumber}</p>
          <p className="mt-2 text-xs text-gray-500">
            Date: {formatDateTime(sale.createdAt)}
          </p>

          <p className="text-xs text-gray-500">
            Invoice #: {sale.invoiceNumber}
          </p>
        </div>

        <div className="my-4 border-t" />

        {/* Items */}
        <div className="text-sm">
          {/* Header */}
          <div className="grid grid-cols-12 border-b pb-2 font-semibold">
            <span className="col-span-5">Item</span>

            <span className="col-span-2 text-center">Qty</span>

            <span className="col-span-2 text-right">Rate</span>

            <span className="col-span-3 text-right">Amount</span>
          </div>

          {/* Items */}
          {sale.items.map((item) => (
            <div
              key={item.productId}
              className="grid grid-cols-12 items-start py-2"
            >
              <div className="col-span-5">
                <div className="font-medium">
                  {item.name}
                  {item.localName && (
                    <span className="ml-1 text-gray-600">
                      ({item.localName})
                    </span>
                  )}
                </div>
              </div>

              <div className="col-span-2 text-center">
                {formatQuantity(item.quantity)} {item.unit}
              </div>

              <div className="col-span-2 text-right">{item.price}</div>

              <div className="col-span-3 text-right font-medium">
                {item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        <div className="my-4 border-t" />

        {/* Totals */}
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(sale.subtotal)}</span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>
            <span>{formatCurrency(sale.discount)}</span>
          </div>

          <div className="flex justify-between">
            <span>GST</span>
            <span>{formatCurrency(sale.gst)}</span>
          </div>

          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>{formatCurrency(sale.total)}</span>
          </div>
        </div>

        {/* Payment */}
        <div className="mt-4 space-y-1">
          <p>Payment: {sale.paymentMethod}</p>

          <p>Paid: {formatCurrency(sale.paidAmount)}</p>

          <p>Change: {formatCurrency(sale.change)}</p>
        </div>

        {/* Footer */}
        <div className="mt-6 border-t pt-4 text-center text-xs text-gray-500">
          <p>Thank you for shopping!</p>

          <p className="mt-2 font-medium">Powered by GreenPOS</p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 rounded bg-green-700 py-2 text-white hover:bg-green-800"
          >
            Print
          </button>

          <button onClick={onClose} className="flex-1 rounded border py-2">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
