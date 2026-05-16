import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  ChartBar,
  House,
  User,
  Wallet,
} from "phosphor-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const icons = {
  index: House,
  statistics: ChartBar,
  wallet: Wallet,
  profile: User,
};

const CustomTabs = ({ state, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const Icon = icons[route.name as keyof typeof icons];

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name as never);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.tabItem}
          >
            {Icon && (
              <Icon
                size={24}
                color={isFocused ? "#a3e635" : "#777"}
                weight={isFocused ? "fill" : "regular"}
              />
            )}

            <Text
              style={{
                color: isFocused ? "#a3e635" : "#777",
                fontSize: 12,
                marginTop: 4,
              }}
            >
              {route.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default CustomTabs;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#111",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#222",
  },

  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});