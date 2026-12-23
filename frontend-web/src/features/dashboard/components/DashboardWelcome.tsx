function DashboardWelcome() {
  return (
    <div
      className="
        rounded-2xl
        bg-green-900
        p-6
        text-white
        shadow-sm
      "
    >
      <h1
        className="
          text-2xl
          font-bold
        "
      >
        Good Morning, Admin 👋
      </h1>

      <p
        className="
          mt-2
          text-green-100
        "
      >
        Here is today's business summary for Main Branch
      </p>

      <div
        className="
          mt-4
          text-sm
          text-green-200
        "
      >
        Wednesday, December 23, 2026
      </div>
    </div>
  );
}

export default DashboardWelcome;
