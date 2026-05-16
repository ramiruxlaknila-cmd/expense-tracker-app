import React from "react";
import {
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

import { useTransactions } from "@/contexts/transactions.Context";
import { useWallet } from "@/contexts/wallet.Context";

import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Trash,
} from "phosphor-react-native";

import { colors } from "@/constants/theme1";

const Wallet = () => {
  const { wallet } = useWallet();
  const { transactions, deleteTransaction } = useTransactions();

  return (
    <ScreenWrapper>
      <ScrollView style={{ padding: 20 }}>

        <Typo size={32} fontWeight="800">
          Rs. {wallet?.balance ?? 0}
        </Typo>

        <Typo size={16} color={colors.textLight}>
          Balance
        </Typo>

        {/* TRANSACTIONS */}
        <View style={{ marginTop: 20, gap: 10 }}>
          {transactions.map((item) => (
            <View
              key={item.id}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 15,
                backgroundColor: "#222",
                borderRadius: 10,
              }}
            >
              <View style={{ flexDirection: "row", gap: 10 }}>
                {item.type === "income" ? (
                  <ArrowDownLeft color="green" />
                ) : (
                  <ArrowUpRight color="red" />
                )}

                <View>
                  <Typo color="#fff">{item.category}</Typo>
                  <Typo size={12} color="#aaa">
                    {item.type}
                  </Typo>
                </View>
              </View>

              <View style={{ flexDirection: "row", gap: 10 }}>
                <Typo color="#fff">
                  Rs. {item.amount}
                </Typo>

                <TouchableOpacity
                  onPress={() => deleteTransaction(item)}
                >
                  <Trash color="gray" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </ScreenWrapper>
  );
};

export default Wallet;