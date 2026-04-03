/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// DM Sans font family
export const DMSans = {
  regular: 'DMSans-Regular',
  regularItalic: 'DMSans-RegularItalic',
  medium: 'DMSans-Medium',
  mediumItalic: 'DMSans-MediumItalic',
  bold: 'DMSans-Bold',
  boldItalic: 'DMSans-BoldItalic',
};

export const Fonts = Platform.select({
  ios: {
    /** DM Sans as default sans font */
    sans: DMSans.regular,
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** DM Sans for rounded style */
    rounded: DMSans.regular,
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    /** DM Sans as default sans font */
    sans: DMSans.regular,
    serif: 'serif',
    /** DM Sans for rounded style */
    rounded: DMSans.regular,
    mono: 'monospace',
  },
  web: {
    /** DM Sans as default sans font */
    sans: "'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    /** DM Sans for rounded style */
    rounded:
      "'DM Sans', 'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
