import React, { useState } from "react";
import { Alert, TextInput, View } from "react-native";

import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import { firestore } from "@/config/firebase";
import { useWallet } from "@/contexts/wallet.Context";
import { useRouter } from "expo-router";
import { addDoc, collection } from "firebase/firestore";

const AddTransaction = () => {
  const { updateWallet } = useWallet();
  const router = useRouter();

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSave = async () => {
    if (!amount || !category) {
      Alert.alert("Error", "Fill all fields");
      return;
    }

    const value = Number(amount);

    const type: "income" | "expense" = "expense";

    // 1. Save transaction
    await addDoc(collection(firestore, "transactions"), {
      amount: value,
      category,
      type,
      createdAt: Date.now(),
    });

    // 2. Update wallet
    await updateWallet(value, type);

    Alert.alert("Success", "Transaction added");
    router.back();
  };

  return (
    <ScreenWrapper>
      <View style={{ padding: 20, gap: 15 }}>

        <Typo size={22} fontWeight="800">
          Add Transaction
        </Typo>

        <TextInput
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          style={{ padding: 15, backgroundColor: "#222", color: "#fff" }}
        />

        <TextInput
          placeholder="Category"
          value={category}
          onChangeText={setCategory}
          style={{ padding: 15, backgroundColor: "#222", color: "#fff" }}
        />

        <Button onPress={handleSave}>
          <Typo color="black" fontWeight="700">
            Save
          </Typo>
        </Button>

      </View>
    </ScreenWrapper>
  );
};

export default AddTransaction;