import { Text, TextProps } from "react-native";
import { cn } from "../../utils/cn";

interface TypographyProps extends TextProps {
  variant?: "h1" | "h2" | "h3" | "body" | "caption";
  weight?: "normal" | "medium" | "bold";
  className?: string;
}

export function Typography({
  variant = "body",
  weight = "normal",
  className,
  children,
  ...props
}: TypographyProps) {
  // Map our semantic variant to Tailwind classes
  const variantClasses = {
    h1: "text-4xl leading-tight",
    h2: "text-3xl leading-snug",
    h3: "text-2xl leading-normal",
    body: "text-base leading-relaxed",
    caption: "text-sm leading-none text-gray-500",
  }[variant];

  // Map our weight choice to Tailwind typography weights
  const weightClasses = {
    normal: "font-normal",
    medium: "font-medium",
    bold: "font-bold",
  }[weight];

  return (
    <Text
      className={cn(
        "text-slate-900 dark:text-slate-100",
        variantClasses,
        weightClasses,
        className,
      )}
      {...props}
    >
      {children}
    </Text>
  );
}
