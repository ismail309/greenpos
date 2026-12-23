type CategoryTabsProps = {
  active: string;
  onChange: (category: string) => void;
};

const categories = ["All", "Vegetables", "Fruits", "Others"];

function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div
      className="
        flex
        gap-2
        overflow-x-auto
        pb-2
      "
    >
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`
              rounded-full
              px-4
              py-2
              text-sm
              font-medium

              ${
                active === category
                  ? "bg-green-700 text-white"
                  : "bg-white border text-gray-600"
              }
            `}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
