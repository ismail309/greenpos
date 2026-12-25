import { useState } from "react";
import { toast } from "sonner";

import Button from "@/shared/components/common/Button";
import Select from "@/shared/components/common/Select";

import type { UserRole, User } from "../types";
import { userSchema } from "../schema";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (user: User) => void;
};

const UserFormModal = ({ open, onClose, onSubmit }: Props) => {
  const [form, setForm] = useState({
    firstName: "",

    lastName: "",

    email: "",

    phone: "",

    role: "CASHIER" as UserRole,

    password: "",

    confirmPassword: "",
  });

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    const result = userSchema.safeParse(form);

    if (!result.success) {
      toast.error(result.error.issues[0].message);

      return;
    }

    const newUser: User = {
      id: Date.now(),

      firstName: form.firstName,

      lastName: form.lastName,

      email: form.email,

      phone: form.phone,

      role: form.role,

      status: "ACTIVE",

      lastLogin: "Never",
    };

    onSubmit(newUser);

    setForm({
      firstName: "",

      lastName: "",

      email: "",

      phone: "",

      role: "CASHIER",

      password: "",

      confirmPassword: "",
    });
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/40
        p-4
      "
    >
      <div
        className="
          w-full
          max-w-lg
          max-h-[90vh]
          overflow-y-auto
          rounded-xl
          bg-white
          p-4
          shadow-xl
          sm:p-6
        "
      >
        {/* Header */}

        <div
          className="
            mb-6
            text-center
          "
        >
          <h2
            className="
              text-xl
              font-semibold
            "
          >
            Create New User
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-muted-foreground
            "
          >
            Add a new GreenPOS system user
          </p>
        </div>

        {/* Form */}

        <div
          className="
            space-y-4
          "
        >
          <div
            className="
              grid
              grid-cols-1
              gap-4
              sm:grid-cols-2
            "
          >
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First Name"
              className="
                w-full
                rounded-md
                border
                px-3
                py-2
                outline-none
                focus:ring-2
              "
            />

            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="
                w-full
                rounded-md
                border
                px-3
                py-2
                outline-none
                focus:ring-2
              "
            />
          </div>

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            type="email"
            className="
              w-full
              rounded-md
              border
              px-3
              py-2
              outline-none
              focus:ring-2
            "
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="
              w-full
              rounded-md
              border
              px-3
              py-2
              outline-none
              focus:ring-2
            "
          />

          <Select
            value={form.role}
            options={[
              {
                label: "Administrator",
                value: "ADMIN",
              },
              {
                label: "Cashier",
                value: "CASHIER",
              },
            ]}
            onChange={(value) =>
              setForm({
                ...form,
                role: value as UserRole,
              })
            }
          />

          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            type="password"
            className="
              w-full
              rounded-md
              border
              px-3
              py-2
              outline-none
              focus:ring-2
            "
          />

          <input
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            type="password"
            className="
              w-full
              rounded-md
              border
              px-3
              py-2
              outline-none
              focus:ring-2
            "
          />
        </div>

        {/* Actions */}

        <div
          className="
            mt-6
            flex
            flex-col-reverse
            gap-3
            sm:flex-row
            sm:justify-end
          "
        >
          <Button onClick={onClose}>Cancel</Button>

          <Button onClick={handleSubmit}>Create User</Button>
        </div>
      </div>
    </div>
  );
};

export default UserFormModal;
