// Component/Page4.js

import {View, Text, Dimensions, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BannerAd, BannerAdSize, TestIds} from 'react-native-google-mobile-ads';
import axios from 'axios';
  import Share from 'react-native-share';
import kn from './i18n/kn.json';
  import ReportHeader from './ReportHeader.js';
const Page4 = ({personalInfo,palangal,babyname}) => {
  const adUnitId = __DEV__
    ? TestIds.BANNER
    : 'ca-app-pub-8854801573817034/6517476690';
  // console.log('personal info', personalInfo);
  const width = Dimensions.get('window').width;
  const height = Dimensions.get('window').height;
  const kattam_height = Math.floor(height / 8);
  // const [babyNameData, setBabyNameData] = useState([]);
  // const [palangal, setPalangal] = useState('');
  // const [nameLetters, setNameLetters] = useState('');
  // console.log(babyNameData, 'bdata');
  // useEffect(() => {
  //   const data = {
  //     natchitram: personalInfo.jathaga_vibaram.natchathiram_tamil,
  //   };

  //   const url =
  //     'https://shineastrology.in/professional_api/public/api/Malayalam-Baby-Names';
  //   axios.post(url, data).then(response => {
  //     if (response.data.status) {
  //       console.log('API Response:', response.data.data);
  //       setBabyNameData(response.data.data);
  //       setPalangal(response.data.data[0].palangal);
  //       const splitData=response.data.data[0].tamil_names.split(':')[1]
  //       setNameLetters(splitData);
  //     } else {
  //       console.error('error occured');
  //     }
  //   });
  // }, []);
  const handleShare = async () => {
        const shareOptions = {
          message: kn.shareReportMessage,
          url: 'https://play.google.com/store/apps/details?id=com.kannadamjadagamapp',
          title: kn.appName,
        };

        try {
          const result = await Share.open(shareOptions);
          console.log(result);
        } catch (error) {
          console.log('Error sharing:', error);
        }
      };

  return (
    <>
      <View style={{flex: 1, width: width, backgroundColor: '#FFF8F3'}}>
        <ReportHeader onShare={handleShare} />
     <ScrollView>
        <Text
          style={{
            fontSize: 25,
            fontWeight: 'bold',
            padding: 20,
            textAlign: 'center',
            color: '#80558D',
          }}>
         ನಕ್ಷತ್ರದ ಅನುಸಾರವಾಗಿ ಹೆಸರಿನ ಮೊದಲ ಅಕ್ಷರಗಳು
        </Text>
        <View style={{alignItems: 'center'}}>
          <View
            style={{marginTop: 20, alignItems: 'center', marginHorizontal: 20}}>
            <Text
              style={{
                backgroundColor: 'rgba(233, 174, 193, 0.24)',
                padding: 20,
                borderRadius: 10,
              }}>
            ಮಗು ಹುಟ್ಟಿದ ನಕ್ಷತ್ರದ ಅನುಸಾರವಾಗಿ ಹೆಸರನ್ನು ಇಟ್ಟರೆ, ಮಗುವಿನ ಭವಿಷ್ಯ ಉತ್ತಮವಾಗಿರುತ್ತದೆ.
            </Text>
          </View>
        </View>
        <View
          style={{
            borderRadius: 10,
            marginVertical: 20,
            marginHorizantal: 20,
            // backgroundColor: 'rgba(190,200,237,0.42)',
            backgroundColor: 'rgba(233, 174, 193, 0.24)',
          }}>
          <View style={{alignItems: 'center'}}>
            <View>
              <Text
                style={{
                  fontSize: 20,
                  marginLeft: 10,
                  marginTop: 30,
                  color: '#80558D',
                  fontWeight: 'bold',
                  marginBottom: 10,
                  textAlign:"center"
                }}>
                ನಿಮ್ಮ ನಕ್ಷತ್ರ 
              </Text>

              <View
                style={{
                  alignItems: 'center',
                  backgroundColor: 'white',
                  borderRadius: 10,
                  padding: 10,
                }}>
                <Text style={{fontWeight: 'bold', fontSize: 20}}>
                  {personalInfo.jathaga_vibaram.natchathiram}
                </Text>
              </View>
            </View>
            <View>
              {/* {palangal && ( */}
                <Text
                  style={{marginTop: 20, padding: 10, marginHorizontal: 10}}>
                 {palangal}
                </Text>
              {/* )} */}
            </View>
          </View>

          <View style={{alignItems: 'center'}}>
            <View style={{marginBottom: 10}}>
              <Text
                style={{
                  fontSize: 20,
                  marginLeft: 10,
                  color: '#80558D',
                  fontWeight: 'bold',
                }}>
                
              </Text>
            </View>
            <View
              style={{
                alignItems: 'center',
                backgroundColor: 'white',
                borderRadius: 10,
                padding: 10,
              }}>
              <Text style={{fontWeight: 'bold', fontSize: 17}}>
                {/* {nameLetters &&  */}
                <Text> {babyname}</Text>
                {/* } */}
              </Text>
            </View>
            <Text style={{marginTop: 20, padding: 10, marginHorizontal: 10}}>
ಅಕ್ಷರಗಳಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಹೆಸರುಗಳು ವಿಶೇಷವಾಗಿರುತ್ತವೆ
            </Text>
          </View>
         
        </View>
         <View style={{ marginVertical: 25 }}>
            <View style={{ width: width, height: 100 }}>
                         <BannerAd
                           unitId={adUnitId}
                           size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
                           requestOptions={{ requestNonPersonalizedAdsOnly: false }}
                         />
                       </View>
          </View>
 </ScrollView>
      </View>
    </>
  );
};
export default Page4;
