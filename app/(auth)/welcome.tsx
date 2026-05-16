import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import { colors, spacingX, spacingY } from "@/constants/theme1";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";

import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";


const Welcome = () => {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <View style={styles.container}>

        {/* TOP SECTION */}
        <View style={styles.top}>

          {/* SIGN IN */}
          <TouchableOpacity
            onPress={() => router.push("/login1")}
            style={styles.loginButton}
          >
            <Typo color={colors.textLight} fontWeight="500">
              Sign in
            </Typo>
          </TouchableOpacity>

          {/* IMAGE */}
          <Animated.Image
            entering={FadeIn.duration(500)}
            source={require("../../assets/images/welcome.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>

          {/* TITLE */}
          <Animated.View
            entering={FadeInDown.duration(800)}
            style={styles.titleContainer}
          >
            <Typo size={32} fontWeight="800" color={colors.white}>
              Take control
            </Typo>

            <Typo size={32} fontWeight="800" color={colors.white}>
              of your finances
            </Typo>
          </Animated.View>

          {/* DESCRIPTION */}
          <View style={styles.descContainer}>
            <Typo size={15} color={colors.textLight} style={styles.centerText}>
              Manage your money smarter, track expenses,
            </Typo>

            <Typo size={15} color={colors.textLight} style={styles.centerText}>
              and build a better financial future.
            </Typo>
          </View>

          {/* BUTTON */}
          <View style={styles.buttonContainer}>
            <Button onPress={() => router.push("/register")}>
              <Typo size={18} color={colors.black} fontWeight="700">
                Get Started
              </Typo>
            </Button>
          </View>

        </View>
      </View>
    </ScreenWrapper>
  );
};

export default Welcome;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    backgroundColor: colors.neutral900,
  },

  top: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: spacingY._10,
  },

  loginButton: {
    position: "absolute",
    top: 20,
    right: 20,
    padding: 10,
  },

  image: {
    width: "90%",
    height: verticalScale(280),
    marginTop: 40,
  },

  footer: {
    backgroundColor: colors.neutral800,
    paddingVertical: 40,
    paddingHorizontal: spacingX._25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
    gap: spacingY._20,
  },

  titleContainer: {
    alignItems: "center",
  },

  descContainer: {
    alignItems: "center",
    gap: 4,
  },

  centerText: {
    textAlign: "center",
  },

  buttonContainer: {
    width: "100%",
    marginTop: 10,
  },
});