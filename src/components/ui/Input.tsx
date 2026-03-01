import { TextInput, TextInputProps, View } from "react-native";
import { cn } from "../../utils/cn";
import { Typography } from "./Typography";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <View className="space-y-1">
      {label && (
        <Typography
          variant="caption"
          weight="medium"
          className="mb-1 ml-1 text-slate-700 dark:text-slate-300"
        >
          {label}
        </Typography>
      )}
      <TextInput
        className={cn(
          "px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100",
          error && "border-red-500 dark:border-red-500",
          className,
        )}
        placeholderTextColor="#9ca3af"
        {...props}
      />
      {error && (
        <Typography variant="caption" className="text-red-500 mt-1 ml-1">
          {error}
        </Typography>
      )}
    </View>
  );
}
