import clsx from "clsx";

const variants = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white",

  secondary:
    "bg-slate-200 hover:bg-slate-300 text-slate-900",

  success:
    "bg-green-600 hover:bg-green-700 text-white",

  danger:
    "bg-red-600 hover:bg-red-700 text-white",

  outline:
    "border border-slate-300 hover:bg-slate-100 text-slate-900",

  ghost:
    "hover:bg-slate-100 text-slate-900",
};

const sizes = {
  sm: "px-3 py-2 text-sm",

  md: "px-4 py-2",

  lg: "px-6 py-3 text-lg",
};

function Button({
  children,

  variant = "primary",

  size = "md",

  fullWidth = false,

  loading = false,

  disabled = false,

  leftIcon: LeftIcon,

  rightIcon: RightIcon,

  className = "",

  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "rounded-xl font-medium transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",

        variants[variant],

        sizes[size],

        fullWidth && "w-full",

        className
      )}
      {...props}
    >
      {loading && (
        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
      )}

      {!loading && LeftIcon && (
        <LeftIcon size={18} />
      )}

      {children}

      {!loading && RightIcon && (
        <RightIcon size={18} />
      )}
    </button>
  );
}

export default Button;