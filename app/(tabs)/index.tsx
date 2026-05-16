import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import { useAuth } from "@/contexts/auth.Context";
import { useTransactions } from "@/contexts/transactions.Context";
import { useWallet } from "@/contexts/wallet.Context";

import {
  colors,
  radius,
  spacingX,
  spacingY,
} from "@/constants/theme1";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  Wallet,
} from "phosphor-react-native";

import { useRouter } from "expo-router";

const Home = () => {
  const { user } = useAuth();
  const { wallet } = useWallet();
  const { transactions } = useTransactions();

  const router = useRouter();

  const income = wallet?.income || 0;
  const expense = wallet?.expenses || 0;

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Typo size={22} color={colors.textLighter}>
              Hello 👋
            </Typo>

            <Typo size={28} fontWeight="800" color={colors.white}>
              {user?.name || "User"}
            </Typo>
          </View>

          <View style={styles.avatar}>
            <Wallet size={26} color={colors.primary} weight="fill" />
          </View>
        </View>

        {/* BALANCE CARD */}
        <View style={styles.card}>
          <Typo size={14} color={colors.textLighter}>
            Total Balance
          </Typo>

          <Typo size={34} fontWeight="800" color={colors.white}>
            Rs. {wallet?.balance || 0}
          </Typo>

          <View style={styles.row}>
            <View style={styles.stat}>
              <ArrowDownLeft size={18} color={colors.green} />
              <Typo color={colors.green}>
                + {income}
              </Typo>
            </View>

            <View style={styles.stat}>
              <ArrowUpRight size={18} color={colors.rose} />
              <Typo color={colors.rose}>
                - {expense}
              </Typo>
            </View>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.section}>
          <Typo size={18} fontWeight="700" color={colors.white}>
            Quick Actions
          </Typo>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => router.push("/add-transaction" as any)}
            >
              <Plus size={20} color={colors.black} />
              <Typo fontWeight="700" color={colors.black}>
                Add Transaction
              </Typo>
            </TouchableOpacity>
          </View>
        </View>

        {/* RECENT TRANSACTIONS */}
        <View style={styles.section}>
          <Typo size={18} fontWeight="700" color={colors.white}>
            Recent Activity
          </Typo>

          {transactions.length === 0 ? (
            <Typo color={colors.textLighter}>
              No transactions yet
            </Typo>
          ) : (
            transactions.slice(0, 5).map((item) => (
              <View key={item.id} style={styles.transaction}>
                <View>
                  <Typo color={colors.white}>
                    {item.category}
                  </Typo>
                  <Typo size={12} color={colors.textLighter}>
                    {item.type}
                  </Typo>
                </View>

                <Typo
                  color={item.type === "income" ? colors.green : colors.rose}
                  fontWeight="700"
                >
                  {item.type === "income" ? "+" : "-"} Rs. {item.amount}
                </Typo>
              </View>
            ))
          )}
        </View>

      </ScrollView>
    </ScreenWrapper>
  );
};

export default Home;
const styles = StyleSheet.create({
  container: {
    padding: spacingX._20,
    gap: spacingY._25,
    paddingBottom: spacingY._50,
    backgroundColor: colors.neutral900,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.neutral800,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: colors.neutral800,
    padding: spacingX._20,
    borderRadius: radius._20,
    gap: spacingY._10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  section: {
    gap: spacingY._15,
  },

  actions: {
    flexDirection: "row",
  },

  addBtn: {
    flexDirection: "row",
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: radius._15,
    gap: 10,
    alignItems: "center",
  },

  transaction: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.neutral800,
    padding: 15,
    borderRadius: radius._15,
  },
});