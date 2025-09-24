const { getDefaultConfig } = require("expo/metro-config");

const defaultConfig = getDefaultConfig(__dirname);

defaultConfig.resolver.extraNodeModules = {
  "@assets": __dirname + "/assets",
};

defaultConfig.resolver.assetExts.push("png", "jpg", "jpeg");

module.exports = defaultConfig;
