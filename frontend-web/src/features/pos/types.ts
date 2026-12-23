export type Product = {
  id: number;
  name: string;
  localName?: string;
  category: string;
  price: number;
  unit: string;
  quantityStep: number;
  image?: string;
};

export type CartItem = {
  productId: number;
  name: string;
  localName?: string;
  image?: string;
  price: number;
  unit: string;
  quantityStep: number;
  quantity: number;
};

export type PaymentMethod = "cash" | "jazzcash" | "easypaisa" | "bank_transfer";

export type StoreInfo = {
  organizationName: string;
  branchName: string;
  contactNumber: string;
  logoUrl?: string;

  taxNumber?: string;
};

export type Sale = {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  gst: number;
  paymentMethod: PaymentMethod;
  paidAmount: number;
  change: number;
  invoiceNumber: string;
  createdAt: Date;
  store: StoreInfo;
};
