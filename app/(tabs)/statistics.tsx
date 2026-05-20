import React from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { PieChart } from "react-native-chart-kit";

import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import { useWallet } from "@/contexts/wallet.Context";

import {
  colors,
  radius,
  spacingX,
  spacingY,
} from "@/constants/theme1";

const screenWidth = Dimensions.get("window").width;

const Statistics = () => {
  const { wallet } = useWallet();

  const income = Number(wallet?.income || 0);
  const expenses = Number(wallet?.expenses || 0);
  const balance = Number(wallet?.balance || 0);

  const pieData = [
    {
      name: "Income",
      amount: income,
      color: "#4ade80",
      legendFontColor: "#fff",
      legendFontSize: 14,
    },
    {
      name: "Expenses",
      amount: expenses,
      color: "#f87171",
      legendFontColor: "#fff",
      legendFontSize: 14,
    },
  ];

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <Typo
            size={30}
            fontWeight="800"
            color={colors.white}
          >
            Statistics
          </Typo>

          <Typo
            size={14}
            color={colors.textLighter}
          >
            Financial overview
          </Typo>
        </View>

        {/* BALANCE */}
        <View style={styles.balanceCard}>
          <Typo
            size={15}
            color={colors.textLighter}
          >
            Current Balance
          </Typo>

          <Typo
            size={36}
            fontWeight="800"
            color={colors.white}
          >
            Rs. {balance}
          </Typo>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.incomeCard}>
            <Typo
              size={14}
              color={colors.textLighter}
            >
              Income
            </Typo>

            <Typo
              size={22}
              fontWeight="800"
              color={colors.green}
            >
              + Rs. {income}
            </Typo>
          </View>

          <View style={styles.expenseCard}>
            <Typo
              size={14}
              color={colors.textLighter}
            >
              Expenses
            </Typo>

            <Typo
              size={22}
              fontWeight="800"
              color={colors.rose}
            >
              - Rs. {expenses}
            </Typo>
          </View>
        </View>

        {/* PIE CHART */}
        <View style={styles.chartContainer}>
          <Typo
            size={20}
            fontWeight="700"
            color={colors.white}
          >
            Income vs Expenses
          </Typo>

          <PieChart
            data={pieData}
            width={screenWidth - 40}
            height={240}
            accessor="amount"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute
            chartConfig={{
              backgroundGradientFrom: "#111",
              backgroundGradientTo: "#111",
              color: (opacity = 1) =>
                `rgba(255,255,255,${opacity})`,
            }}
          />
        </View>

      </ScrollView>
    </ScreenWrapper>
  );
};

export default Statistics;

const styles = StyleSheet.create({
  container: {
    padding: spacingX._20,
    paddingBottom: spacingY._50,
    gap: spacingY._25,
    backgroundColor: colors.neutral900,
  },

  header: {
    gap: 4,
  },

  balanceCard: {
    backgroundColor: colors.neutral800,
    padding: spacingX._20,
    borderRadius: radius._20,
    gap: spacingY._10,
  },

  statsRow: {
    flexDirection: "row",
    gap: 12,
  },

  incomeCard: {
    flex: 1,
    backgroundColor: colors.neutral800,
    padding: spacingX._20,
    borderRadius: radius._20,
    gap: 8,
  },

  expenseCard: {
    flex: 1,
    backgroundColor: colors.neutral800,
    padding: spacingX._20,
    borderRadius: radius._20,
    gap: 8,
  },

  chartContainer: {
    backgroundColor: colors.neutral800,
    borderRadius: radius._20,
    paddingVertical: 20,
    alignItems: "center",
    gap: 20,
  },
});