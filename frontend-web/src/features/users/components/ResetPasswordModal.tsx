import { useState } from "react";

import { toast } from "sonner";

import Button from "@/shared/components/common/Button";

type Props = {
  open: boolean;
  userId: number | null;
  onClose: () => void;
};

const ResetPasswordModal = ({ open, userId, onClose }: Props) => {
  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");

      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");

      return;
    }

    toast.success(`Password reset successfully for user ${userId}`);

    setPassword("");

    setConfirmPassword("");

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
          max-w-md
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
            text-center
          "
        >
          <h2
            className="
              text-xl
              font-semibold
            "
          >
            Reset Password
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-muted-foreground
            "
          >
            Create a new password for this user
          </p>
        </div>

        {/* Inputs */}

        <div
          className="
            mt-6
            space-y-4
          "
        >
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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

          <Button onClick={handleSubmit}>Update Password</Button>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordModal;
