// Component/Page2.js
import {
  View,
  Text,
  Dimensions,
  ScrollView,
} from 'react-native';
import { data } from '../Component/Data/List.js';
import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';
import Share from 'react-native-share';
import kn from './i18n/kn.json';
import ReportHeader from './ReportHeader.js';
const Page2 = ({ nirayana_spoodam }) => {
  const adUnitId = __DEV__
    ? TestIds.BANNER
    : 'ca-app-pub-8854801573817034/6517476690';
  const width = Dimensions.get('window').width;
  const height = Dimensions.get('window').height;
  const kattam_height = Math.floor(height / 8);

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
  // console.log('data', data);
  // console.log(height);

  return (
    <ScrollView style={{ flex: 1, width: width, backgroundColor: '#FFF8F3' }}>
      <ReportHeader onShare={handleShare} />
      <Text
        style={{
          fontSize: 25,
          fontWeight: 'bold',
          padding: 20,
          textAlign: 'center',
          color: '#80558D',
        }}
      >
        ಗ್ರಹ ಸ್ಥಿತಿ
      </Text>
     
      {nirayana_spoodam.map((item, index) => (
        <>
          <View
            style={{
              marginTop: 10,
              flexDirection: 'row',
              gap: 3,
              marginHorizontal: 10,
              paddingBottom: 8,
              backgroundColor:
                index % 2 != 0 ? 'rgba(233, 174, 193, 0.24)' : 'transparent',
            }}
          >
            <View style={{ width: '20%' }}>
              {index == 0 && (
                <View style={{ height: 50 }}>
                  <Text
                    style={{
                      color: '#3F2D4D',
                      fontWeight: 'bold',
                      fontSize: 16,
                      padding: 5,
                    }}
                  >
                    {data[0].head}
                  </Text>
                </View>
              )}
              <Text
                style={{ color: '#80558D', fontWeight: 'bold', padding: 10 }}
              >
                {item.kirangal}
              </Text>
            </View>
            <View style={{ width: '20%' }}>
              {index == 0 && (
                <View style={{ height: 50 }}>
                  <Text
                    style={{
                      color: '#3F2D4D',
                      fontWeight: 'bold',
                      fontSize: 16,
                      padding: 5,
                      height: 70,
                    }}
                  >
                    {data[1].head}
                  </Text>
                </View>
              )}
              <Text style={{ padding: 10 }}>{item.paagaiKalai}</Text>
            </View>
            <View style={{ width: '20%' }}>
              {index == 0 && (
                <View style={{ height: 50 }}>
                  <Text
                    style={{
                      color: '#3F2D4D',
                      fontWeight: 'bold',
                      fontSize: 16,
                      padding: 5,
                      height: 80,
                    }}
                  >
                    {data[2].head}
                  </Text>
                </View>
              )}
              <Text style={{ padding: 10 }}>{item.rasi}</Text>
            </View>
            <View style={{ width: '20%' }}>
              {index == 0 && (
                <View style={{ height: 50 }}>
                  <Text
                    style={{
                      color: '#3F2D4D',
                      fontWeight: 'bold',
                      fontSize: 16,
                      padding: 5,
                    }}
                  >
                    {data[3].head}
                  </Text>
                </View>
              )}
              <Text style={{ padding: 10 }}>{item.paagaiKalai1}</Text>
            </View>
            <View style={{ width: '20%' }}>
              {index == 0 && (
                <View style={{ height: 50 }}>
                  <Text
                    style={{
                      color: '#3F2D4D',
                      fontWeight: 'bold',
                      fontSize: 16,
                      padding: 5,
                    }}
                  >
                    {data[4].head}
                  </Text>
                </View>
              )}
              <Text style={{ padding: 10 }}>{item.natchathiram}</Text>
            </View>
          </View>
        </>
      ))}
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
  );
};
export default Page2;
