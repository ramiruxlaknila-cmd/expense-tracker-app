import { colors } from "@/constants/theme1";
import { ScreenWrapperProps } from "@/type";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Dimensions, Platform, View, } from "react-native";

const { height} =  Dimensions.get('window');

const ScreenWrapper = ({ style, children }: ScreenWrapperProps) => {
const paddingTop = Platform.OS === "android" ? 20 : 50;
  return (
    <View
      style={[
        {
          paddingTop,
          flex: 1,
          backgroundColor: colors.neutral900,
        },
        style,
      ]}
    >
      <StatusBar style="light" />
      {children}
    </View>
  );
};

export default ScreenWrapper;
        
    




