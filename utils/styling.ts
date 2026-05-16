import { Dimensions, PixelRatio } from 'react-native';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
  SCREEN_WIDTH < SCREEN_HEIGHT
    ? [SCREEN_WIDTH, SCREEN_HEIGHT]
    : [SCREEN_HEIGHT, SCREEN_WIDTH];

const shortDimension = SCREEN_WIDTH < SCREEN_HEIGHT ? SCREEN_WIDTH : SCREEN_HEIGHT;
const longDimension = SCREEN_WIDTH > SCREEN_HEIGHT ? SCREEN_WIDTH : SCREEN_HEIGHT;

const guidelinbeBaseWidth = 375;
const guidelinbeBaseHeight = 812;

export const scale = (size: number) =>
    Math.round(
        PixelRatio.roundToNearestPixel(
            (shortDimension / guidelinbeBaseWidth) * ( size as number)
        )
    );

export const verticalScale = (size: number) =>
    Math.round(
        PixelRatio.roundToNearestPixel(
            (longDimension / guidelinbeBaseHeight) * (size as number)
        )
    );