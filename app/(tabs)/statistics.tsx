import React from "react";
import { Dimensions, ScrollView, View } from "react-native";
import { BarChart, PieChart } from "react-native-chart-kit";

import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors } from "@/constants/theme1";
import { useTransactions } from "@/contexts/transactions.Context";

const screenWidth = Dimensions.get("window").width;

const Statistics = () => {
  const { transactions } = useTransactions();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const pieData = [
    {
      name: "Income",
      amount: income,
      color: "#4ade80",
      legendFontColor: "#fff",
      legendFontSize: 12,
    },
    {
      name: "Expense",
      amount: expense,
      color: "#f87171",
      legendFontColor: "#fff",
      legendFontSize: 12,
    },
  ];

  const chartData = {
    labels: ["Income", "Expense"],
    datasets: [{ data: [income, expense] }],
  };

  return (
    <ScreenWrapper>
      <ScrollView style={{ padding: 20 }}>

        <Typo size={26} fontWeight="800" color={colors.white}>
          Statistics
        </Typo>

        <Typo color={colors.textLighter}>
          Your financial overview
        </Typo>

        {/* PIE CHART */}
        <View style={{ marginTop: 30 }}>
          <Typo size={18} color={colors.white} fontWeight="700">
            Income vs Expense
          </Typo>

          <PieChart
            data={pieData}
            width={screenWidth - 40}
            height={220}
            accessor={"amount"}
            backgroundColor={"transparent"}
            paddingLeft={"15"}
            chartConfig={{
              color: () => "#fff",
            }}
            absolute
          />
        </View>

        {/* BAR CHART */}
        <View style={{ marginTop: 30 }}>
          <Typo size={18} color={colors.white} fontWeight="700">
            Overview
          </Typo>

          <BarChart
            data={chartData}
            width={screenWidth - 40}
            height={220}
            yAxisLabel="Rs "
            yAxisSuffix=""   // ✅ FIX
            chartConfig={{
              backgroundGradientFrom: "#111",
              backgroundGradientTo: "#111",
              decimalPlaces: 0,
              color: () => "#4ade80",
              labelColor: () => "#fff",
            }}
            style={{
              borderRadius: 12,
              marginTop: 10,
            }}
          />
        </View>

        {/* SUMMARY */}
        <View style={{ marginTop: 30 }}>
          <Typo size={18} color={colors.white} fontWeight="700">
            Summary
          </Typo>

          <View
            style={{
              marginTop: 10,
              padding: 15,
              backgroundColor: colors.neutral800,
              borderRadius: 12,
            }}
          >
            <Typo color={colors.green}>Income: Rs {income}</Typo>
            <Typo color={colors.rose}>Expense: Rs {expense}</Typo>
            <Typo color={colors.white}>
              Net: Rs {income - expense}
            </Typo>
          </View>
        </View>

      </ScrollView>
    </ScreenWrapper>
  );
};

export default Statistics;