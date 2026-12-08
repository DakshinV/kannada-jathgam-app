// // project/AwesomeProject/Component/Mainpage.js
// // AwesomeProject/Component/Mainpage.js
// // Component/Mainpage.js
// // App.tsx
// import {
//   View,
//   Text,
//   Image,
//   ToastAndroid,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   styleSheet,
//   ActivityIndicator,
//   StyleSheet,
//   Keyboard,
//   Platform,
//   Alert,
//   Dimensions,
// } from 'react-native';
// import { BannerAd, BannerAdSize, TestIds,  AppOpenAd,AdEventType} from 'react-native-google-mobile-ads';

// import axios from 'axios';
// import {Dropdown} from 'react-native-element-dropdown';
// import {React, useState, useRef, useEffect} from 'react';
// import PdfModelView from '../Component/model/pdfModel.jsx';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import {GoogleSignin} from '@react-native-google-signin/google-signin';
// import DeviceInfo from 'react-native-device-info';
// import Modal from 'react-native-modal';

// import AsyncStorage from '@react-native-async-storage/async-storage';

// const data = [{value: 'Male'}, {value: 'Female'}]; 

// const Main = ({navigation}) => {


//   const [isModalVisible, setModalVisible] = useState(false);
//   const [DeviceId, setDeviceId] = useState(' ');
//   // console.log('DeviceId', DeviceId);
//   const [value, setValue] = useState(null);
//   const [submit, setSubmit] = useState('');

//   const [name, setName] = useState('');
//   const [Birthplace, setBirthPlace] = useState('');
//   const [gender, setGender] = useState('');

//   const [time, setTime] = useState('');
//   const [day, setday] = useState('');
//   const [month, setmonth] = useState('');
//   const [year, setyear] = useState('');
//   const [hour, sethour] = useState('');
//   const [minute, setminute] = useState('');
//   // const [period, setperiod] = useState('');

//   const [NameError, setNameError] = useState('');
//   const [genderError, setGenderError] = useState('');
//   const [monthError, setmonthError] = useState('');
//   const [yearError, setyearError] = useState('');
//   const [PlaceError, setPlaceError] = useState('');
//   const [dayError, setdayError] = useState('');
//   const [hourError, sethourError] = useState('');
//   const [minuteError, setminuteError] = useState('');
//   const [periodError, setperiodError] = useState('AM');
//   const [Suggestion, setSuggestion] = useState([]);
//   const [Latitude, setLatitude] = useState('');
//   const [Longitude, setLongitude] = useState('');
//   const [Timezone, setTimezone] = useState('');

//   const DayRef = useRef();
//   const MonthRef = useRef();
//   const YearRef = useRef();
//   const HourRef = useRef();
//   const MinuteRef = useRef();
//   const PeriodRef = useRef();

//   const [period, setperiod] = useState('AM');

//   useEffect(() => {
//     GoogleSignin.configure({
//       webClientId:
//         '269710461978-sg8bkrn2n5n20jlu2ogp0tq320i7a7fa.apps.googleusercontent.com', // Replace with your new Web Client ID
//       offlineAccess: true,
//     });
//   }, []);

//   const [paddingBottom,setpaddingBottom] = useState(20);

//   const deviceheight = Dimensions.get('window').height;

//   useEffect(() => {
//     const showListener = Keyboard.addListener('keyboardDidShow', () => {
//       Platform.OS === 'android' &&
//         (Platform.Version >= 35
//           ? setpaddingBottom(deviceheight / 3)
//           : setpaddingBottom(20));
//     });
//     const hideListener = Keyboard.addListener('keyboardDidHide', () =>
//       setpaddingBottom(20),
//     );

//     return () => {
//       showListener.remove();
//       hideListener.remove();
//     };
//   }, []);

//   useEffect(() => {
//     const Fetchdata = async () => {
//       const id = await DeviceInfo.getUniqueId();
//       setDeviceId(id);
//     };
//     Fetchdata();
//   }, []);

//   const [loader, setloader] = useState(false);

//   const signIn = async () => {
//     // setModalVisible(false);
//     try {
//       await GoogleSignin.hasPlayServices();
//       const user = await GoogleSignin.signIn();
//       console.log('i am here waiting');
//       // ToastAndroid.show('i am working',ToastAndroid.LONG)
//       console.log('User Info 1:', user);
//       console.log('User Info 2:', user.data.user.name);
//       console.log('ID Token new:', user.data.idToken);
//       await AsyncStorage.setItem('UserInfo', JSON.stringify(user.data));
//       // handlecallmalayalamApi();
//         handleinsertnewuser(user.data);
//       setModalVisible(false);
//       // Alert.alert('hi im vijay');
//     } catch (error) {
//       ToastAndroid.show(`${error}`, ToastAndroid.LONG);
//       if (error.code === statusCodes.SIGN_IN_CANCELLED) {
//         console.log('error1', error);
//         Alert.alert('cancelled error', JSON.stringify(error));
//       } else if (error.code === statusCodes.IN_PROGRESS) {
//         Alert.alert('progress error', JSON.stringify(error));
//         console.log('error2', error);
//       } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
//         console.log('error3', error);
//         Alert.alert('service not available error', JSON.stringify(error));
//       } else {
//         console.log('error4', error);
//         Alert.alert('Other error', JSON.stringify(error));
//       }
//     }
//   };

//    async function handleinsertnewuser(userdetails) {
//     try {
//       const response = await axios.post(
//         'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-jathagam-Add-new-user',
//         {
//           email: userdetails.user.email,
//           signing_id: userdetails.user.id,
//           Name: userdetails.user.name,
//           device_id: DeviceId,
//           photo: userdetails.user.photo,
//         },
//       );
//       if (response.data.status) {
//         ToastAndroid.show(`${response.data.message}`, ToastAndroid.SHORT);
//         handleSubmit();
//       }
//     } catch (error) {
//       console.log('Api error', error);
//     }
//   }

//   const handleName = text => {
//     setName(text);

//     //  setName("")
//   };
//   const handlePlace = text => {
//     setPlace(text);
//     // setPlace("")
//   };
//   const handleday = text => {
//     // console.log(day)
//     setday(text);

//     if (parseInt(text) > 31) {
//       setday('');
//       ToastAndroid.show('Enter Vaild Date', ToastAndroid.SHORT);
//       return;
//     }
//     if (text.length == 2) {
//       MonthRef.current.focus();
//     }

//     // setday("")
//   };
//   const handlemonth = text => {
//     setmonth(text);
//     // setmonth("")

//     if (text > 12) {
//       setmonth('');
//       ToastAndroid.show('Enter Valid Month', ToastAndroid.SHORT);
//       return;
//     }
//     if (day.length != 2) {
//       setday('0' + day);
//     }
//     if (text.length == 2) {
//       YearRef.current.focus();
//     }
//   };
//   const handleyear = text => {
//     setyear(text);
//     // setyear("")
//     if (month.length != 2) {
//       setmonth('0' + month);
//     }
//     if (text.length == 4) {
//       HourRef.current.focus();
//     }
//   };
//   const handlehour = text => {
//     sethour(text);

//     if (text > 12) {
//       sethour('');
//       ToastAndroid.show('Enter Valid Hour', ToastAndroid.SHORT);
//       return;
//     }
//     if (year.length != 4) {
//       ToastAndroid.show('Enter vaild Year', ToastAndroid.SHORT);
//     }
//     if (text.length == 2) {
//       MinuteRef.current.focus();
//     }
//   };

//   const handleminute = text => {
//     // console.log(minute);
//     if (text > 59) {
//        setminute('');
//       ToastAndroid.show('Enter Valid Minute', ToastAndroid.SHORT);
//       return;
//     }
//     setminute(text);
//     if (hour.length != 2) {
//       sethour('0' + hour);
//     }
//     if (text.length == 2) {
//       PeriodRef.current.focus();
//     }
//   };
//   const handlePeriod = () => {
//     setperiod(period === 'AM' ? 'PM' : 'AM');
//     if (minute.length != 2) {
//       setminute('0' + minute);
//     }
//   };

