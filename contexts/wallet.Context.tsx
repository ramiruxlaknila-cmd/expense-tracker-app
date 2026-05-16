import { firestore } from "@/config/firebase";
import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
} from "firebase/firestore";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./auth.Context";

/* ================= TYPES ================= */

type Wallet = {
  balance: number;
  income: number;
  expenses: number;
};

type WalletContextType = {
  wallet: Wallet | null;
  updateWallet: (
    amount: number,
    type: "income" | "expense"
  ) => Promise<void>;
};

/* ================= CONTEXT ================= */

const WalletContext = createContext<WalletContextType | null>(null);

/* ================= PROVIDER ================= */

export const WalletProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user } = useAuth();
  const [wallet, setWallet] = useState<Wallet | null>(null);

  /* ================= LOAD WALLET ================= */
  useEffect(() => {
    const loadWallet = async () => {
      if (!user?.uid) return;

      try {
        const ref = doc(firestore, "wallets", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setWallet(snap.data() as Wallet);
        } else {
          // 🟢 CREATE WALLET IF NOT EXISTS
          const newWallet: Wallet = {
            balance: 0,
            income: 0,
            expenses: 0,
          };

          await setDoc(ref, newWallet);
          setWallet(newWallet);
        }
      } catch (error) {
        console.log("Wallet load error:", error);
      }
    };

    loadWallet();
  }, [user]);

  /* ================= UPDATE WALLET ================= */
  const updateWallet = async (
    amount: number,
    type: "income" | "expense"
  ) => {
    if (!user?.uid || !wallet) return;

    const ref = doc(firestore, "wallets", user.uid);

    let newBalance = wallet.balance;
    let newIncome = wallet.income;
    let newExpenses = wallet.expenses;

    if (type === "income") {
      newBalance += amount;
      newIncome += amount;
    } else {
      newBalance -= amount;
      newExpenses += amount;
    }

    const updated = {
      balance: newBalance,
      income: newIncome,
      expenses: newExpenses,
    };

    await updateDoc(ref, updated);
    setWallet(updated);
  };

  return (
    <WalletContext.Provider
      value={{
        wallet,
        updateWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error("useWallet must be used inside WalletProvider");
  }
  return context;
};