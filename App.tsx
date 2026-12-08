// c:\Users\user\KannadamJadagamApp\App.tsx
// AwesomeProject/App.tsx
// App.tsx
import React, {useState, useEffect, useCallback} from 'react';
import {StatusBar, Alert, ToastAndroid, Platform} from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo'
import Main from './Component/Mainpage';
import Page from "./Component/Page";
import FullHoroscopePurchasePage from './Component/FullHoroscopePurchasePage';
import  {CheckForUpdate} from "./Component/CheckForUpdate"
import kn from './Component/i18n/kn.json';


const Stack = createStackNavigator();


const App = () => {

        useEffect(()=>{
      CheckForUpdate()
  },[])

//     const [isUpdateVisible, setIsUpdateVisible] = useState(false);
//      const [latestVersion, setLatestVersion] = useState(null);
//      const [Playconsoleversion,setPlayconsoleversion]=useState("");

//     useEffect(() => {
//     checkForUpdate();
//   }, [latestVersion]);

//   const checkForUpdate = async () => {
//     try {
//       const currentVersion = VersionCheck.getCurrentVersion();
//       console.log("app v",currentVersion);
//       const response = await fetch('https://shineastrology.in/tamiljathagam-API/public/api/Kannada-App-Version');
//       const json = await response.json();
//       console.log("api",json);

//       if (json.status === 'success' && json.data.length > 0) {
//         const serverVersion = json.data[0].playstore_version;
//         const Appversion =json.data[0].app_version;
//         const play_console_version=json.data[0].play_console_version;
//          console.log("my_app",json.data[0].play_console_version);
//         AsyncStorage.setItem("playConsoleVersion",JSON.stringify(json.data[0].play_console_version));
//         // const Playconsoleversion = ;
//         console.log('Current version:',currentVersion);
//         console.log('serverVersion:',serverVersion);
//         console.log('Appversion:',Appversion);
//         // console.log("Playconsoleversion",Playconsoleversion) 

//         if ((currentVersion !=serverVersion ) || currentVersion != Appversion) {
//           setLatestVersion(serverVersion); 
//           setIsUpdateVisible(true); 
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching app version:", error);
//     }
//   };
//  const handleUpdate = () => {
//   // Alert.alert("Telugu Jadagam")
//     Linking.openURL('https://play.google.com/store/apps/details?id=com.kannadamjadagamapp&pcampaignid=web_share');
//   };
    

  const [isConnected, setIsConnected] = useState(true);

  const [showAlert, setShowAlert] = useState(false)
  useEffect(() => {
    console.log('hey i m here');
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? false);
    });

    return () => {
      unsubscribe();
};
},[]);

useEffect(() => {

    if (!isConnected) {
      console.log('NET IS NOT CONNECTED');
      setShowAlert(true);
    } else {
      console.log('net is connected');
    setShowAlert(false);
    }
  },[isConnected]);


const handleAlertOK = useCallback(async () => {
  try {
    const state = await NetInfo.fetch();
    const connected = state.isConnected ?? false;
    setIsConnected(connected);
    setShowAlert(!connected);

    if (connected) {
      if (Platform.OS === 'android') {
        ToastAndroid.show(kn.onlineNow, ToastAndroid.LONG);
      } else {
        Alert.alert(kn.onlineNow);
      }
    } else {
      Alert.alert(kn.noInternet, kn.checkInternet, [{text: kn.close}]);
    }
  } catch (error) {
    console.warn('Network status could not be checked:', error?.message);
    Alert.alert(kn.error, kn.tryAgain);
  }
}, []);

useEffect(() => {
  if (!showAlert) return;
  Alert.alert(
    kn.noInternet,
    kn.checkInternet,
    [{text: kn.retry, onPress: handleAlertOK}],
  );
}, [showAlert, handleAlertOK]);
  return (
    <>
    
    <SafeAreaProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Mainscreen'>
        <Stack.Screen name="Mainscreen" component={Main} options={{
          headerShown:false
        }}/>
        <Stack.Screen name="Page" component={Page} options={{
          headerShown:false
        }}/>
        <Stack.Screen name="FullHoroscopePurchase" component={FullHoroscopePurchasePage} options={{
          headerShown:false
        }}/>
      </Stack.Navigator>

      {/* <Modal isVisible={isUpdateVisible} style={styles.modal} backdropOpacity={0.55}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>New Update Available</Text>
          <Text style={styles.description}>ನೀವು ಬಳಸುತ್ತಿರುವ ಅಪ್ಲಿಕೇಶನ್ ಹಳೆಯ ಆವೃತ್ತಿಯಾಗಿದೆ. ಈ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಬಳಸಲು ನೀವು ಅದನ್ನು ನವೀಕರಿಸಬೇಕು.
 </Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
              <Text style={styles.updateText}>Update Now...!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal> */}
    </NavigationContainer>
    <StatusBar backgroundColor="#FFF7F1" barStyle="dark-content" />
    </SafeAreaProvider>
    </>
  )
}

export default App;



// import { View, Text } from 'react-native'
// import React from 'react'

// export default function App() {
//   return (
//     <View>
//       <Text>App</Text>
//     </View>
//   )
// }