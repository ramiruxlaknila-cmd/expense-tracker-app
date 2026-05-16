import React, { useState } from "react";
import { Alert, TextInput, View } from "react-native";

import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";

import { firestore } from "@/config/firebase";
import { useWallet } from "@/contexts/wallet.Context";
import { useRouter } from "expo-router";
import { addDoc, collection } from "firebase/firestore";

const AddIncome = () => {
  const { updateWallet } = useWallet();
  const router = useRouter();

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Salary");

  const handleAdd = async () => {
    if (!amount) {
      Alert.alert("Error", "Enter amount");
      return;
    }

    const value = Number(amount);

    // 1. Save transaction
    await addDoc(collection(firestore, "transactions"), {
      amount: value,
      category,
      type: "income",
      createdAt: Date.now(),
    });

    // 2. Update wallet balance
    await updateWallet(value, "income");

    Alert.alert("Success", "Money added!");
    router.back();
  };

  return (
    <ScreenWrapper>
      <View style={{ padding: 20, gap: 15 }}>

        <Typo size={22} fontWeight="800">
          Add Money
        </Typo>

        <TextInput
          placeholder="Enter amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          style={{
            padding: 15,
            backgroundColor: "#222",
            color: "#fff",
            borderRadius: 10,
          }}
        />

        <TextInput
          placeholder="Category (Salary, Bonus...)"
          value={category}
          onChangeText={setCategory}
          style={{
            padding: 15,
            backgroundColor: "#222",
            color: "#fff",
            borderRadius: 10,
          }}
        />

        <Button onPress={handleAdd}>
          <Typo color="black" fontWeight="700">
            Add Income
          </Typo>
        </Button>

      </View>
    </ScreenWrapper>
  );
};

export default AddIncome;