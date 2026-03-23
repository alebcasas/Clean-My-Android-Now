export default {
  name: "Clean My Android Now",
  slug: "clean-my-android-now",
  version: "1.0.0",
  orientation: "portrait",
  //   icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  splash: {
    backgroundColor: "#001a4d"
  },
  ios: {
    supportsTablet: true
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#001a4d"
    },
    package: "com.cleanmyandroidnow.app"
  },
  web: {
    //     favicon: "./assets/favicon.png"
  },

  plugins: [
    "expo-secure-store",
    [
      "react-native-iap",
      {
        "billing": true
      }
    ],
    [
      "expo-build-properties",
      {
        "android": {
          "minSdkVersion": 21
        }
      }
    ]
  ],
  scheme: "cleanmyandroidnow"
};
