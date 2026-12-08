// Component/Page5.js
import {View, Text, Dimensions, ScrollView} from 'react-native';
import Share from 'react-native-share';
import {BannerAd, BannerAdSize, TestIds} from 'react-native-google-mobile-ads';
import kn from './i18n/kn.json';
import ReportHeader from './ReportHeader.js';

const Page5 = ({Dhosangal}) => {
  const adUnitId = __DEV__
    ? TestIds.BANNER
    : 'ca-app-pub-8854801573817034/6517476690';
  const width = Dimensions.get('window').width;
  const sevvaiDosha = Dhosangal?.sevvai_Dhoasm ?? 'ವಿವರ ಲಭ್ಯವಿಲ್ಲ';
  const rahuKetuDosha = Dhosangal?.RakuKethuDhosam ?? 'ವಿವರ ಲಭ್ಯವಿಲ್ಲ';

  const handleShare = async () => {
    try {
      await Share.open({
        message: kn.shareReportMessage,
        url: 'https://play.google.com/store/apps/details?id=com.kannadamjadagamapp',
        title: kn.appName,
      });
    } catch (error) {
      console.log('ಹಂಚಿಕೆ ದೋಷ:', error);
    }
  };

  return (
    <View style={{flex: 1, width, backgroundColor: '#FFF8F3'}}>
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
          ದೋಷಗಳು
        </Text>

        <View style={{gap: 20}}>
          <View
            style={{
              marginTop: 20,
              alignItems: 'center',
              gap: 10,
              padding: 20,
              borderRadius: 10,
              backgroundColor: 'rgba(233, 174, 193, 0.24)',
              marginHorizontal: 20,
            }}>
            <Text
              style={{
                fontSize: 20,
                color: '#80558D',
                fontWeight: 'bold',
                textAlign: 'center',
              }}>
              ಅಂಗಾರಕ ದೋಷ
            </Text>
            <Text>ಈ ಜಾತಕದಲ್ಲಿ ಮಂಗಳನು ದೋಷಕಾರಿಯಾಗಿದ್ದಾನೆ</Text>
            <Text
              style={{
                textAlign: 'center',
                fontSize: 16,
                fontWeight: 'bold',
                minHeight: 50,
                color: sevvaiDosha === 'ಇಲ್ಲ' ? 'green' : 'orange',
              }}>
              {sevvaiDosha}
            </Text>
          </View>

          <View
            style={{
              marginTop: 20,
              alignItems: 'center',
              gap: 10,
              padding: 20,
              borderRadius: 10,
              backgroundColor: 'rgba(233, 174, 193, 0.24)',
              marginHorizontal: 20,
            }}>
            <Text
              style={{
                fontSize: 20,
                color: '#80558D',
                fontWeight: 'bold',
              }}>
              ರಾಹು–ಕೇತು ದೋಷ
            </Text>
            <Text>ಈ ಜಾತಕದಲ್ಲಿ ರಾಹು–ಕೇತು ದೋಷ ಇದೆ</Text>
            <Text
              style={{
                fontSize: 16,
                fontWeight: 'bold',
                minHeight: 30,
                color: rahuKetuDosha === 'ಇಲ್ಲ' ? 'green' : 'orange',
              }}>
              {rahuKetuDosha}
            </Text>
          </View>
        </View>

        <View style={{marginVertical: 25}}>
          <View style={{width, height: 100}}>
            <BannerAd
              unitId={adUnitId}
              size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
              requestOptions={{requestNonPersonalizedAdsOnly: false}}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Page5;
