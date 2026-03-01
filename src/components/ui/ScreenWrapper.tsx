import {
  KeyboardAvoidingView,
  Platform,
  StyleProp,
  ViewStyle,
} from "react-native";
import { Edge, SafeAreaView } from "react-native-safe-area-context";
import { cn } from "../../utils/cn";

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  edges?: Edge[];
  useKeyboardAvoidingView?: boolean;
  className?: string;
}

export function ScreenWrapper({
  children,
  style,
  edges = ["top", "bottom", "left", "right"],
  useKeyboardAvoidingView = true,
  className,
}: ScreenWrapperProps) {
  const content = (
    <SafeAreaView
      edges={edges}
      style={[{ flex: 1 }, style]}
      className={cn(className)}
    >
      {children}
    </SafeAreaView>
  );

  if (useKeyboardAvoidingView) {
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {content}
      </KeyboardAvoidingView>
    );
  }

  return content;
}
