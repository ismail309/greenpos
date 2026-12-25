import type { User } from "./types";

export const users: User[] = [
  {
    id: 1,
    firstName: "Ismail",
    lastName: "Ahmed",
    email: "admin@greenpos.com",
    phone: "03001234567",
    role: "ADMIN",
    status: "ACTIVE",
    lastLogin: "Today",
  },
  {
    id: 2,
    firstName: "Ali",
    lastName: "Khan",
    email: "cashier@greenpos.com",
    phone: "03009876543",
    role: "CASHIER",
    status: "ACTIVE",
    lastLogin: "Yesterday",
  },
];
