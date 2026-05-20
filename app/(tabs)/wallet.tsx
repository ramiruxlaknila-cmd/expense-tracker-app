import React from "react";
import {
  ScrollView,
  TouchableOpacity,
  View
} from "react-native";

import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Plus,
  Wallet as WalletIcon,
} from "phosphor-react-native";

import {
  colors
} from "@/constants/theme1";

import { radius, spacingX, spacingY } from "@/constants/theme1";
import { useTransactions } from "@/contexts/transactions.Context";
import { useWallet } from "@/contexts/wallet.Context";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

const Wallet = () => {
  const { wallet } = useWallet();
  const { transactions } = useTransactions();
  const router = useRouter();

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Typo size={28} fontWeight="800" color={colors.white}>
              Wallet
            </Typo>

            <Typo size={14} color={colors.textLighter}>
              Manage your finances smartly
            </Typo>
          </View>

          <View style={styles.walletIcon}>
            <WalletIcon size={30} color={colors.primary} weight="fill" />
          </View>
        </View>

        {/* BALANCE CARD */}
        <View style={styles.balanceCard}>
          <Typo size={15} color={colors.textLight}>
            Total Balance
          </Typo>

          <Typo size={38} fontWeight="800" color={colors.white}>
            Rs. {wallet?.balance ?? 0}
          </Typo>

          <View style={styles.balanceStats}>

            {/* INCOME */}
            <View style={styles.statBox}>
              <View style={styles.iconCircleGreen}>
                <ArrowDownLeft size={18} color={colors.black} weight="bold" />
              </View>

              <View>
                <Typo size={13} color={colors.textLighter}>
                  Income
                </Typo>

                <Typo size={16} fontWeight="700" color={colors.green}>
                  + Rs. {wallet?.income ?? 0}
                </Typo>
              </View>
            </View>

            {/* EXPENSE */}
            <View style={styles.statBox}>
              <View style={styles.iconCircleRed}>
                <ArrowUpRight size={18} color={colors.white} weight="bold" />
              </View>

              <View>
                <Typo size={13} color={colors.textLighter}>
                  Expenses
                </Typo>

                <Typo size={16} fontWeight="700" color={colors.rose}>
                  - Rs. {wallet?.expenses ?? 0}
                </Typo>
              </View>
            </View>

          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.section}>
          <Typo size={18} fontWeight="700" color={colors.white}>
            Quick Actions
          </Typo>

          <View style={styles.actionsRow}>

            {/* ADD MONEY */}
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push("/add-income")}
            >
              <Plus size={22} color={colors.black} weight="bold" />

              <Typo size={14} fontWeight="700" color={colors.black}>
                Add Money
              </Typo>
            </TouchableOpacity>

            {/* EXPENSE */}
            <TouchableOpacity
              style={styles.actionBtnDark}
              onPress={() => router.push("/add-transaction")}
            >
              <ArrowUpRight size={22} color={colors.white} weight="bold" />

              <Typo size={14} fontWeight="700" color={colors.white}>
                Expense
              </Typo>
            </TouchableOpacity>

          </View>
        </View>

        {/* WALLET CARD */}
        <View style={styles.section}>
          <Typo size={18} fontWeight="700" color={colors.white}>
            My Wallet
          </Typo>

          <View style={styles.walletCard}>
            <View style={styles.walletCardTop}>
              <CreditCard size={24} color={colors.primary} weight="fill" />

              <Typo size={16} fontWeight="700" color={colors.white}>
                Main Wallet
              </Typo>
            </View>

            <Typo size={28} fontWeight="800" color={colors.white}>
              Rs. {wallet?.balance ?? 0}
            </Typo>

            <Typo size={13} color={colors.textLighter}>
              Personal balance
            </Typo>
          </View>
        </View>

        {/* RECENT TRANSACTIONS */}
        <View style={styles.section}>
          <Typo size={18} fontWeight="700" color={colors.white}>
            Recent Transactions
          </Typo>

          {transactions?.length === 0 ? (
            <Typo color={colors.textLighter}>
              No transactions yet
            </Typo>
          ) : (
            transactions?.slice(0, 5).map((item) => (
              <View key={item.id} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <View style={styles.transactionIcon}>
                    {item.type === "income" ? (
                      <ArrowDownLeft size={18} color={colors.green} />
                    ) : (
                      <ArrowUpRight size={18} color={colors.rose} />
                    )}
                  </View>

                  <View>
                    <Typo color={colors.white} fontWeight="600">
                      {item.category}
                    </Typo>

                    <Typo size={12} color={colors.textLighter}>
                      {item.type}
                    </Typo>
                  </View>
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

export default Wallet;

export const styles = StyleSheet.create({
  container: {
    padding: spacingX._20,
    gap: spacingY._25,
    paddingBottom: spacingY._50,
    backgroundColor: colors.neutral900,
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  walletIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.neutral800,
    justifyContent: "center",
    alignItems: "center",
  },

  /* BALANCE CARD */
  balanceCard: {
    backgroundColor: colors.neutral800,
    borderRadius: radius._20,
    padding: spacingX._20,
    gap: spacingY._20,
  },

  balanceStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconCircleGreen: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  iconCircleRed: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.rose,
    justifyContent: "center",
    alignItems: "center",
  },

  /* SECTIONS */
  section: {
    gap: spacingY._15,
  },

  /* QUICK ACTIONS */
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },

  actionBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: radius._15,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  actionBtnDark: {
    flex: 1,
    backgroundColor: colors.neutral800,
    paddingVertical: 16,
    borderRadius: radius._15,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  /* WALLET CARD */
  walletCard: {
    backgroundColor: colors.neutral800,
    borderRadius: radius._20,
    padding: spacingX._20,
    gap: spacingY._10,
  },

  walletCardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  /* TRANSACTIONS */
  transactionItem: {
    backgroundColor: colors.neutral800,
    borderRadius: radius._15,
    padding: spacingX._15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral700,
    justifyContent: "center",
    alignItems: "center",
  },
});