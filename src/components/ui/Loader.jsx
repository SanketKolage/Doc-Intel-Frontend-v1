function Loader({
    size = "md",
    text = "Loading...",
  }) {
    const sizes = {
      sm: "h-6 w-6",
      md: "h-10 w-10",
      lg: "h-14 w-14",
    };
  
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-8">
        <div
          className={`rounded-full border-4 border-blue-600 border-t-transparent animate-spin ${sizes[size]}`}
        />
  
        {text && (
          <p className="text-slate-600">
            {text}
          </p>
        )}
      </div>
    );
  }
  
  export default Loader;