//   const formValidation = () => {
//     let isValid = true;

//     if (name === '') {
//       setNameError('* Field is required');
//       isValid = false;
//     } else {
//       setNameError('');
//     }

//     if (gender != '') {
//       setGenderError(' ');
//     } else {
//       setGenderError('* Field is required ');
//       isValid = false;
//     }

//     if (day === '' && month === '' && year === '') {
//       setdayError('Field is required ');
//       setmonthError(' Field is required');
//       setyearError('Field is required');
//       isValid = false;
//     } else {
//       setdayError('');
//       setmonthError('');
//       setyearError('');
//     }
//     if (hour === '' && minute === '') {
//       sethourError('Field is required ');
//       setminuteError('Field is required ');
//       setperiodError('Field is required');
//       isValid = false;
//     } else {
//       sethourError('');
//       setminuteError('');
//     }

//     if (Birthplace === ''&& Birthplace.split(',').length >=2 ) {
//       setPlaceError('* Field is required');
//            ToastAndroid.show("Enter Vaild Location",ToastAndroid.SHORT)
//       isValid = false;
//     } else {
//       setPlaceError(' ');
//     }
//     return isValid;
//   };

//   const handleSubmitForm = async () => {
//     console.log('i am working')
//     if (formValidation()) {
//       console.log('submit');
//       const user = await AsyncStorage.getItem('UserInfo');
//       const userinfo = JSON.parse(user);
//       console.log('user full data', user);
//       if (userinfo) {
//         console.log('i am here user');
//         userinfo && handleSubmit();
//       } else {
//         console.log('user is not available');
//         setModalVisible(true);
//       }
//     }
//   };

//   const handleSubmit = async () => {
//     const Userdetails = await AsyncStorage.getItem('UserInfo');
//     // console.log('userdetail', Userdetails);
//     const UserInfo = JSON.parse(Userdetails);
//     // console.log('userinfo', UserInfo);
//     // console.log('userinfo mail.....',  UserInfo.user.email);
//     if (formValidation()) {
//       // console.log('form validate true');
//       const values = {
//         Name: name,
//         email: UserInfo.user.email,
//         gender: gender,
//         latitude: Latitude,
//         logitude: Longitude,
//         time: hour + ':' + minute + ' ' + period,
//         birth_place: Birthplace,
//         device_id: DeviceId,
//         time_zone: '+5.30',
//       };
//       // console.log("data",values);
//       try {
//         setloader(true);
//         const response = await axios.post(
//           'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-jathagam-Add-customer-data',
//           {
//             Name: name,
//             email: UserInfo.user.email,
//             date : `${day}-${month}-${year}`,
//             gender: gender,
//             latitude: Latitude,
//             logitude: Longitude,
//             time: hour + ':' + minute + ' ' + period,
//             birth_place: Birthplace,
//             device_id: DeviceId,
//             time_zone: '+5.30',
//           },
//         );
//         // console.log('reponse is',response);
//         // if(response.data.)
//         if (response.data.status) {
//           // console.log("response.data.status",response.data)
//           // console.log('cus && user id', response.data.data.customer_id.toString(),)
//           await AsyncStorage.setItem(
//             'customer_id',
//             response.data.data.customer_id.toString(),
//           );
//           await AsyncStorage.setItem(
//             'user_id',
//             response.data.data.user_id.toString(),
//           );
//           handlecallmalayalamApi();
//         }
//       } catch (error) {
//         // console.log('error is', error);
//       } finally {
//         setloader(false);
//       }
//     }
//   };

//   async function handlecallmalayalamApi() {
//     const cus_id = await AsyncStorage.getItem('customer_id');
//     // console.log('customer iddd isss....',cus_id);
//     const data = {
//       name: name,
//       birth_place: Birthplace, // make sure Birthplace is a defined variable
//       date: `${day}-${month}-${year}`, // e.g., "23-11-1999"
//       gender: gender,
//       latitude: Latitude,
//       longitude: Longitude,
//       save_status: 0,
//       time: `${hour}:${minute} ${period}`, // e.g., "02-35-PM"
//       time_zone: '+5:30',
//     };

//     try {
//       const newresponse = await axios.post(
//         'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-Horoscope',
//         {
//           name: name,
//           birth_place: Birthplace, // make sure Birthplace is a defined variable
//           date: `${day}-${month}-${year}`, // e.g., "23-11-1999"
//           gender: gender,
//           latitude: Latitude,
//           longitude: Longitude,
//           save_status: 0,
//           time: `${hour}:${minute} ${period}`, // e.g., "02-35-PM"
//           time_zone: '+5:30',
//         },
//       );
//       console.log('data', data);

//       if (newresponse.data.status) {
//         // console.log("New response is......", newresponse);

//         navigation.navigate('Page', {horoscopedata: newresponse.data.data});
//       } else {
//         console.log('API error');
//       }
//     } catch (error) {
//       // console.log("Error", error);
//     }
//   }

//   const HandleLocationChange = place => {
//     setBirthPlace(place);
//     // setSuggestion('');
//     if (place.length >= 3) {
//       const url =
//         'https://shineastrology.in/shine_astro_connect/public/api/Search-Location';
//       const data = {
//         location: place,
//         Type: 'geoname_cities',
//       };
//       axios.post(url, data).then(response => {
//         if (response.data.status) {
//           // console.log('location', response.data.location);
//           setSuggestion(response.data.location);
//         }
//       });
//     }
//   };



//   const HandleLocationNotFound = () => {
//     // setBirthPlace(place);
//     if (Birthplace.length >= 3) {
//       // console.log('yes im 3', place);
//       const url =
//         'https://shineastrology.in/shine_astro_connect/public/api/Search-Location';
//       const data = {
//         location: Birthplace,
//         Type: 'Map_Box',
//       };
//       axios.post(url, data).then(response => {
//         if (response.data.status) {
//           // console.log('location', response.data.location);
//           setSuggestion(response.data.location);
//         }
//       });
//     } else {
//       setSuggestion('');
//     }
//   };
//   const HandleSelectLocation = place => {
//     // console.log('suggestion place',place);
//     setBirthPlace(place.districts);
//     setTimezone(place.TimeZone);
//     setLongitude(place.longitude);
//     setLatitude(place.latitude);
//     setSuggestion('');
//   };
//   // useEffect(() => {
//   //   const Fetchdata = async () => {
//   //     const User = await AsyncStorage.getItem('UserInfo');
//   //     if (User) {
//   //       const ExistUser = JSON.parse(User);
//   //       // console.log('Customer email', ExistUser.user.email);
//   //       try {
//   //         const response = await axios.post(
//   //           'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-jathagam-Add-new-user',
//   //           {
//   //             email: ExistUser.user.email,
//   //             name: ExistUser.user.name,
//   //             device_id: DeviceId,
//   //           },
//   //         );
//   //         if (response.data.data == 'success') {
//   //           // console.log('True.......');
//   //         }
//   //       } catch (error) {
//   //         // console.log('Api error', error)
//   //       }
//   //     }
//   //   };
//   //   Fetchdata();
//   // }, []);
// //   const adinterstitialUnit = '';
// //   const interstitialAd = InterstitialAd.createForAdRequest(adinterstitialUnit, {
// //     requestNonPersonalizedAdsOnly: false,
// //   });

// //   const showInterstitialAd = () => {
// //     interstitialAd.load();

// //     interstitialAd.addAdEventListener(AdEventType.LOADED, () => {
// //       interstitialAd.show();
// //     });

// //     interstitialAd.addAdEventListener(AdEventType.ERROR, error => {
// //       console.log('Ad Load Error:', error);
// //     });
// //   };

// const openAdUnitId = 'ca-app-pub-8854801573817034/1406967857';

// function handleopenAd() {
//     const appOpenAd = AppOpenAd.createForAdRequest(openAdUnitId, {
//       requestNonPersonalizedAdsOnly: false,
//     });
//     appOpenAd.load();
//     const adListener = appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
//       appOpenAd.show();
//     });
//     return () => {
//       adListener();
//     };
//   }


