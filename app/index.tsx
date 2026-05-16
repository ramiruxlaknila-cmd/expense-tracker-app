import { colors } from "@/constants/theme1";
import React from "react";
import { Image, StyleSheet, View } from "react-native";



const index = () => {
 // const router = useRouter();
 // useEffect(() => {
   //   setTimeout(() => {
   //       router.push('/(auth)/welcome');
   //   }, 2000);
 // }, []);//

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        resizeMode="contain"
        source={require("../assets/images/splashImage.png")}
      />
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.neutral900,
    },
   logo: {
   width: 150,
   height: 150,
   resizeMode: "contain",
}})