// Component/Email/email.jsx
// const signIn = async () => {
//     try {
//       await GoogleSignin.hasPlayServices();
//       const user = await GoogleSignin.signIn();
//       console.log('User Info:', user);
//       console.log('User Info:', user.data.user.name);
//       console.log('ID Token new:', user.data.idToken);
//       await AsyncStorage.setItem('UserInfo', JSON.stringify(user.data));
//       if (user) {
//         setGoogleModel(false);
//         try {
//           const response = await axios.post('https://shineastrology.in/professional_api/public/api/Tamil-jathagam-Add-new-user',
//             {
//               name: user.data.user.name,
//               email: user.data.user.email,
//               photo: user.data.user.photo,
//               signing_id: user.data.user.id,
//               device_id: DeviceId,
//             }
//           )
//           if (response.data.status) {
//             handleSubmitForm()
//           }
//         } catch (error) {
//           Alert.alert('Error', error)
//         }

//       } else {
//         console.error('ID Token is undefined.');
//         Alert.alert('Sign-In Failed', 'ID Token not received. Check Web Client ID and Firebase setup.');
//       }
//     } catch (error) {
//       if (error.code === statusCodes.SIGN_IN_CANCELLED) {
//         console.log('User cancelled sign-in.');
//       } else if (error.code === statusCodes.IN_PROGRESS) {
//         console.log('Sign-in in progress.');
//       } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
//         console.log('Google Play Services not available.');
//       } else {
//         console.error('Unknown error:', error);
//       }
//     }
//   };