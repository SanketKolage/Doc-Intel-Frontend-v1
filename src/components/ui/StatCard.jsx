const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    red: "bg-red-100 text-red-600",
    yellow: "bg-yellow-100 text-yellow-600",
    purple: "bg-purple-100 text-purple-600",
  };
  
  function StatCard({
    title,
    value,
    icon: Icon,
    color = "blue",
  }) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-500">
              {title}
            </p>
  
            <h2 className="mt-3 text-3xl font-bold">
              {value}
            </h2>
          </div>
  
          <div
            className={`rounded-xl p-4 ${
              colorClasses[color] ||
              colorClasses.blue
            }`}
          >
            <Icon size={28} />
          </div>
        </div>
      </div>
    );
  }
  
  export default StatCard;