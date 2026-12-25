import { useState } from "react";

import Button from "@/shared/components/common/Button";
import Select from "@/shared/components/common/Select";

import type { User, UserRole } from "../types";

type Props = {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSubmit: (user: User) => void;
};

const EditUserModal = ({ open, user, onClose, onSubmit }: Props) => {
  const [form, setForm] = useState<User | null>(user);

  if (!open || !form) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!form) return;

    onSubmit(form);

    onClose();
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
            Edit User
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-muted-foreground
            "
          >
            Update user information
          </p>
        </div>

        {/* Form */}

        <div className="space-y-4">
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
            value={form.phone || ""}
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

          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
};

export default EditUserModal;