//   return (
//     <View style={{flex: 1, backgroundColor: '#e9ebc6'}}>
//       <ScrollView>
//         <View style={{alignItems: 'center'}}>
//           {/* <Text style={{textAlign:"center",fontSize:30,fontWeight:"bold",color:"orange",marginTop:20}}>Malayam Jathagam</Text> */}
//           <View style={{height:300,width:"100%",backgroundColor:"#bcc355",}}>
//            <View style={{flex:1,justifyContent:"center",alignItems:"center"}}> <Image
//             style={{height:150, width:400}}
//             source={require('../Image/malayalajathakamlogo.png')}
//           />
//           <Text style={{fontSize:30,color:"#f0ff1a",fontWeight:"bold"}}> ಕನ್ನಡ ಜಾತಕಕ್ಕೆ <Text style={{color:"#88672b"}}>ಸುಸ್ವಾಗತ!</Text>
// </Text>
//           </View>
//           </View>
//         </View>
//         {/* <View style={{backgroundColor:"green"}}>  */}
//         <View style={{gap: 20, marginHorizontal: 10}}>
//           <View style={{}}>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 marginTop: 20,
//                 marginHorizontal: 10,
//                 columnGap: 7,
//               }}>
//               <View>
//                 <Text
//                   style={{fontSize: 20, marginLeft: 5, fontWeight: 'bold',color: '#454545'}}>
//                   Name
//                 </Text>
//                 <TextInput
//                   style={{
//                     marginTop: 20,
//                     width: 180,
//                     fontSize:17,
//                     borderRadius: 5,
//                     backgroundColor: '#cbd17b',
//                     color: '#Rgba(69,69,0.58)',
//                   }}
//                   placeholder="Enter your Name"
//                   value={name}
//                   onChangeText={text => handleName(text)}
//                 />
//                 {NameError ? (
//                   <Text
//                     style={{
//                       // paddingTop: 10,
//                       color: 'red',
//                       fontSize: 12,
//                       marginTop: 5,
//                     }}>
//                     {NameError}
//                   </Text>
//                 ) : null}
//               </View>

//               <View>
//                 <Text
//                   style={{fontSize: 20, marginLeft: 10, fontWeight: 'bold',color: '#454545'}}>
//                   Gender
//                 </Text>
//                 <Dropdown
//                   style={{
//                     marginTop: 20,
//                     backgroundColor: '#cbd17b',
//                     borderRadius: 5,
//                     marginRight: 10,
//                     width: 160,
//                     height: 44,

//                   }}
//                   placeholderStyle={styles.placeholderStyle}
//                   inputSearchStyle={styles.inputSearchStyle}
//                   placeholder="Select Gender"
//                   data={data}
//                   valueField="value"
//                   labelField="value"
//                   value={gender}
//                   onChange={item => {
//                     setGender(item.value);
//                   }}
//                 />
//                 {genderError ? (
//                   <Text
//                     style={{
//                       // paddingTop: 10,
//                       color: 'red',
//                       fontSize: 12,
//                       marginTop: 5,
//                     }}>
//                     {genderError}
//                   </Text>
//                 ) : null}
//               </View>
//             </View>
//           </View>

//           <Text style={{fontSize: 20, marginLeft: 10, fontWeight: 'bold',color: '#454545'}}>
//             Date Of Birth
//           </Text>
//           <View
//             style={{flexDirection: 'row', marginHorizontal: 10, columnGap: 8}}>
//             <TextInput
//               style={{width: 110, borderRadius: 5, backgroundColor: '#cbd17b',fontSize:17}}
//               placeholder="Day"
//               value={day}
//               ref={DayRef}
//               onChangeText={text => handleday(text)}
//               keyboardType="number-pad"
//             />
//             <TextInput
//               style={{width: 110, borderRadius: 5, backgroundColor: '#cbd17b',fontSize:17}}
//               placeholder="Month"
//               value={month}
//               ref={MonthRef}
//               onChangeText={text => handlemonth(text)}
//               keyboardType="number-pad"
//             />
//             <TextInput
//               style={{width: 110, borderRadius: 5, backgroundColor: '#cbd17b',fontSize:17}}
//               placeholder="Year"
//               value={year}
//               ref={YearRef}
//               onChangeText={text => handleyear(text)}
//               maxLength={4}
//               keyboardType="number-pad"
//             />
//           </View>
//           {dayError && monthError && yearError && (
//             <Text style={{color: 'red', fontSize: 12}}>
//               * Field is required
//             </Text>
//           )}

//           <Text style={{fontSize: 20, marginLeft: 10, fontWeight: 'bold',color:'#454545'}}>
//             Time Of Birth
//           </Text>
//           <View
//             style={{flexDirection: 'row', marginHorizontal: 10, columnGap: 8}}>
//             <TextInput
//               style={{width: 110, borderRadius: 5, backgroundColor: '#cbd17b',fontSize:17}}
//               placeholder="Hr"
//               keyboardType="number-pad"
//               value={hour}
//               ref={HourRef}
//               onChangeText={text => handlehour(text)}
//             />
//             {/* {hourError && minuteError && periodError && (
//             <Text style={{color: 'red', fontSize: 12, paddingVertical: 5}}>
//               Enter your Time
//             </Text>
//           )} */}

//             <TextInput
//               style={{width: 110, borderRadius: 5, backgroundColor: '#cbd17b', fontSize:17}}
//               placeholder="Min"
//               keyboardType="number-pad"
//               value={minute}
//               ref={MinuteRef}
//               onChangeText={text => handleminute(text)}
//             />
//             <TouchableOpacity onPress={() => handlePeriod()}>
//               <TextInput
//                 style={{
//                   width: 110,
//                   borderRadius: 5,
//                   backgroundColor: '#cbd17b',
//                   fontSize:17
//                 }}
//                 placeholder="Am"
//                 ref={PeriodRef}
//                 value={period}
//                 editable={false}
//               />
//             </TouchableOpacity>
//           </View>
//           {hourError && minuteError && periodError && (
//             <Text style={{color: 'red', fontSize: 12}}>
//               * Field is required
//             </Text>
//           )}

//           <View>
//             <Text style={{fontSize: 20, marginLeft: 10, fontWeight: 'bold',color:'#454545'}}>
//               Place Of Birth
//             </Text>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 // justifyContent: 'space-between',
//                 marginTop: 20,
//                 marginHorizontal: 10,
//                 borderRadius: 5,
//                 backgroundColor: '#cbd17b',
//                 width: '93%',
//               }}>
//               <View style={{width: '90%'}}>
//                 <TextInput
//                 style={{fontSize:17}}
//                   placeholder="Place Of Birth"
//                   value={Birthplace}
//                   onChangeText={text => HandleLocationChange(text)}
//                 />
//               </View>
//               <View style={{width: '10%'}}>
//                 {Birthplace.length > 3 && (
//                   <TouchableOpacity style={{marginTop:4}} onPress={() => setBirthPlace('')}>
//                     {' '}
//                     <AntDesign size={35} color="#A81C1E" name="closesquare" />
//                   </TouchableOpacity>
//                 )}
//               </View>
//             </View>
//           </View>
//           {PlaceError ? (
//             <Text style={{color: 'red', fontSize: 12}}>{PlaceError}</Text>
//           ) : null}

//           {Suggestion && Birthplace.length >= 3 && (
//             <View
//               style={{
//                 marginHorizontal: 10,
//                 marginVertical: 0,
//                 padding: 10,
//                 backgroundColor: '#fff',
//                 borderRadius: 20,
//               }}>
//               {Suggestion.map((place, index) => (
//                 <TouchableOpacity
//                   key={index}
//                   onPress={() => HandleSelectLocation(place)}
//                   style={{
//                     alignItems: 'center',
//                     backgroundColor: '#fff',
//                     flexDirection: 'row',
//                   }}>
//                   <AntDesign
//                     style={{padding: 10}}
//                     name="enviroment"
//                     size={20}
//                     color="#900"
//                   />

