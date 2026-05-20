import { firestore } from "@/config/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./auth.Context";
import { useWallet } from "./wallet.Context";

/* ================= TYPES ================= */

type Transaction = {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  createdAt: number;
};

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (
    amount: number,
    type: "income" | "expense",
    category: string
  ) => Promise<void>;

  deleteTransaction: (transaction: Transaction) => Promise<void>;
};

/* ================= CONTEXT ================= */

const TransactionContext =
  createContext<TransactionContextType | null>(null);

/* ================= PROVIDER ================= */

export const TransactionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user } = useAuth();
  const { updateWallet } = useWallet();

  const [transactions, setTransactions] = useState<
    Transaction[]
  >([]);

  /* ================= REALTIME FIXED ================= */

  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(firestore, "transactions"),
      where("uid", "==", user.uid),
      orderBy("createdAt", "desc") // 🔥 IMPORTANT for UI refresh
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data: Transaction[] = snapshot.docs.map((d) => {
        const raw = d.data();

        return {
          id: d.id,
          amount: Number(raw.amount || 0), // 🔥 FIX
          type: raw.type,
          category: raw.category,
          createdAt: raw.createdAt,
        };
      });

      setTransactions([...data]); // 🔥 force refresh
    });

    return () => unsub();
  }, [user]);

  /* ================= ADD ================= */

  const addTransaction = async (
    amount: number,
    type: "income" | "expense",
    category: string
  ) => {
    if (!user?.uid) return;

    await addDoc(collection(firestore, "transactions"), {
      uid: user.uid,
      amount: Number(amount), // 🔥 FIX
      type,
      category,
      createdAt: Date.now(),
    });

    await updateWallet(amount, type);
  };

  /* ================= DELETE ================= */

  const deleteTransaction = async (
    transaction: Transaction
  ) => {
    if (!user?.uid) return;

    await deleteDoc(
      doc(firestore, "transactions", transaction.id)
    );

    // reverse wallet update
    const reverseType =
      transaction.type === "income"
        ? "expense"
        : "income";

    await updateWallet(
      Number(transaction.amount),
      reverseType
    );
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useTransactions = () => {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      "useTransactions must be used inside provider"
    );
  }

  return context;
};