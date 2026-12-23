import type { ReactNode } from "react";

import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;

  title: string;

  children: ReactNode;

  footer?: ReactNode;
};

function Modal({ open, onClose, title, children, footer }: ModalProps) {
  if (!open) {
    return null;
  }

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

        px-4
      "
    >
      <div
        className="
          w-full
          max-w-lg

          rounded-2xl

          bg-white

          shadow-xl
        "
      >
        {/* Header */}
        <div
          className="
            flex
            items-center
            justify-between

            border-b

            px-6
            py-4
          "
        >
          <h2
            className="
              text-lg
              font-semibold
            "
          >
            {title}
          </h2>

          <button
            onClick={onClose}
            className="
              rounded-lg
              p-1

              text-gray-500

              hover:bg-gray-100
            "
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div
          className="
            px-6
            py-5
          "
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            className="
              flex
              justify-end
              gap-3

              border-t

              px-6
              py-4
            "
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
