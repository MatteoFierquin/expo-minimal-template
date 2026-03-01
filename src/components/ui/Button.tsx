import {
  ActivityIndicator,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { cn } from "../../utils/cn";
import { Typography } from "./Typography";

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export function Button({
  label,
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses =
    "flex-row items-center justify-center rounded-xl active:opacity-80";

  const variantClasses = {
    primary: "bg-blue-600 dark:bg-blue-500",
    secondary: "bg-slate-200 dark:bg-slate-700",
    danger: "bg-red-500 dark:bg-red-600",
    ghost: "bg-transparent",
  }[variant];

  const sizeClasses = {
    sm: "py-2 px-4",
    md: "py-3 px-6",
    lg: "py-4 px-8",
  }[size];

  const textVariantClasses = {
    primary: "text-white",
    secondary: "text-slate-900 dark:text-slate-100",
    danger: "text-white",
    ghost: "text-blue-600 dark:text-blue-400",
  }[variant];

  const isDisabled = disabled || isLoading;

  return (
    <TouchableOpacity
      disabled={isDisabled}
      className={cn(
        baseClasses,
        variantClasses,
        sizeClasses,
        isDisabled && "opacity-50",
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === "secondary" ? "#64748B" : "#FFFFFF"}
          className="mr-2"
        />
      ) : null}
      <Typography
        weight="medium"
        className={cn(textVariantClasses, "text-center")}
      >
        {label}
      </Typography>
    </TouchableOpacity>
  );
}
