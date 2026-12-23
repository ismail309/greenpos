import { Plus } from "lucide-react";

type ProductCardProps = {
  name: string;
  localName?: string;
  category: string;
  price: number;
  unit: string;
  image?: string;

  onAdd: () => void;
};

function ProductCard({
  name,
  localName,
  category,
  price,
  unit,
  image,
  onAdd,
}: ProductCardProps) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        bg-white
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Product Image */}

      <div
        className="
          flex
          h-36
          items-center
          justify-center
          bg-green-50
        "
      >
        {image ? (
          <img
            src={image}
            alt={name}
            className="
              h-full
              w-full
              object-cover
            "
          />
        ) : (
          <span
            className="
              text-5xl
            "
          >
            🥬
          </span>
        )}
      </div>

      {/* Content */}

      <div
        className="
          p-4
        "
      >
        <span
          className="
            rounded-full
            bg-green-100
            px-3
            py-1
            text-xs
            font-medium
            text-green-700
          "
        >
          {category}
        </span>

        <h3
          className="
            mt-3
            line-clamp-2
            text-base
            font-semibold
            text-gray-800
            truncate
        "
        >
          {name}

          {localName && (
            <span
              className="
                ml-1
               text-base
                font-semibold
                text-gray-500
            "
            >
              ({localName})
            </span>
          )}
        </h3>

        <p
          className="
            mt-1
            text-lg
            font-bold
            text-green-700
          "
        >
          Rs {price}
          <span
            className="
              text-sm
              font-normal
              text-gray-500
            "
          >
            /{unit}
          </span>
        </p>

        <button
          onClick={onAdd}
          className="
            mt-4
            flex
            w-full
            items-center
            justify-center
            gap-2

            rounded-xl

            bg-green-700

            py-2.5

            text-sm
            font-medium

            text-white

            transition

            hover:bg-green-800
          "
        >
          <Plus size={18} />
          Add
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
