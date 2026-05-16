import React, { ReactNode } from 'react';
import {
    TextInputProps,
    TextProps,
    TextStyle,
    TouchableOpacityProps,
    ViewStyle
} from 'react-native';



export type ScreenWrapperProps = {
  children: React.ReactNode;
  style?: any;
};

export type ModalWrapperProps = {
    style?: ViewStyle;
    children: React.ReactNode;
    bg?: string;
};
export type accountOptionType = {
    style?: ViewStyle;
    children: React.ReactNode;
    bg?: string;
    routeName?:any;
};
export type TypoProps = {
    size?: number;
    color?: string;
    fontWeight?: TextStyle['fontWeight'];
    children: React.ReactNode;
    style?: TextStyle;
    textProps?: TextProps;
};

export type IconComponent = React.ComponentType<{
    height?: number;
    width?: number;
    color?: string;
    strokeWidth?: number;
    fill?: string;
}>;
export type IconProps = {
    name: string;
    color?: string;
    size?: number;
    strokeWidth?: number;
    fill?: string;
};
export type HeaderProps = {
    tytle?: string;
    style?: ViewStyle;
    lestIcon?: ReactNode;
    rightIcon?: ReactNode;
    
};
export type BackButtonProps = {
    style?: ViewStyle;
    iconsize?: number;
};
export type TransactionType = {
    id?: string;
    type: string;
    amount: number;
    category?: string;
    date: Date | string;
    description?: string;
    image?: any;
    uid:string;
    walletId: string;
};
export interface CustomButtonProps extends TouchableOpacityProps {
    style?: ViewStyle;
    onPress?: () => void;
    loading?: boolean;
    
    children: React.ReactNode;
};




export type InputProps = TextInputProps & {
  containerStyle?: any;
  inputStyle?: any;
  inputRef?: any;
  icon?: ReactNode;
};
export type AuthContextType = {
    user: UserType;
    setUser: Function;
    login: (
        email: string,
        password: string,
    ) => Promise<{ success: boolean; msg?: string }>;
    register: (
        email: string,
        password: string,
        name: string
    ) => Promise<{ success: boolean; msg?: string }>;
    updateuserData: (userId: string) => Promise<void>;
};
export type UserType = {
    uid?: string,
    eamil?: string | null;
    name: string | null;
    image?: any;
} | null;

