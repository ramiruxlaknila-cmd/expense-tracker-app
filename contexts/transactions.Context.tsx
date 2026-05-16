import { firestore } from "@/config/firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./auth.Context";

type Transaction = {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  createdAt: number;
};

type TransactionContextType = {
  transactions: Transaction[];
};

const TransactionContext = createContext<TransactionContextType | null>(null);

export const TransactionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(firestore, "transactions"),
      where("uid", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Transaction[];

      setTransactions(data);
    });

    return () => unsub();
  }, [user]);

  return (
    <TransactionContext.Provider value={{ transactions }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) throw new Error("useTransactions must be used inside provider");
  return context;
};