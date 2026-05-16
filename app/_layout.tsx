import { Stack } from "expo-router";
import React from "react";

import { AuthProvider } from "@/contexts/auth.Context";
import { TransactionProvider } from "@/contexts/transactions.Context";
import { WalletProvider } from "@/contexts/wallet.Context";

export default function RootLayout() {
  return (
    <AuthProvider>
      <WalletProvider>
        <TransactionProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </TransactionProvider>
      </WalletProvider>
    </AuthProvider>
  );
}