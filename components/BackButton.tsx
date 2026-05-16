import { colors, radius } from '@/constants/theme1';
import { BackButtonProps } from '@/type';
import { verticalScale } from '@/utils/styling';
import { useRouter } from 'expo-router';
import { ArrowLeftIcon } from "phosphor-react-native";
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

const BackButton = ({ style, iconsize = 26 }: BackButtonProps) => {

    const router = useRouter();

    return (
        <TouchableOpacity
            onPress={() => {
                if (router.canGoBack()) {
                    router.back();
                } else {
                    router.push("/");
                }
            }}
            style={[styles.button, style]}
        >

            <ArrowLeftIcon
                size={verticalScale(iconsize)}
                color={colors.white}
                weight="bold"
            />

        </TouchableOpacity>

    )
}

export default BackButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.neutral600,
        alignSelf: 'flex-start',
        borderRadius: radius._12,
        borderCurve: 'continuous',
        padding: 5,
        marginTop: 20,
    }
})