type PagePlaceholderProps = {
  title: string;
};

function PagePlaceholder({ title }: PagePlaceholderProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        bg-white
        p-8
        shadow-sm
      "
    >
      <h1
        className="
          text-2xl
          font-semibold
        "
      >
        {title}
      </h1>

      <p
        className="
          mt-2
          text-gray-500
        "
      >
        {title} module will be implemented here.
      </p>
    </div>
  );
}

export default PagePlaceholder;
