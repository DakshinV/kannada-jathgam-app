import SpInAppUpdates, {
  IAUUpdateKind,
  StartUpdateOptions,
  IAUInstallStatus,
} from "sp-react-native-in-app-updates";
import { Platform, ToastAndroid } from "react-native";
import DeviceInfo from "react-native-device-info";

export const CheckForUpdate = async () => {
  const inAppUpdates = new SpInAppUpdates(
    false// isDebug
  );
  // curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
  try {
    if (Platform.OS === "android") {
      const installerPackageName = await DeviceInfo.getInstallerPackageName();
      if (installerPackageName !== "com.android.vending") {
        return;
      }
    }

    await inAppUpdates.checkNeedsUpdate().then((result) => {
      try {
        if (result.shouldUpdate) {
          ToastAndroid.show('Update is Available',ToastAndroid.LONG);
          // Alert.alert('update Available');
          let updateOptions: StartUpdateOptions = {};
          if (Platform.OS === "android") {
            // android only, on iOS the user will be promped to go to your app store page
            updateOptions = {
              updateType: IAUUpdateKind.IMMEDIATE,
            };
          }
          if (Platform.OS === "ios") {
            updateOptions = {
              title: "Update available",
              message:
                "There is a new version of the app available on the App Store, do you want to update it?",
              buttonUpgradeText: "Update",
              buttonCancelText: "Cancel",
            };
          }
          inAppUpdates.addStatusUpdateListener((downloadStatus) => {
            console.log("download status", downloadStatus);
            if (downloadStatus.status === IAUInstallStatus.DOWNLOADED) {
              console.log("downloaded");
              inAppUpdates.installUpdate();
              inAppUpdates.removeStatusUpdateListener((finalStatus) => {
                console.log("final status", finalStatus);
              });
            }
          });
          inAppUpdates.startUpdate(updateOptions);
        } 
        // else {
        //   Alert.alert('Not update Available');
        //   ToastAndroid.show('Update not Available',ToastAndroid.LONG);
        // }
      } catch (error) {
        console.log('inside error',error);
      }
    });
  } catch (error) {
    console.log('main error',error);
  }
};