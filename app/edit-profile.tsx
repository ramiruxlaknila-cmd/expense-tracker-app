import React, { useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingY } from "@/constants/theme1";
import { useAuth } from "@/contexts/auth.Context";
import { useRouter } from "expo-router";

import { firestore } from "@/config/firebase";
import * as ImagePicker from "expo-image-picker";
import { doc, updateDoc } from "firebase/firestore";
import { UserCircle } from "phosphor-react-native";

const EditProfile = () => {
  const router = useRouter();
  const { user, setUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [image, setImage] = useState<string | null>(user?.image || null);
  const [loading, setLoading] = useState(false);

  // 📸 PICK IMAGE
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // ☁️ CLOUDINARY UPLOAD
  const uploadToCloudinary = async (uri: string) => {
    const data = new FormData();

    data.append("file", {
      uri,
      type: "image/jpeg",
      name: "profile.jpg",
    } as any);

    data.append("upload_preset", "expense_image");
    data.append("cloud_name", "dvvspymzt");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dvvspymzt/image/upload",
      {
        method: "POST",
        body: data,
      }
    );

    const json = await res.json();
    return json.secure_url;
  };

  // 💾 SAVE PROFILE
  const handleSave = async () => {
    try {
      setLoading(true);

      let imageUrl = image;

      if (image && image.startsWith("file")) {
        imageUrl = await uploadToCloudinary(image);
      }

      const userRef = doc(firestore, "users", user?.uid as string);

      await updateDoc(userRef, {
        name,
        image: imageUrl ?? null,
      });

      // 🔥 update UI instantly
      setUser({
        ...user,
        name,
        image: imageUrl ?? null,
      });

      Alert.alert("Success", "Profile updated");
      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Typo size={26} fontWeight="800" color={colors.white}>
          Edit Profile
        </Typo>

        <TouchableOpacity onPress={pickImage} style={styles.avatar}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <UserCircle size={100} color={colors.primary} />
          )}
        </TouchableOpacity>

        <TextInput
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholder="Enter name"
          placeholderTextColor={colors.neutral500}
        />

        <Button loading={loading} onPress={handleSave}>
          <Typo color={colors.black} fontWeight="700">
            Save Changes
          </Typo>
        </Button>
      </View>
    </ScreenWrapper>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: spacingY._20,
    backgroundColor: colors.neutral900,
  },

  avatar: {
    alignItems: "center",
    marginTop: 10,
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  input: {
    backgroundColor: colors.neutral800,
    padding: 15,
    borderRadius: 12,
    color: colors.white,
    borderWidth: 1,
    borderColor: colors.neutral700,
  },
});