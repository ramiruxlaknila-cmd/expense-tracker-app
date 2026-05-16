import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Input from "@/components/input";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme1";
import { useAuth } from "@/contexts/auth.Context";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { EnvelopeSimple, Lock, User } from "phosphor-react-native";

const Register = () => {
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const { register: registerUser } = useAuth();

  const handleSubmit = async () => {
    const name = nameRef.current.trim();
    const email = emailRef.current.trim();
    const password = passwordRef.current.trim();

    if (!name || !email || !password) {
      Alert.alert("Sign up", "Please fill all the fields");
      return;
    }

    try {
      setIsLoading(true);

      const res = await registerUser(email, password, name);

      if (!res.success) {
        Alert.alert("Sign Up", res.msg);
        return;
      }

      Alert.alert("Success", "Account created successfully!");
      router.replace("/(auth)/login1");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      {/* KEYBOARD FIX WRAPPER */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            
            <BackButton />

            {/* TITLE */}
            <View style={{ gap: 5, marginTop: spacingY._20 }}>
              <Typo size={30} fontWeight={"800"}>
                Lets
              </Typo>
              <Typo size={30} fontWeight={"800"}>
                Get started
              </Typo>
            </View>

            {/* FORM */}
            <View style={styles.form}>
              <Typo size={16} color={colors.textLighter}>
                Create an account to track all of your expenses
              </Typo>

              {/* NAME */}
              <Input
                placeholder="Enter your name"
                onChangeText={(v) => (nameRef.current = v)}
                icon={<User size={24} color={colors.neutral300} />}
              />

              {/* EMAIL */}
              <Input
                placeholder="Enter your email"
                onChangeText={(v) => (emailRef.current = v)}
                icon={<EnvelopeSimple size={24} color={colors.neutral300} />}
              />

              {/* PASSWORD */}
              <Input
                placeholder="Enter your password"
                secureTextEntry
                onChangeText={(v) => (passwordRef.current = v)}
                icon={<Lock size={24} color={colors.neutral300} />}
              />

              <Button loading={isLoading} onPress={handleSubmit}>
                <Typo fontWeight={"700"} color={colors.black} size={21}>
                  Sign Up
                </Typo>
              </Button>
            </View>

            {/* FOOTER (FIXED - NO JUMPING) */}
            <View style={styles.footer}>
              <Typo size={15}>Already have an account?</Typo>

              <Pressable onPress={() => router.navigate("/(auth)/login1")}>
                <Typo size={15} fontWeight={"700"} color={colors.primary}>
                  Login
                </Typo>
              </Pressable>
            </View>

          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacingX._20,
    justifyContent: "space-between", // ⭐ FIX FOOTER JUMP ISSUE
  },

  form: {
    gap: spacingY._20,
    flex: 1,
    marginTop: spacingY._20,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    paddingBottom: 20,
  },
});