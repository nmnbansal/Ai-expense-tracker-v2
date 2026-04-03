import { Dimensions } from "react-native";
import { Colors } from "./colors";

const { width, height } = Dimensions.get("window");

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const horizontalScale = (size: number): number => (width / guidelineBaseWidth) * size;
export const verticalScale = (size: number): number => (height / guidelineBaseHeight) * size;
export const scale = (size: number): number => size + (horizontalScale(size) - size) * 0.5;

export const spacing = {
  xxs: scale(4),
  xs: scale(8),
  sm: scale(12),
  md: scale(16),
  lg: scale(20),
  xl: scale(24),
  xxl: scale(32)
} as const;

export const fontSizes = {
  xs: scale(12),
  sm: scale(14),
  md: scale(16),
  lg: scale(18),
  xl: scale(22),
  xxl: scale(28),
  xxxl: scale(34)
} as const;

export const radius = {
  sm: scale(10),
  md: scale(14),
  lg: scale(18),
  xl: scale(24),
  round: scale(999)
} as const;

export const iconSize = {
  sm: scale(16),
  md: scale(20),
  lg: scale(24),
  xl: scale(30)
} as const;

export const shadow = {
  card: {
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.08,
    shadowRadius: scale(6),
    elevation: 3
  }
};
