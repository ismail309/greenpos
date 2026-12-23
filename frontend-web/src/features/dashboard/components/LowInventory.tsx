const inventoryItems = [
  {
    name: "Tomato",
    quantity: "5 kg",
  },
  {
    name: "Potato",
    quantity: "8 kg",
  },
  {
    name: "Apple",
    quantity: "3 kg",
  },
  {
    name: "Onion",
    quantity: "10 kg",
  },
];

function LowInventory() {
  return (
    <section
      className="
        rounded-2xl
        border
        bg-white
        p-6
        shadow-sm
      "
    >
      {/* Header */}
      <div
        className="
          flex
          items-center
          justify-between
        "
      >
        <h2
          className="
            text-lg
            font-semibold
          "
        >
          Low Inventory
        </h2>

        <button
          className="
            text-sm
            text-green-700
            hover:underline
          "
        >
          View All
        </button>
      </div>

      {/* Items */}
      <div
        className="
          mt-5
          space-y-3
        "
      >
        {inventoryItems.map((item) => (
          <div
            key={item.name}
            className="
              flex
              items-center
              justify-between
              rounded-xl
              bg-gray-50
              px-4
              py-3
            "
          >
            <span
              className="
                font-medium
              "
            >
              {item.name}
            </span>

            <span
              className="
                text-sm
                font-semibold
                text-red-600
              "
            >
              {item.quantity}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LowInventory;