//                   <Text style={{}}> {place.districts}</Text>
//                 </TouchableOpacity>
//               ))}
//               <TouchableOpacity
//                 style={{backgroundColor: 'skyblue',borderRadius:10}}
//                 onPress={HandleLocationNotFound}>
//                 <Text
//                   style={{
//                     fontSize: 17,
//                     textAlign: 'center',
//                     padding: 10,
//                     color: 'white',
//                   }}>
//                   Location Not Found
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           )}

//           <View style={{paddingBottom: paddingBottom, alignItems: 'center'}}>
//             <TouchableOpacity
//               onPress={()=>(handleSubmitForm(),handleopenAd())}
//               style={{
//                 backgroundColor: '#B08538',
//                 // marginTop: 20,
//                 padding: 10,
//                 width: 200,
//                 marginBottom: 20,
//                 marginHorizontal: 50,
//                 borderRadius: 12,
//               }}>
//               {loader ? (
//                 <ActivityIndicator color="#fff" size={25} />
//               ) : (
//                 <Text
//                   style={{
//                     color: 'white',
//                     textAlign: 'center',
//                     fontSize: 20,
//                     fontWeight: 'bold',
//                   }}>
//                   SUBMIT
//                 </Text>
//               )}
//             </TouchableOpacity>
//             <Modal
//               isVisible={isModalVisible}
//               backdropOpacity={0.4}
//               onBackdropPress={() => setModalVisible(false)}
//               backdropColor="skyblue"
//               onBackButtonPress={() => setModalVisible(false)}
//               style={{
//                 flex: 1,
//                 justifyContent: 'center',
//                 margin: 0,
//               }}>
//               <TouchableOpacity
//                 onPress={signIn}
//                 style={{
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                   columnGap: 10,
//                   flexDirection: 'row',
//                   marginTop: 20,
//                   backgroundColor: '#6cd9e0',
//                   marginHorizontal: 60,
//                   padding: 10,
//                   borderRadius: 20,
//                   elevation: 5,
//                 }}>
//                 <Image
//                   style={{height: 30, width: 30}}
//                   source={require('../Image/download.png')}
//                 />

//                 <Text
//                   style={{fontWeight: 'bold', fontSize: 17, color: 'white'}}>
//                   Continue with Google
//                 </Text>
//               </TouchableOpacity>
//             </Modal>
//           </View>
//         </View>
//         <View style={{position: 'absolute', bottom: 10, right: 10}}>
//           <PdfModelView />
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// // const styles = create.styleSheet({
// //  headerText:{
// //   color:"red";
// //  }
// // })
// export default Main;
// const styles = StyleSheet.create({
//   placeholderStyle: {
//     fontSize: 17,
//   },
//   inputSearchStyle: {
//     // height: 40,
//     fontSize: 17,
//   },
// });


// // import { View, Text ,TextInput} from 'react-native';
// // import{useState}from "react";
// // import axios from "axios";
// // const Mainpage = () => {


// //   const [Place,setPlace]=useState("")
// //   const[Longitude,setLongitude]=useState("")
// //   const[Latitude,setLatitude]=useState("")
// //   const[Timezone,setTimezone]=useState("")
// //   const[Districts,setDistricts]=useState("")
// //   const[Suggestion,setSuggestion]=useState("")

// //   const handlePlace=async(text)=>{
// //      setPlace(text)
// //     console.log("Place",text)

// //     const url="https://onepagehoroscope.com/onepage-Api/public/api/Location-Api"
// //     const data={location: Place, Type: "geoname_cities"}

// //     const response= await axios.post(url,data);
// //     console.log("response",response.data)
// //     if (response.data.status){
// //       console.log(response.data.location)
// //     }
// //   setSuggestion(response.data.location)
// //   }
// //   return (
// //     <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
// //     <TextInput style={{borderWidth:1,width:"70%"}} Value={Place}  onChangeText={(text)=>handlePlace(text)}/>

// //     </View>
// //   )
// // }
// // export default Mainpage


// // import { View, Text,TouchableOpacity } from 'react-native';
// // import {useEffect,useState} from "react";



// // function Mainpage({navigation})  {
// //   const[change,setChange]=useState(1)
// //   useEffect(()=>{

// //     console.log("clicked")

// //   },[change])

// //   const handleChange=()=>{
// //     setChange(change+1)
// //     navigation.navigate("Examplepage")
// //   }

// //   return (
// //     <>
// //     <View style={{flex:1,justifyContent:"center",alignItems:"center"}}> 
// //       <TouchableOpacity onPress={handleChange}><Text>Button</Text>  </TouchableOpacity>
// //     </View>
// // <TouchableOpacity onPress={handleChange} style={{flex:1,justifyContent:"center",alignItems:"center"}}><Text>Next</Text></TouchableOpacity>
// //     </>
// //   )
// // }
// // export default Mainpage


import React, { useState, useRef, useEffect, useCallback } from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Keyboard,
  Platform,
  AppState,
  ToastAndroid,
  Alert,
  StatusBar,
} from 'react-native';

import axios from 'axios';

import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';

import DeviceInfo from 'react-native-device-info';
import Modal from 'react-native-modal';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  AppOpenAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

import AntDesign from 'react-native-vector-icons/AntDesign';
import kn from './i18n/kn.json';



