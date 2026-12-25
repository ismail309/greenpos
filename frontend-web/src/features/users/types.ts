export type UserRole = "ADMIN" | "CASHIER";

export type UserStatus = "ACTIVE" | "INACTIVE";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  lastLogin?: string;
  avatar?: string;
};
