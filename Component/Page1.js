// Component/Page1.js
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  ScrollView
} from 'react-native';
import {BannerAd, BannerAdSize, TestIds} from 'react-native-google-mobile-ads';
import LinearGradient from 'react-native-linear-gradient';
  import Share from 'react-native-share';
import kn from './i18n/kn.json';
import ReportHeader from './ReportHeader.js';
const Page1 = ({horoscopedata}) => {

  const adUnitId = __DEV__
    ? TestIds.BANNER
    : 'ca-app-pub-8854801573817034/6517476690';

  const width = Dimensions.get('window').width;
  const height = Dimensions.get('window').height;
  const kattam_height = Math.floor(height / 8);
  // console.log(height)
  // console.log('amsam', horoscopedata.a12);

  const handleShare = async () => {
        const shareOptions = {
          message: kn.shareReportMessage,
          url: 'https://play.google.com/store/apps/details?id=com.kannadamjadagamapp ',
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
    {/* <Text style={{color:"#004d99",fontSize:20,fontWeight:"bold",textAlign:"center",marginTop:10}}>testghghgh</Text> */}
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <View style={{flex: 1, width: width, backgroundColor: '#FFF8F3'}}>
          <ReportHeader onShare={handleShare} />

          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View style={{width: width - 40, alignSelf: 'center'}}>
              <View
                style={{
                  width: '100%',
                  backgroundColor: '#FFFEFC',
                  borderColor: 'rgba(128,85,141,0.55)',
                  borderWidth: 1,
                  borderRadius: 3,
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View
                    style={{
                      borderWidth: 1,
                      borderTopLeftRadius: 3,
                      // borderTopRightWidth
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    {horoscopedata.a12.includes('ಲ') && (
                      <>
                        <View style={styles.rasilaknam}></View>
                        <View style={styles.rasilaknam2}></View>
                      </>
                    )}
                    <Text style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                      {horoscopedata.a12}
                    </Text>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a1.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a1}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a2.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a2}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      borderTopRightRadius: 3,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    {horoscopedata.a3.includes('ಲ') && (
                      <>
                        <View style={styles.rasilaknam}></View>
                        <View style={styles.rasilaknam2}></View>
                      </>
                    )}
                    <Text style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                      {horoscopedata.a3}
                    </Text>
                  </View>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a11.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a11}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '50%',
                      borderColor: 'rgba(128,85,141,0.55)',
                      borderBottomWidth: 0,
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                    }}>
                    {/* <Image
                      style={{height: 30, width: 160}}
                      source={require('../Image/Navamsam.png')}
                    /> */}
                     <Text style={{color:"#D56B8C",fontSize:20,fontWeight:"bold",height:30}}>  ನವಂಸ ಕಟ್ಟು</Text>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a4.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a4}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={{flexDirection: 'row'}}>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a10.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a10}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '50%',
                      borderColor: 'rgba(128,85,141,0.55)',
                      borderTopWidth: 0,
                    }}></View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a5.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a5}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={{flexDirection: 'row'}}>
                  <View
                    style={{
                      borderWidth: 1,
                      borderBottomLeftRadius: 3,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    {horoscopedata.a9.includes('ಲ') && (
                      <>
                        <View style={styles.rasilaknam}></View>
                        <View style={styles.rasilaknam2}></View>
                      </>
                    )}
                    <Text style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                      {horoscopedata.a9}
                    </Text>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a8.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a8}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    <View
                      style={{
                        width: '100%',
                        minHeight: kattam_height,
                      }}>
                      {horoscopedata.a7.includes('ಲ') && (
                        <>
                          <View style={styles.rasilaknam}></View>
                          <View style={styles.rasilaknam2}></View>
                        </>
                      )}
                      <Text
                        style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                        {horoscopedata.a7}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      borderWidth: 1,
                      borderBottomRightRadius: 3,
                      minHeight: kattam_height,
                      width: '25%',
                      borderColor: 'rgba(128,85,141,0.55)',
                    }}>
                    {horoscopedata.a6.includes('ಲ') && (
                      <>
                        <View style={styles.rasilaknam}></View>
                        <View style={styles.rasilaknam2}></View>
                      </>
                    )}
                    <Text style={{padding: 10, fontSize: 17, color: '#3F2D4D'}}>
                      {horoscopedata.a6}
                    </Text>
                  </View>
                </View>
              </View>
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
        </View>   
    
      
      </ScrollView>
        
    </>
  );
};
const styles = StyleSheet.create({
  rasilaknam: {
    borderBottomWidth: 2,
    borderColor: '#E8A6B7',
    width: 30,
    top: 10,
    position: 'absolute',
    marginLeft: -4,
    transform: [{rotate: '-45deg'}],
  },
  rasilaknam2: {
    borderBottomWidth: 2,
    borderColor: '#E8A6B7',
    width: 40,
    position: 'absolute',
    marginLeft: -5,
    top: 13,
    transform: [{rotate: '-45deg'}],
  },
});

export default Page1;