const Main = ({ navigation }) => {

  // ================= STATES =================

  const [isModalVisible, setModalVisible] = useState(false);

  const [DeviceId, setDeviceId] = useState('');

  const [name, setName] = useState('');
  const [Birthplace, setBirthPlace] = useState('');
  const [gender, setGender] = useState('');

  const [day, setday] = useState('');
  const [month, setmonth] = useState('');
  const [year, setyear] = useState('');

  const [hour, sethour] = useState('');
  const [minute, setminute] = useState('');
  const [period, setperiod] = useState('AM');
  const [recentPlaces, setRecentPlaces] = useState([]);
  const [locationSelected, setLocationSelected] = useState(false);

  const [NameError, setNameError] = useState('');
  const [genderError, setGenderError] = useState('');
  const [yearError, setyearError] = useState('');
  const [PlaceError, setPlaceError] = useState('');

  const [hourError, sethourError] = useState('');

  const [Suggestion, setSuggestion] = useState([]);

  const [Latitude, setLatitude] = useState('');
  const [Longitude, setLongitude] = useState('');
  const [Timezone, setTimezone] = useState('');

  const [loader, setloader] = useState(false);

  // ================= REFERENCES =================

  const dayInputRef = useRef(null);
  const monthInputRef = useRef(null);
  const yearInputRef = useRef(null);
  const hourInputRef = useRef(null);
  const minuteInputRef = useRef(null);
  const locationSearchTimeout = useRef(null);
  const locationRequestId = useRef(0);

  // ================= GOOGLE SIGN-IN CONFIG =================

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '269710461978-sg8bkrn2n5n20jlu2ogp0tq320i7a7fa.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  // ================= DEVICE ID =================

  useEffect(() => {
    const Fetchdata = async () => {
      try {
        const id = await DeviceInfo.getUniqueId();
        setDeviceId(id);
      } catch (error) {
        console.log('Device ID Error:', error);
      }
    };

    Fetchdata();
  }, []);

  useEffect(() => {
    let active = true;
    const loadRecentPlaces = async () => {
      try {
        const storedPlaces = await AsyncStorage.getItem('recentBirthLocations');
        if (!storedPlaces) return;

        const parsedPlaces = JSON.parse(storedPlaces);
        if (active && Array.isArray(parsedPlaces)) {
          setRecentPlaces(
            parsedPlaces.filter(
              place =>
                place?.districts &&
                place?.TimeZone &&
                place?.latitude != null &&
                place?.longitude != null,
            ),
          );
        }
      } catch (error) {
        console.warn('Recent locations could not be loaded:', error?.message);
      }
    };

    loadRecentPlaces();
    return () => {
      active = false;
      clearTimeout(locationSearchTimeout.current);
    };
  }, []);

  // ================= GOOGLE SIGN-IN =================

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();

      const user = await GoogleSignin.signIn();

      const userData = user.data;

      if (!userData?.user?.email) {
        Alert.alert(kn.signInFailed, kn.googleUserDataUnavailable);
        return;
      }

      if (await handleinsertnewuser(userData)) {
        setModalVisible(false);
      }

    } catch (error) {
      if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        return;
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        Alert.alert(kn.pleaseWait, kn.signInInProgress);
      } else if (
        error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE
      ) {
        Alert.alert(kn.error, kn.playServicesUnavailable);
      } else {
        console.warn('Google sign-in failed:', error?.code || error?.message);
        Alert.alert(kn.loginError, kn.tryAgain);
      }
    }
  };

  // ================= INSERT NEW USER API =================

  async function handleinsertnewuser(userdetails) {
    try {
      const response = await axios.post(
        'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-jathagam-Add-new-user',
        {
          email: userdetails.user.email,
          signing_id: userdetails.user.id,
          Name: userdetails.user.name,
          device_id: DeviceId,
          photo: userdetails.user.photo,
        },
      );

      if (response.data.status) {
        await AsyncStorage.setItem('UserInfo', JSON.stringify(userdetails));

        if (Platform.OS === 'android') {
          ToastAndroid.show(
            response.data.message,
            ToastAndroid.SHORT,
          );
        }

        await handleSubmit();
        return true;
      }

      Alert.alert(
        kn.signInFailed,
        response.data.message || kn.registrationFailed,
      );
      return false;
    } catch (error) {
      console.warn('New user registration failed:', error?.message);
      Alert.alert(kn.error, kn.registrationFailed);
      return false;
    }
  }

  // ================= NAME =================

  const handleName = text => {
    setName(text);
    setNameError('');
  };

  const handleDayInput = value => {
    setday(value.replace(/\D/g, '').slice(0, 2));
    setyearError('');
  };

  const handleMonthInput = value => {
    setmonth(value.replace(/\D/g, '').slice(0, 2));
    setyearError('');
  };

  const handleYearInput = value => {
    setyear(value.replace(/\D/g, '').slice(0, 4));
    setyearError('');
  };

  const handleHourInput = value => {
    sethour(value.replace(/\D/g, '').slice(0, 2));
    sethourError('');
  };

  const handleMinuteInput = value => {
    setminute(value.replace(/\D/g, '').slice(0, 2));
    sethourError('');
  };

  // ================= FORM VALIDATION =================

  const formValidation = () => {
    let isValid = true;

    setNameError('');
    setGenderError('');
    setyearError('');
    sethourError('');
    setPlaceError('');

    if (!name.trim()) {
      setNameError(kn.required);
      isValid = false;
    }

    if (!gender) {
      setGenderError(kn.required);
      isValid = false;
    }

    if (!day || !month || !year) {
      setyearError(kn.required);
      isValid = false;
    } else {
      const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day),
      );

      const validDate =
        date.getFullYear() === Number(year) &&
        date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day) &&
        date <= new Date();

      if (!validDate || year.length !== 4) {
        setyearError(kn.invalidDate);
        isValid = false;
      }
    }

    if (
      !hour ||
      !minute ||
      Number(hour) < 1 ||
      Number(hour) > 12 ||
      Number(minute) < 0 ||
      Number(minute) > 59
    ) {
      sethourError(kn.invalidTime);
      isValid = false;
    }

    if (!Birthplace.trim()) {
      setPlaceError(kn.required);
      isValid = false;
    } else if (!Latitude || !Longitude) {
      setPlaceError(kn.selectLocationFromResults);
      isValid = false;
    } else if (!Timezone) {
      setPlaceError(kn.selectLocationFromResults);
      isValid = false;
    }

    return isValid;
  };

  // ================= FORM SUBMIT =================

  const handleSubmitForm = async () => {
    Keyboard.dismiss();

    if (!formValidation()) return;

    try {
      const user = await AsyncStorage.getItem('UserInfo');

      if (user) {
        await handleSubmit();
      } else {
        setModalVisible(true);
      }

    } catch (error) {
      console.warn('User details could not be read:', error?.message);
      Alert.alert(kn.error, kn.tryAgain);
    }
  };

  // ================= CUSTOMER DATA API =================

  const handleSubmit = async () => {
    try {
      const Userdetails = await AsyncStorage.getItem('UserInfo');

      if (!Userdetails) {
        setModalVisible(true);
        return;
      }

      const UserInfo = JSON.parse(Userdetails);

      if (!UserInfo?.user?.email) {
        setModalVisible(true);
        return;
      }

      if (!formValidation()) return;

      setloader(true);

      const response = await axios.post(
        'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-jathagam-Add-customer-data',
        {
          Name: name,
          email: UserInfo.user.email,
          date: `${day}-${month}-${year}`,
          gender: gender,
          latitude: Latitude,
          logitude: Longitude,
          time: `${hour}:${minute} ${period}`,
          birth_place: Birthplace,
          device_id: DeviceId,
          time_zone: Timezone,
        },
      );

      if (response?.data?.status && response?.data?.data?.customer_id != null &&
        response?.data?.data?.user_id != null) {
        await AsyncStorage.setItem(
          'customer_id',
          response.data.data.customer_id.toString(),
        );

        await AsyncStorage.setItem(
          'user_id',
          response.data.data.user_id.toString(),
        );

        await AsyncStorage.setItem(
          'JADHAGA_FORM_DATA',
          JSON.stringify({
            Name: name,
            emailId: UserInfo.user.email,
            Gender: gender,
            Place: Birthplace,
            latitude: Latitude,
            longitude: Longitude,
            day,
            month,
            year,
            hour,
            minute,
            period,
          }),
        );

        await handlecallmalayalamApi();
      } else {
        Alert.alert(
          kn.unableSubmit,
          response?.data?.message || kn.tryAgain,
        );
      }

    } catch (error) {
      console.warn('Customer data request failed:', error?.message);
      Alert.alert(kn.error, kn.unableSubmit);
    } finally {
      setloader(false);
    }
  };

  // ================= HOROSCOPE API =================

  async function handlecallmalayalamApi() {
    try {
      const newresponse = await axios.post(
        'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-Horoscope',
        {
          name: name,
          birth_place: Birthplace,
          date: `${day}-${month}-${year}`,
          gender: gender,
          latitude: Latitude,
          longitude: Longitude,
          save_status: 0,
          time: `${hour}:${minute} ${period}`,
          time_zone: Timezone,
        },
      );

      if (newresponse?.data?.status && newresponse?.data?.data) {
        navigation.navigate('Page', {
          horoscopedata: newresponse.data.data,
        });
      } else {
        Alert.alert(kn.error, kn.unableGenerate);
      }

    } catch (error) {
      console.warn('Horoscope request failed:', error?.message);
      Alert.alert(kn.error, kn.generateFailed);
    }
  }

  // ================= LOCATION SEARCH =================

  const HandleLocationChange = place => {
    setBirthPlace(place);
    setLatitude('');
    setLongitude('');
    setTimezone('');
    setPlaceError('');
    setLocationSelected(false);
    clearTimeout(locationSearchTimeout.current);
    const requestId = ++locationRequestId.current;

    if (place.trim().length < 3) {
      setSuggestion([]);
      return;
    }

    locationSearchTimeout.current = setTimeout(async () => {
      try {
        const response = await axios.post(
          'https://shineastrology.in/shine_astro_connect/public/api/Search-Location',
          { location: place, Type: 'geoname_cities' },
        );
        if (requestId !== locationRequestId.current) return;
        setSuggestion(
          response.data.status ? response.data.location || [] : [],
        );
      } catch (error) {
        if (requestId !== locationRequestId.current) return;
        setSuggestion([]);
        setPlaceError(kn.locationSearchFailed);
        console.warn('Location search failed:', error?.message);
      }
    }, 350);
  };

  // ================= LOCATION NOT FOUND =================

  const HandleLocationNotFound = () => {
    if (Birthplace.trim().length < 3) return;
    clearTimeout(locationSearchTimeout.current);
    const requestId = ++locationRequestId.current;
    axios.post(
      'https://shineastrology.in/shine_astro_connect/public/api/Search-Location',
      { location: Birthplace, Type: 'Map_Box' },
    ).then(response => {
      if (requestId !== locationRequestId.current) return;
      setSuggestion(
        response.data.status ? response.data.location || [] : [],
      );
    }).catch(error => {
      if (requestId !== locationRequestId.current) return;
      setSuggestion([]);
      setPlaceError(kn.locationSearchFailed);
      console.warn('Fallback location search failed:', error?.message);
    });
  };

  // ================= SELECT LOCATION =================

  const HandleSelectLocation = place => {
    clearTimeout(locationSearchTimeout.current);
    locationRequestId.current += 1;
    setBirthPlace(place.districts);
    setTimezone(place.TimeZone);
    setLongitude(place.longitude);
    setLatitude(place.latitude);
    setSuggestion([]);
    setPlaceError('');
    setLocationSelected(true);

    const selectedPlace = {
      districts: place.districts,
      TimeZone: place.TimeZone,
      longitude: place.longitude,
      latitude: place.latitude,
    };
    const updatedPlaces = [
      selectedPlace,
      ...recentPlaces.filter(
        recentPlace =>
          recentPlace.districts !== selectedPlace.districts ||
          recentPlace.latitude !== selectedPlace.latitude ||
          recentPlace.longitude !== selectedPlace.longitude,
      ),
    ].slice(0, 5);
    setRecentPlaces(updatedPlaces);
    AsyncStorage.setItem(
      'recentBirthLocations',
      JSON.stringify(updatedPlaces),
    ).catch(error => {
      console.warn('Recent location could not be saved:', error?.message);
    });
  };

  useEffect(() => {
    const appOpenAdUnitId = __DEV__
      ? TestIds.APP_OPEN
      : 'ca-app-pub-8854801573817034/1406967857';
    const cooldownMilliseconds = 4 * 60 * 60 * 1000;
    let appOpenAd;
    let adLoaded = false;
    let adShowing = false;
    let lastShownAt = 0;
    let disposed = false;
    const unsubscribeAdListeners = [];

    const showWhenEligible = async () => {
      if (
        disposed ||
        !adLoaded ||
        adShowing ||
        AppState.currentState !== 'active'
      ) {
        return;
      }

      adShowing = true;
      try {
        const storedTimestamp = await AsyncStorage.getItem(
          'lastAppOpenAdShownAt',
        );
        lastShownAt = Number(storedTimestamp) || lastShownAt;
      } catch (error) {
        adShowing = false;
        console.warn('App-open ad cooldown could not be read:', error?.message);
        return;
      }

      if (Date.now() - lastShownAt < cooldownMilliseconds) {
        adShowing = false;
        return;
      }

      lastShownAt = Date.now();
      try {
        await AsyncStorage.setItem(
          'lastAppOpenAdShownAt',
          String(lastShownAt),
        );
        await appOpenAd.show();
      } catch (error) {
        adShowing = false;
        console.warn('App-open ad could not be shown:', error?.message);
      }
    };

    const loadAd = () => {
      if (disposed) return;
      try {
        appOpenAd = AppOpenAd.createForAdRequest(appOpenAdUnitId, {
          requestNonPersonalizedAdsOnly: false,
        });
        adLoaded = false;
        unsubscribeAdListeners.push(
          appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
            adLoaded = true;
            showWhenEligible();
          }),
          appOpenAd.addAdEventListener(AdEventType.CLOSED, () => {
            adShowing = false;
            adLoaded = false;
            loadAd();
          }),
          appOpenAd.addAdEventListener(AdEventType.ERROR, error => {
            adLoaded = false;
            adShowing = false;
            console.warn('App-open ad failed:', error?.message);
          }),
        );
        appOpenAd.load();
      } catch (error) {
        console.warn('App-open ad setup failed:', error?.message);
      }
    };

    loadAd();
    const appStateSubscription = AppState.addEventListener(
      'change',
      nextAppState => {
        if (nextAppState !== 'active') return;
        if (adLoaded) {
          showWhenEligible();
        } else {
          appOpenAd?.load();
        }
      },
    );

    return () => {
      disposed = true;
      appStateSubscription.remove();
      unsubscribeAdListeners.forEach(unsubscribe => unsubscribe());
    };
  }, []);

  // ================= MAIN UI =================

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor="#FFF7F1"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >

        {/* HEADER */}

        <View style={styles.header}>
          <Image
            source={require('../Image/KannadaJathakaHeader.png')}
            style={styles.brandArtwork}
            resizeMode="contain"
            accessibilityLabel={kn.appName}
          />

          

          <Text style={styles.headerSubtitle}>
            {kn.discoverHoroscope}
          </Text>

          <View style={styles.headerDecoration}>
            <AntDesign name="star" size={11} color="#b981be" />
            <View style={styles.decorationLine} />
            <AntDesign name="star" size={11} color="#b981be" />
          </View>

          {/* <Image
            source={require('../Image/OrnateKannadaAstrologyBanner.png')}
            style={styles.astrologyBanner}
            resizeMode="contain"
            accessibilityLabel="Kannada astrology services banner"
          /> */}

        </View>

        {/* MAIN FORM CARD */}

        <View style={styles.formCard}>
          {/* PERSONAL DETAILS */}

          <View style={styles.sectionHeading}>

            <View style={styles.headingIcon}>
              <AntDesign name="user" size={20} color="#865A9B" />
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                {kn.personalDetails}
              </Text>

              <Text style={styles.sectionSubtitle}>
                {kn.basicInformation}
              </Text>
            </View>

          </View>

          {/* NAME */}

          <Text style={styles.label}>{kn.name}</Text>

          <View style={styles.inputContainer}>
            <AntDesign name="user" size={18} color="#865A9B" />

            <TextInput
              style={styles.textInput}
              placeholder={kn.namePlaceholder}
              placeholderTextColor="#8B8799"
              value={name}
              onChangeText={handleName}
            />
          </View>

          {NameError ? (
            <Text style={styles.error}>{NameError}</Text>
          ) : null}

          {/* GENDER */}

          <Text style={styles.label}>{kn.gender}</Text>

          <View style={styles.genderRow}>
            {[
              { value: 'Male', label: kn.male },
              { value: 'Female', label: kn.female },
            ].map(item => (
              <TouchableOpacity
                key={item.value}
                accessibilityRole="button"
                accessibilityState={{ selected: gender === item.value }}
                style={[
                  styles.genderButton,
                  gender === item.value && styles.genderButtonSelected,
                ]}
                onPress={() => {
                  setGender(item.value);
                  setGenderError('');
                }}>
                <Text
                  style={[
                    styles.genderButtonText,
                    gender === item.value && styles.genderButtonTextSelected,
                  ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {genderError ? (
            <Text style={styles.error}>{genderError}</Text>
          ) : null}

          <View style={styles.divider} />

          {/* DATE OF BIRTH */}

          <View style={styles.sectionHeading}>
            <View style={styles.headingIcon}>
              <AntDesign name="calendar" size={20} color="#865A9B" />
            </View>
            <View>
              <Text style={styles.sectionTitle}>{kn.dateOfBirth}</Text>
              {/* <Text style={styles.sectionSubtitle}>
                ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ
              </Text> */}
            </View>
          </View>

          <View style={[styles.inputContainer, styles.birthDateContainer]}>
            <AntDesign name="calendar" size={22} color="#865A9B" />
            <View style={styles.birthDateInputRow}>
              <View style={styles.birthDayInputWrapper}>
                <TextInput
                  ref={dayInputRef}
                  accessibilityLabel="ದಿನ"
                  placeholder="ದಿನ"
                  placeholderTextColor="#8B8799"
                  keyboardType="numeric"
                  maxLength={2}
                  value={day}
                  onChangeText={handleDayInput}
                  onBlur={() => day && setday(day.padStart(2, '0'))}
                  onSubmitEditing={() => monthInputRef.current?.focus()}
                  returnKeyType="next"
                  style={styles.birthDateTextInput}
                />
                <Text
                  pointerEvents="none"
                  style={[
                    styles.birthDateVisibleText,
                    !day && styles.birthDatePlaceholderText,
                  ]}>
                  {day || 'ದಿನ'}
                </Text>
              </View>
              <View style={styles.birthMonthInputWrapper}>
                <TextInput
                  ref={monthInputRef}
                  accessibilityLabel="ತಿಂಗಳು"
                  placeholder="ತಿಂಗಳು"
                  placeholderTextColor="#8B8799"
                  keyboardType="numeric"
                  maxLength={2}
                  value={month}
                  onChangeText={handleMonthInput}
                  onBlur={() => month && setmonth(month.padStart(2, '0'))}
                  onSubmitEditing={() => yearInputRef.current?.focus()}
                  returnKeyType="next"
                  style={styles.birthDateTextInput}
                />
                <Text
                  pointerEvents="none"
                  style={[
                    styles.birthDateVisibleText,
                    !month && styles.birthDatePlaceholderText,
                  ]}>
                  {month || 'ತಿಂಗಳು'}
                </Text>
              </View>
              <View style={styles.birthYearInputWrapper}>
                <TextInput
                  ref={yearInputRef}
                  accessibilityLabel="ವರ್ಷ"
                  placeholder="ವರ್ಷ"
                  placeholderTextColor="#8B8799"
                  keyboardType="numeric"
                  maxLength={4}
                  value={year}
                  onChangeText={handleYearInput}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  returnKeyType="done"
                  style={styles.birthDateTextInput}
                />
                <Text
                  pointerEvents="none"
                  style={[
                    styles.birthDateVisibleText,
                    !year && styles.birthDatePlaceholderText,
                  ]}>
                  {year || 'ವರ್ಷ'}
                </Text>
              </View>
            </View>
          </View>

          {yearError ? <Text style={styles.error}>{yearError}</Text> : null}

          <View style={styles.divider} />

          {/* TIME OF BIRTH */}

          <View style={styles.sectionHeading}>
            <View style={styles.headingIcon}>
              <AntDesign name="clockcircleo" size={20} color="#865A9B" />
            </View>
            <View>
              <Text style={styles.sectionTitle}>{kn.timeOfBirth}</Text>
              {/* <Text style={styles.sectionSubtitle}>
                ನಿಮ್ಮ ಜನನ ಸಮಯವನ್ನು ನಮೂದಿಸಿ
              </Text> */}
            </View>
          </View>

          <View style={styles.inputContainer}>
            <AntDesign name="clockcircleo" size={22} color="#865A9B" />
            <View style={styles.birthTimeInputRow}>
              <View style={styles.birthHourInputWrapper}>
                <TextInput
                  ref={hourInputRef}
                  accessibilityLabel="ಗಂಟೆ"
                  placeholder="ಗಂಟೆ"
                  placeholderTextColor="#8B8799"
                  keyboardType="numeric"
                  maxLength={2}
                  value={hour}
                  onChangeText={handleHourInput}
                  onBlur={() => hour && sethour(hour.padStart(2, '0'))}
                  onSubmitEditing={() => minuteInputRef.current?.focus()}
                  returnKeyType="next"
                  style={styles.textInput}
                />
              </View>
              <Text style={styles.birthTimeSeparator}>:</Text>
              <View style={styles.birthMinuteInputWrapper}>
                <TextInput
                  ref={minuteInputRef}
                  accessibilityLabel="ನಿಮಿಷ"
                  placeholder="ನಿಮಿಷ"
                  placeholderTextColor="#8B8799"
                  keyboardType="numeric"
                  maxLength={2}
                  value={minute}
                  onChangeText={handleMinuteInput}
                  onBlur={() => minute && setminute(minute.padStart(2, '0'))}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  returnKeyType="done"
                  style={styles.textInput}
                />
              </View>
              <View style={styles.birthPeriodButtonWrapper}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="ಪೂರ್ವಾಹ್ನ ಅಥವಾ ಅಪರಾಹ್ನ ಆಯ್ಕೆಮಾಡಿ"
                  style={styles.periodButton}
                  onPress={() => {
                    setperiod(current => (current === 'PM' ? 'AM' : 'PM'));
                    sethourError('');
                  }}>
                  <Text style={styles.periodText}>
                    {period === 'PM' ? 'PM' : 'AM'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {hourError ? <Text style={styles.error}>{hourError}</Text> : null}

          <View style={styles.divider} />

          {/* PLACE OF BIRTH */}

          <View style={styles.sectionHeading}>

            <View style={styles.headingIcon}>
              <AntDesign name="enviromento" size={20} color="#865A9B" />
            </View>

            <View>
              <Text style={styles.sectionTitle}>{kn.birthPlace}</Text>

              <Text style={styles.sectionSubtitle}>
                {kn.searchBirthPlace}
              </Text>
            </View>

          </View>

          <View style={styles.locationContainer}>
            <TextInput
              style={styles.locationInput}
              placeholder={kn.searchBirthPlace}
              placeholderTextColor="#8B8799"
              value={Birthplace}
              onChangeText={HandleLocationChange}
            />

            {Birthplace.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  setBirthPlace('');
                  setLatitude('');
                  setLongitude('');
                  setTimezone('');
                  setSuggestion([]);
                  setLocationSelected(false);
                }}
              >
                <AntDesign
                  name="closecircle"
                  size={20}
                  color="#B04466"
                />
              </TouchableOpacity>
            )}

          </View>

          {PlaceError ? (
            <Text style={styles.error}>{PlaceError}</Text>
          ) : null}

          {!Birthplace && recentPlaces.length > 0 && (
            <View style={styles.suggestionBox}>
              <Text style={styles.recentPlacesTitle}>{kn.recentLocations}</Text>
              {recentPlaces.map((place, index) => (
                <TouchableOpacity
                  key={`${place.latitude}-${place.longitude}-${index}`}
                  onPress={() => HandleSelectLocation(place)}
                  style={styles.suggestionItem}>
                  <AntDesign name="enviroment" size={19} color="#D56B8C" />
                  <Text style={styles.suggestionText}>{place.districts}</Text>
                  <AntDesign name="right" size={14} color="#8B8799" />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* LOCATION SUGGESTIONS */}

          {Suggestion && Suggestion.length > 0 && Birthplace.length >= 3 && !locationSelected && (

            <View style={styles.suggestionBox}>

              {Suggestion.map((place, index) => (

                <TouchableOpacity
                  key={index}
                  onPress={() => HandleSelectLocation(place)}
                  style={styles.suggestionItem}
                >

                  <AntDesign
                    name="enviroment"
                    size={19}
                    color="#D56B8C"
                  />

                  <Text style={styles.suggestionText}>
                    {place.districts}
                  </Text>

                  <AntDesign
                    name="right"
                    size={14}
                    color="#8B8799"
                  />

                </TouchableOpacity>

              ))}

              <TouchableOpacity
                style={styles.locationNotFound}
                onPress={HandleLocationNotFound}
              >
                <Text style={styles.locationNotFoundText}>
                  {kn.locationNotFound}
                </Text>
              </TouchableOpacity>

            </View>

          )}

          {/* SUBMIT BUTTON */}

          <TouchableOpacity
            activeOpacity={0.85}
            disabled={loader}
            onPress={handleSubmitForm}
            style={styles.submitButton}
          >

            {loader ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.submitText}>
                  {kn.submit}
                </Text>

                <AntDesign
                  name="arrowright"
                  size={20}
                  color="#FFFFFF"
                />
              </>
            )}

          </TouchableOpacity>

          <Text style={styles.footerText}>
            {kn.accurateBirthDetails}
          </Text>

        </View>

        {/* GOOGLE SIGN-IN MODAL */}

        <Modal
          isVisible={isModalVisible}
          backdropOpacity={0.5}
          onBackdropPress={() => setModalVisible(false)}
          onBackButtonPress={() => setModalVisible(false)}
          style={styles.modal}
        >

          <View style={styles.modalCard}>

            <View style={styles.modalIcon}>
              <AntDesign
                name="user"
                size={30}
                color="#865A9B"
              />
            </View>

            <Text style={styles.modalTitle}>
              {kn.welcome}
            </Text>

            <Text style={styles.modalSubtitle}>
              {kn.continueGoogleAccount}
            </Text>

            <TouchableOpacity
              onPress={signIn}
              activeOpacity={0.85}
              style={styles.googleButton}
            >

              <Image
                style={styles.googleImage}
                source={require('../Image/download.png')}
              />

              <Text style={styles.googleText}>
                {kn.continueGoogle}
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>
                {kn.cancel}
              </Text>
            </TouchableOpacity>

          </View>

        </Modal>

        <View style={{ height: 40 }} />

      </ScrollView>


    </View>
  );
};

export default Main;


// ================= PROFESSIONAL UI STYLES =================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF8F3',
  },

  scrollContent: {
    paddingBottom: 35,
  },

  // BRAND HEADER

  header: {
    backgroundColor: '#faf5f5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 0,
    paddingBottom: 20,
    paddingHorizontal: 1,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    borderBottomWidth: 1,
    borderBottomColor: '#2e2623',
  },

  brandArtwork: {
    width: '100%',
    height: 150,
    marginBottom: 5,
  },

  astrologyBanner: {
    width: '10%',
    aspectRatio: 1,
    marginBottom: 1,
  },

  headerSubtitle: {
    fontSize: 20,
    color: '#51405D',
    marginTop: 1,
    letterSpacing: 0.2,
    textAlign: 'center',
  },

  headerDecoration: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 3,
  },

  decorationLine: {
    height: 1,
    width: 40,
    backgroundColor: '#E8A6B7',
  },

  // FORM CARD

  formCard: {
    backgroundColor: '#FFFEFC',
    marginHorizontal: 16,
    marginTop: 10,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#F1E4E0',
    elevation: 3,
    shadowColor: '#6E4E73',
    shadowOffset: {
      width: 1,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 11,
  },

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 5,
  },

  headingIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FCEBF0',
    borderWidth: 1,
    borderColor: '#F5D6E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#3F2D4D',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#887B8C',
    marginTop: 3,
  },

  // LABELS

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#51405D',
    marginBottom: 9,
    marginTop: 12,
  },

  smallLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#887B8C',
    marginBottom: 8,
    letterSpacing: 1,
    textAlign: 'center',
  },

  // INPUTS

  inputContainer: {
    height: 54,
    backgroundColor: '#FFFCFA',
    borderWidth: 1,
    borderColor: '#EADDD9',
    borderRadius: 14,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  textInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#3F2D4D',
  },

  dropdownContainer: {
    height: 52,
    backgroundColor: '#FFFCFA',
    borderWidth: 1,
    borderColor: '#EADDD9',
    borderRadius: 14,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  dropdown: {
    flex: 1,
    height: 50,
  },

  placeholderStyle: {
    fontSize: 14,
    color: '#958A98',
  },

  selectedText: {
    fontSize: 15,
    color: '#3F2D4D',
  },

  inputSearchStyle: {
    height: 42,
    fontSize: 14,
  },

  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },

  genderButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EADDD9',
    backgroundColor: '#FFFCFA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  genderButtonSelected: {
    borderColor: '#80558D',
    backgroundColor: '#80558D',
  },

  genderButtonText: {
    color: '#5D4D63',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },

  genderButtonTextSelected: {
    color: '#FFFFFF',
  },

  recentPlacesTitle: {
    color: '#3F2D4D',
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingTop: 8,
  },

  row: {
    flexDirection: 'row',
    gap: 9,
    width: '100%',
  },

  flexInput: {
    flex: 1,
    minWidth: 0,
  },

  dateInput: {
    height: 52,
    width: '100%',
    backgroundColor: '#FFFCFA',
    borderWidth: 1,
    borderColor: '#EADDD9',
    borderRadius: 14,
    textAlign: 'center',
    fontSize: 15,
    color: '#3F2D4D',
    paddingHorizontal: 3,
  },

  birthDateContainer: {
    height: 72,
    paddingHorizontal: 12,
  },

  birthDateInputRow: {
    flexDirection: 'row',
    flex: 1,
    minWidth: 0,
    gap: 8,
  },

  birthDateTextInput: {
    width: '100%',
    minWidth: 0,
    height: '100%',
    backgroundColor: '#FFFCFA',
    borderWidth: 1,
    borderColor: '#EADDD9',
    borderRadius: 12,
    color: '#3F2D4D',
    fontSize: 15,
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: 2,
    includeFontPadding: false,
  },

  birthDateVisibleText: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    color: '#3F2D4D',
    fontSize: 15,
    textAlign: 'center',
    textAlignVertical: 'center',
  },

  birthDatePlaceholderText: {
    color: '#958A98',
  },

  birthDayInputWrapper: {
    flex: 1.9,
    minWidth: 0,
  },

  birthMonthInputWrapper: {
    flex: 1.5,
    minWidth: 0,
  },

  birthYearInputWrapper: {
    flex: 1.8,
    minWidth: 0,
  },

  birthTimeInputRow: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    gap: 10,
  },

  birthHourInputWrapper: {
    flex: 1.05,
  },

  birthMinuteInputWrapper: {
    flex: 1.05,
  },

  birthPeriodButtonWrapper: {
    flex: 2.1,
  },

  birthTimeSeparator: {
    color: '#887B8C',
    fontSize: 18,
  },

  periodButton: {
    height: 54,
    width: '100%',
    backgroundColor: '#FCEBF0',
    borderWidth: 1,
    borderColor: '#F5D6E0',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  periodText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#704960',
    textAlign: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: '#F1E8E8',
    marginVertical: 20,
  },

  // LOCATION

  locationContainer: {
    minHeight: 54,
    backgroundColor: '#FFFCFA',
    borderWidth: 1,
    borderColor: '#EADDD9',
    borderRadius: 14,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  locationInput: {
    flex: 1,
    minHeight: 50,
    fontSize: 14,
    color: '#3F2D4D',
  },

  suggestionBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0E2E1',
    borderRadius: 14,
    marginTop: 8,
    padding: 8,
    elevation: 3,
  },

  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F5EDED',
    gap: 12,
  },

  suggestionText: {
    fontSize: 14,
    color: '#51405D',
    flex: 1,
  },

  locationNotFound: {
    backgroundColor: '#FCEBF0',
    padding: 12,
    borderRadius: 9,
    marginTop: 8,
  },

  locationNotFoundText: {
    textAlign: 'center',
    color: '#80558D',
    fontWeight: '600',
    fontSize: 14,
  },

  // ERROR

  error: {
    color: '#B04466',
    fontSize: 11,
    marginTop: 5,
  },

  // SUBMIT BUTTON

  submitButton: {
    backgroundColor: '#80558D',
    height: 56,
    borderRadius: 16,
    marginTop: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    elevation: 3,
    shadowColor: '#674274',
    shadowOpacity: 0.22,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  submitText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.2,
  },

  footerText: {
    color: '#887B8C',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 15,
  },

  // GOOGLE MODAL

  modal: {
    justifyContent: 'center',
    margin: 22,
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
  },

  modalIcon: {
    height: 65,
    width: 65,
    borderRadius: 35,
    backgroundColor: '#FCEBF0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#3F2D4D',
    marginTop: 15,
  },

  modalSubtitle: {
    fontSize: 13,
    color: '#887B8C',
    marginTop: 8,
    marginBottom: 22,
    textAlign: 'center',
  },

  googleButton: {
    backgroundColor: '#80558D',
    width: '100%',
    height: 52,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  googleImage: {
    height: 24,
    width: 24,
  },

  googleText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  cancelButton: {
    padding: 12,
    marginTop: 8,
  },

  cancelText: {
    color: '#887B8C',
    fontSize: 14,
  },

  // PDF VIEWER

  pdfContainer: {
    position: 'absolute',
    bottom: 15,
    right: 12,
  },

});   
