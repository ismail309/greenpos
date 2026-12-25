import Button from "./Button";

type Props = {
  open: boolean;

  title: string;

  description: string;

  confirmText?: string;

  onConfirm: () => void;

  onClose: () => void;
};

const ConfirmModal = ({
  open,
  title,
  description,
  confirmText = "Confirm",
  onConfirm,
  onClose,
}: Props) => {
  if (!open) return null;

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
            {title}
          </h2>

          <p
            className="
              mt-2
              text-sm
              text-muted-foreground
            "
          >
            {description}
          </p>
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

          <Button onClick={onConfirm}>{confirmText}</Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
