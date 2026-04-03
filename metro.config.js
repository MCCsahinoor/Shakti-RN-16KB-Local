const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const { withNativeWind } = require("nativewind/metro");
const { wrapWithReanimatedMetroConfig } = require("react-native-reanimated/metro-config");

// Get base Metro configuration
const defaultConfig = getDefaultConfig(__dirname);

const customConfig = {
  transformer: {
    ...defaultConfig.transformer,
    // Use Terser for better minification in release builds
    minifierPath: require.resolve("metro-minify-terser"),
    minifierConfig: {
      keep_classnames: false,
      keep_fnames: false,
      mangle: {
        toplevel: true,
      },
      output: {
        comments: false,
      },
    },
  },
  resolver: {
    ...defaultConfig.resolver,
  },
};

// Merge with default config
let config = mergeConfig(defaultConfig, customConfig);

// Wrap with Reanimated (for Fabric/Bridgeless mode)
config = wrapWithReanimatedMetroConfig(config);

// Add NativeWind (for Tailwind CSS support)
config = withNativeWind(config, { input: "./global.css" });

module.exports = config;
