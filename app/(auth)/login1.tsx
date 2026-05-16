import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Input from "@/components/input";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme1";
import { useAuth } from "@/contexts/auth.Context";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import * as Icons from "phosphor-react-native";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, View } from "react-native";

const Login1 = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { login: loginUser } = useAuth();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Login", "Please fill all the fields");
      return;
    }

    setIsLoading(true);

    const res = await loginUser(email.trim(), password.trim());

    setIsLoading(false);

    if (!res.success) {
      Alert.alert("Login Failed", res.msg);
      return;
    }

    // optional safety (context already redirects)
    router.replace("/(tabs)");
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <BackButton />

        <View style={{ gap: 5, marginTop: spacingY._20 }}>
          <Typo size={30} fontWeight={"800"}>
            Hey,
          </Typo>
          <Typo size={30} fontWeight={"800"}>
            Welcome Back Boss
          </Typo>
        </View>

        {/* FORM */}
        <View style={styles.form}>
          <Typo size={16} color={colors.textLighter}>
            Login now to track all of your expenses
          </Typo>

          {/* EMAIL */}
          <Input
            placeholder="Enter your email"
            onChangeText={setEmail}
            icon={
              <Icons.EnvelopeSimple
                size={verticalScale(26)}
                color={colors.neutral300}
              />
            }
          />

          {/* PASSWORD */}
          <Input
            placeholder="Enter your password"
            secureTextEntry
            onChangeText={setPassword}
            icon={
              <Icons.LockSimple
                size={verticalScale(26)}
                color={colors.neutral300}
              />
            }
          />

          <Typo size={14} color={colors.text} style={{ alignSelf: "flex-end" }}>
            Forgot Password?
          </Typo>

          <Button loading={isLoading} onPress={handleSubmit}>
            <Typo fontWeight={"700"} color={colors.black} size={21}>
              Login
            </Typo>
          </Button>
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Typo size={15}>Don't have an account?</Typo>

        <Pressable onPress={() => router.push("/(auth)/register")}>
          <Typo size={15} fontWeight={"700"} color={colors.primary}>
            Sign up
          </Typo>
        </Pressable>
      </View>
    </ScreenWrapper>
  );
};

export default Login1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacingY._30,
    paddingHorizontal: spacingX._20,
  },

  form: {
    gap: spacingY._20,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});