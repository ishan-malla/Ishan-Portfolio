type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary";
};

const Button = ({ children, className, variant }: ButtonProps) => {
  const isVariant = variant === "primary";

  return (
    <button
      className={`flex items-center text-sm  px-5 py-3 cursor-pointer w-fit rounded-full font-semibold  ${isVariant ? "hover:bg-(--link) text-gray-50 bg-(--primary)" : "text-(--text) border border-gray-200 bg-(--primary-text) hover:bg-gray-50 "} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
