import Typo from "@/components/Typo";
import { auth } from "@/config/firebase";
import { colors, spacingX, spacingY } from "@/constants/theme1";
import { useAuth } from "@/contexts/auth.Context";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import {
    Envelope,
    PencilSimple,
    SignOut,
    User,
} from "phosphor-react-native";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

const Profile = () => {
  const { user } = useAuth();
  const router = useRouter();

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Typo size={26} fontWeight="800" color={colors.white}>
          Profile
        </Typo>
        <Typo size={14} color={colors.textLighter}>
          Manage your account
        </Typo>
      </View>

      {/* PROFILE CARD */}
      <View style={styles.card}>
        <Image
          source={
            user?.image
              ? { uri: user.image }
              : require("phosphor-react-native")
          }
          style={styles.avatar}
        />

        <Typo size={20} fontWeight="700" color={colors.white}>
          {user?.name || "No Name"}
        </Typo>

        <View style={styles.row}>
          <Envelope size={18} color={colors.primary} />
          <Typo color={colors.textLighter}>{user?.email}</Typo>
        </View>
      </View>

      {/* ACTIONS */}
      <View style={styles.section}>

        <TouchableOpacity
          style={styles.item}
          onPress={() => router.push("/edit-profile")}
        >
          <PencilSimple size={20} color={colors.primary} />
          <Typo style={{ flex: 1 }} color={colors.white}>
            Edit Profile
          </Typo>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <User size={20} color={colors.primary} />
          <Typo style={{ flex: 1 }} color={colors.white}>
            Account Settings
          </Typo>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={logout}>
          <SignOut size={20} color={colors.rose} />
          <Typo style={{ flex: 1 }} color={colors.rose}>
            Logout
          </Typo>
        </TouchableOpacity>

      </View>

    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral900,
    padding: spacingX._20,
    gap: spacingY._20,
  },

  header: {
    marginTop: spacingY._10,
  },

  card: {
    backgroundColor: colors.neutral800,
    padding: spacingY._20,
    borderRadius: 20,
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.neutral700,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  section: {
    marginTop: spacingY._10,
    gap: 12,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.neutral800,
    padding: 15,
    borderRadius: 14,
    gap: 12,
  },
});