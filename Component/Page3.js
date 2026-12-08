// project/AwesomeProject/Component/Page3.js
// AwesomeProject/Component/Page3.js
// Component/Page3.js
import {View, Text, Dimensions, ScrollView} from 'react-native';
import {mahaThisai} from '../Component/Data/List.js';
import {BannerAd, BannerAdSize, TestIds} from 'react-native-google-mobile-ads';
import {useState, useEffect} from 'react';
  import Share from 'react-native-share';
import kn from './i18n/kn.json';
import ReportHeader from './ReportHeader.js';
const Page3 = ({udumagathasa}) => {
  const adUnitId = __DEV__
    ? TestIds.BANNER
    : 'ca-app-pub-8854801573817034/6517476690';
  const width = Dimensions.get('window').width;
  const height = Dimensions.get('window').height;
  const kattam_height = Math.floor(height / 8);
  console.log('udumaga thasa',udumagathasa);

  //   useEffect(() => {
  //     for (let i = 1; i <= 9; i++) {
  //       const data = route.params.udumagathas.udumaga_thasa;
  //       const data_val = data['data' + i];
  //       const puthi = i == 1 ? data_val.puthi1 : data_val['puthi' + i + '1'];
  //       const startdate = i == 1 ? data_val.puthi_st_date1 : data_val['puthi_st_date' + i + '1']
  //       const enddate = i == 1 ? data_val.puthi_ed_date9 : data_val['puthi_ed_date' + i + '9']
  //       setmahadhisaiArray((prevstate) => [...prevstate, { thisai: puthi, startdate: startdate, enddate: enddate }])
  // }
  // },[])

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
    <View style={{flex: 1, width: width, backgroundColor: '#FFF8F3'}}>
      {/* <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text style={{fontSize: 25, fontWeight: 'bold', marginTop: 20}}>
          Malayalam Jadagam
        </Text>
      </View> */}
      <ReportHeader onShare={handleShare} />
        {/* <Text
            style={{
              textAlign: 'center',
              fontSize: 25,
              fontWeight: 'bold',
              marginVertical: 30,
            }}>
            Malayalam Jadagam{' '}
          </Text> */}
        {/* </View> */}

        {/* <Text style={{fontSize: 28, fontWeight: 'bold', marginLeft: 20}}>
            Navamsam kattam
          </Text> */}
      <ScrollView>
      <Text
        style={{
          fontSize: 25,
          fontWeight: 'bold',
          padding: 20,
          // borderWidth: 1,
          //  borderColor: 'rgba(190,137,2,0.8)',
          textAlign: 'center',
          color: '#80558D',
        }}>
      ಮಹಾದಶೆ
      </Text>
      {/* 
      <View>
        <Text
          style={{
            fontSize: 16,
            marginTop: 30,
            marginLeft: 20,
            fontWeight: 'bold',
          }}>
          Maha Thisai
        </Text>
      </View> */}

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 10,
          marginTop: 20,
          marginHorizontal: 10,
        }}>
        <Text
          style={{fontSize: 18, padding: 5, fontWeight: 'bold', width: '32%'}}>
     ಮಹಾದಶಾ 
        </Text>
        <Text
          style={{fontSize: 18, padding: 5, fontWeight: 'bold', width: '32%'}}>
         ಆದಿ
        </Text>
        <Text
          style={{fontSize: 18, padding: 5, fontWeight: 'bold', width: '32%'}}>
     ವರೆಗೆ ಕೂಡ
        </Text>
      </View>
     
      <View
              style={{
                flex: 1,
                alignItems: 'center',
                marginTop: 10,
                gap: 8,
                marginHorizontal: 10,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  columnGap: 10,
                  backgroundColor: 'rgba(233, 174, 193, 0.24)',
                  padding: 10,
                  marginHorizontal: 10,
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi1}</Text>
                </View>
                <View style={{width: '35%',alignItems:"start"}}>
                  <Text style={{fontSize: 16}}> {udumagathasa.puthi_st_date1}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}>
                    {udumagathasa.puthi_ed_date9}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  columnGap: 10,
                  marginHorizontal: 10,
                  padding: 10,
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi2}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}> {udumagathasa.puthi_st_date21}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}>
                    {udumagathasa.puthi_ed_date29}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                  backgroundColor: 'rgba(233, 174, 193, 0.24)',
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi3}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}> {udumagathasa.puthi_st_date31}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}>
                    {udumagathasa.puthi_ed_date39}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi4}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}> {udumagathasa.puthi_st_date41} </Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}>
                    {udumagathasa.puthi_ed_date49}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                  backgroundColor: 'rgba(233, 174, 193, 0.24)',
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi5}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}>{udumagathasa.puthi_st_date51}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}>
                    {udumagathasa.puthi_ed_date59}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi6}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}> {udumagathasa.puthi_st_date61}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}>
                    {udumagathasa.puthi_ed_date69}
                  </Text>
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  marginHorizontal: 10,
                  padding: 10,
                  columnGap: 10,
                  backgroundColor: 'rgba(233, 174, 193, 0.24)',
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi7}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}>{udumagathasa.puthi_st_date71}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}>
                    {udumagathasa.puthi_ed_date79}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi8}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}> {udumagathasa.puthi_st_date81}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}>
                    {udumagathasa.puthi_ed_date89}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                  backgroundColor: 'rgba(233, 174, 193, 0.24)',
                }}>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16,color:"#80558D",fontWeight:"bold"}}>{udumagathasa.puthi9}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize: 16}}> {udumagathasa.puthi_st_date91}</Text>
                </View>
                <View style={{width: '35%'}}>
                  <Text style={{fontSize:15}}>
                    {udumagathasa.puthi_ed_date99}
                  </Text>
                </View>
              </View>
              {/* <View
                style={{
                  flexDirection: 'row',
                  padding: 10,
                  columnGap: 10,
                  marginHorizontal: 10,
                }}>
                <View style={{width: '45%'}}>
                  <Text style={{fontSize: 16}}>{udumagathasa.puthi9}</Text>
                </View>
                <View style={{width: '10%'}}>
                  <Text style={{fontSize: 16}}> -</Text>
                </View>
                <View style={{width: '45%'}}>
                  <Text style={{fontSize: 16}}>
                    {}
                  </Text>
                </View>
              </View> */}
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
    </View>
  );
};
export default Page3;
