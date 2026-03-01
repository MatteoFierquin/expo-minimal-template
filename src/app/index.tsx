import { useColorScheme } from "nativewind";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, View } from "react-native";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { ScreenWrapper } from "../components/ui/ScreenWrapper";
import { Typography } from "../components/ui/Typography";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useLogin } from "../hooks/useLogin";
import { useAuthStore } from "../stores/useAuthStore";

export default function Index() {
  const { t } = useTranslation();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const { isAuthenticated, logout } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    data: user,
    isLoading: isLoadingUser,
    error,
  } = useCurrentUser(isAuthenticated);

  const {
    mutate: loginMutate,
    isPending: isLoggingIn,
    error: loginError,
  } = useLogin();

  const handleAuth = async () => {
    if (isAuthenticated) {
      await logout();
    } else {
      loginMutate({ email, password });
    }
  };

  return (
    <ScreenWrapper
      style={{ paddingHorizontal: 24, justifyContent: "center" }}
      className="bg-white dark:bg-slate-900"
    >
      <View className="flex-1 justify-center space-y-6 gap-6">
        <Typography variant="h1" weight="bold" className="text-center ">
          {t("welcome")}
        </Typography>

        {isAuthenticated && (
          <View className="bg-blue-50 dark:bg-slate-800 p-4 rounded-xl items-center border border-blue-100 dark:border-slate-700">
            <Typography weight="bold" className="mb-2">
              /me Response:
            </Typography>
            {isLoadingUser ? (
              <ActivityIndicator color="#3b82f6" />
            ) : error ? (
              <Typography variant="caption" className="text-red-500">
                Error fetching user data
              </Typography>
            ) : (
              <Typography variant="caption">
                {user
                  ? JSON.stringify(user, null, 2)
                  : "Mocking API... no data returned yet."}
              </Typography>
            )}
          </View>
        )}

        {!isAuthenticated && (
          <View className="space-y-4 gap-4">
            <Input
              label="Email address"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            {loginError && (
              <Typography className="text-red-500">
                {loginError.message}
              </Typography>
            )}
          </View>
        )}

        <View className="space-y-4 gap-4 mt-4">
          <Button
            label={isAuthenticated ? t("logout") : t("login")}
            onPress={handleAuth}
            isLoading={isLoggingIn}
            variant={isAuthenticated ? "danger" : "primary"}
          />
          <Button
            label={`Toggle Theme (${colorScheme})`}
            onPress={toggleColorScheme}
            variant="secondary"
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}
