import React, {useEffect, useRef, useState} from 'react';
import {
  BackHandler,
  Dimensions,
  Linking,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';
import InAppReview from 'react-native-in-app-review';
import Share from 'react-native-share';
import {
  BannerAd,
  BannerAdSize,
  TestIds
} from 'react-native-google-mobile-ads';

import Page1 from './Page1.js';
import Page2 from './Page2.js';
import Page3 from './Page3.js';
import Page4 from './Page4.js';
import Page5 from './Page5.js';
import ReportHeader from './ReportHeader.js';
import BuyFullHoroscopeButton from './BuyFullHoroscopeButton.js';
import ModalView from '../Component/model/modal.jsx';
import kn from './i18n/kn.json';

const AD_UNIT_ID = __DEV__
  ? TestIds.BANNER
  : 'ca-app-pub-8854801573817034/6517476690';

const COLORS = {
  ink: '#3F2D4D',
  muted: '#887B8C',
  purple: '#80558D',
  peach: '#D59666',
  cream: '#FFF8F3',
  white: '#FFFEFC',
  line: '#F0E2E1',
  surface: '#FFF9F5',
};

const Page = ({route, navigation}) => {
  const horoscopedata = route?.params?.horoscopedata;
  const {width, height} = Dimensions.get('window');
  const kattamHeight = Math.floor(height / 8);
  const horizontalScrollRef = useRef(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [palangal, setPalangal] = useState('');
  const [nameLetters, setNameLetters] = useState('');

  const natchathiramTamil =
    horoscopedata?.jathaga_vibaram?.natchathiram_tamil;

  useEffect(() => {
    if (!natchathiramTamil) return;

    axios
      .post(
        'https://shineastrology.in/tamiljathagam-API/public/api/Kannada-baby-names',
        {natchitram: natchathiramTamil},
      )
      .then(response => {
        const names = response?.data?.data;
        if (response?.data?.status && Array.isArray(names) && names[0]) {
          setPalangal(names[0].palangal || '');
          setNameLetters(names[0].tamil_names?.split(':')?.[1] || '');
        }
      })
      .catch(error => {
        console.warn('Unable to load baby names:', error);
      });
  }, [natchathiramTamil]);

  useEffect(() => {
    horizontalScrollRef.current?.scrollTo({
      x: width * scrollIndex,
      animated: true,
    });
  }, [scrollIndex, width]);

  useEffect(() => {
    const backAction = () => {
      if (InAppReview.isAvailable()) {
        InAppReview.RequestInAppReview().catch(error => {
          console.warn('Unable to request an in-app review:', error);
        });
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, []);

  if (!horoscopedata) {
    return (
      <SafeAreaView style={styles.emptyState}>
        <StatusBar barStyle="light-content" backgroundColor="#2A1237" />
        <Text style={styles.emptyTitle}>{kn.reportUnavailable}</Text>
        <Text style={styles.emptyText}>{kn.goBackTryAgain}</Text>
      </SafeAreaView>
    );
  }

  const vibaram = horoscopedata.jathaga_vibaram || {};
  const rasiPositions =
    horoscopedata?.rasi_amsam_pavam?.rasi_position || {};

  const handleShare = async () => {
    try {
      await Share.open({
        message: kn.shareReportMessage,
        url: 'https://play.google.com/store/apps/details?id=com.kannadamjadagamapp',
        title: kn.appName,
      });
    } catch (error) {
      console.warn('Unable to share:', error);
    }
  };

  const handleSamplePdf = () => {
    Linking.openURL(
      'https://shineastrology.in/tamiljathagam-API/public/kannada_jathagam_app_pdf/KannadaJathagamSample.pdf',
    );
  };

  const handleScroll = option => {
    setScrollIndex(Math.max(0, Number(option) - 1));
  };

  const birthFacts = [
    ['ಹೆಸರು', vibaram.name],
    ['ಜನನ ದಿನಾಂಕ', vibaram.birth_date],
    ['ಜನನ ಸಮಯ', vibaram.birth_time],
    ['ಹುಟ್ಟಿದ ಸ್ಥಳ', vibaram.birth_place],
    ['ಜನನ ದಿನ', vibaram.birth_day],
    ['ರಾಶಿ', vibaram.rasi],
    ['ನಕ್ಷತ್ರ', vibaram.natchathiram],
    ['ತಿಥಿ', vibaram.thithi],
    ['ಕರಣ', vibaram.karanam],
    ['ಲಗ್ನ', vibaram.laknam],
    ['ಯೋಗ', vibaram.yogam],
  ];

  const renderChartHouse = house => {
    const value = rasiPositions[`r${house}`];
    const hasMarker = typeof value === 'string' && value.includes('ಲ');
    const cornerStyle =
      house === 12
        ? styles.chartTopLeft
        : house === 3
          ? styles.chartTopRight
          : house === 9
            ? styles.chartBottomLeft
            : house === 6
              ? styles.chartBottomRight
              : null;

    return (
      <View key={house} style={[styles.chartHouse, cornerStyle]}>
        {hasMarker && (
          <>
            <View style={styles.lagnaMarkOne} />
            <View style={styles.lagnaMarkTwo} />
          </>
        )}
        <View style={styles.houseHeader}>
          <Text style={styles.houseNumber}>{house}</Text>
        </View>
        <Text style={styles.houseText} numberOfLines={4}>
          {value || '-'}
        </Text>
      </View>
    );
  };

  const renderFactGrid = facts =>
    facts.map(([label, value], index) => (
      <View
        key={`${label}-${index}`}
        style={styles.factCard}>
        <View style={styles.factIndex}>
          <Text style={styles.factIndexText}>{String(index + 1).padStart(2, '0')}</Text>
        </View>
        <View style={styles.factTextWrap}>
          <Text style={styles.factLabel}>{label}</Text>
          <Text style={styles.factValue}>{value || '-'}</Text>
        </View>
      </View>
    ));

  const renderHeader = () => <ReportHeader onShare={handleShare} />;

  const renderChart = () => (
    <View style={styles.chartCard}>
      <View style={styles.chartTopLine}>
        {/* <Text style={styles.chartKicker}>ದಕ್ಷಿಣ ಭಾರತೀಯ ಶೈಲಿ</Text>
        <Text style={styles.chartName}>ರಾಶಿ ಚಕ್ರ</Text> */}
      </View>
      <View style={[styles.chartGrid, {height: kattamHeight * 4}]}>
        <View style={styles.chartRow}>
          {[12, 1, 2, 3].map(renderChartHouse)}
        </View>
        <View style={styles.chartRow}>
          {renderChartHouse(11)}
          <View style={styles.chartMiddleSpace} />
          {renderChartHouse(4)}
        </View>
        <View style={styles.chartRow}>
          {renderChartHouse(10)}
          <View style={styles.chartMiddleSpace} />
          {renderChartHouse(5)}
        </View>
        <View style={styles.chartRow}>
          {[9, 8, 7, 6].map(renderChartHouse)}
        </View>
        <View
          pointerEvents="none"
          style={[styles.chartCenter, {height: kattamHeight * 2}]}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#2A1237" />

      <ScrollView
        ref={horizontalScrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        onMomentumScrollEnd={({nativeEvent}) => {
          setScrollIndex(
            Math.max(
              0,
              Math.min(6, Math.round(nativeEvent.contentOffset.x / width)),
            ),
          );
        }}>
        <View style={[styles.page, {width}]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.pageContent}>
            {renderHeader()}

            <View style={styles.profileCard}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileInitial}>
                  {(vibaram.name || 'K').trim().charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.profileText}>
                <Text style={styles.profileName}>{vibaram.name || 'ಜಾತಕ ವಿವರ'}</Text>
                <Text style={styles.profileMeta}>
                              
                  {[vibaram.rasi, vibaram.natchathiram].filter(Boolean).join('  •  ')}
                </Text>
              
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>ಜನ್ಮ ವಿವರಗಳು</Text>
              <Text style={styles.sectionCount}>11 ವಿವರಗಳು</Text>
            </View>
            <View style={styles.factGrid}>{renderFactGrid(birthFacts)}</View>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.secondaryAction}
                onPress={handleSamplePdf}
                activeOpacity={0.85}>
                <Text style={styles.secondaryActionText}>{kn.samplePdf}</Text>
              </TouchableOpacity>
              <View style={styles.downloadAction}>
                <BuyFullHoroscopeButton
                  navigation={navigation}
                  horoscopedata={horoscopedata}
                  babyname={nameLetters}
                  palangal={palangal}
                />
              </View>
            </View>

            <View style={styles.adCard}>
              <BannerAd
                unitId={AD_UNIT_ID}
                size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
                requestOptions={{requestNonPersonalizedAdsOnly: false}}
              />
            </View>
          </ScrollView>
        </View>

        <View style={[styles.page, {width}]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.pageContent}>
            {renderHeader()}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>ರಾಶಿ ಚಕ್ರ</Text>
              {/* <Text style={styles.sectionCount}>12 ಮನೆಗಳು</Text> */}
            </View>
            {renderChart()}

            <View style={styles.adCard}>
              <BannerAd
                unitId={AD_UNIT_ID}
                size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
                requestOptions={{requestNonPersonalizedAdsOnly: false}}
              />
            </View>
          </ScrollView>
        </View>

        <Page1 horoscopedata={horoscopedata.rasi_amsam_pavam?.amsam_position} />
        <Page2 nirayana_spoodam={horoscopedata.nirayana_spoodangal} />
        <Page3 udumagathasa={horoscopedata.udumaga_thasa} />
        <Page4
          personalInfo={horoscopedata}
          palangal={palangal}
          babyname={nameLetters}
        />
        <Page5 Dhosangal={horoscopedata.Dhosangal} />
      </ScrollView>

      <View style={styles.pageProgress}>
        <Text style={styles.pageProgressText}>
          {kn.pageLabel} {scrollIndex + 1} / 7
        </Text>
      </View>

      <View style={styles.menuDock}>
        <ModalView handlescroll={handleScroll} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  page: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  pageContent: {
    paddingBottom: 110,
  },
  profileCard: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#F5D6E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.purple,
  },
  profileText: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  profileMeta: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: 13,
  },
  sectionHeader: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  sectionCount: {
    color: COLORS.muted,
    fontSize: 12,
  },
  factGrid: {
    marginHorizontal: 16,
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  factCard: {
    width: '100%',
    minHeight: 74,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
  },
  factIndex: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FCEBF0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  factIndexText: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: '900',
  },
  factTextWrap: {
    flex: 1,
    marginLeft: 9,
  },
  factLabel: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  factValue: {
    marginTop: 4,
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  actionRow: {
    marginHorizontal: 16,
    marginTop: 16,
    flexDirection: 'row',
    gap: 10,
  },
  secondaryAction: {
    height: 48,
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryActionText: {
    color: COLORS.purple,
    fontSize: 14,
    fontWeight: '800',
  },
  downloadAction: {
    height: 48,
    flex: 1,
  },
  adCard: {
    marginHorizontal: 16,
    marginTop: 18,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartCard: {
    marginHorizontal: 20,
  },
  chartTopLine: {
    marginBottom: 8,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chartKicker: {
    color: COLORS.muted,
    fontSize: 11,
  },
  chartName: {
    color: COLORS.purple,
    fontSize: 13,
    fontWeight: '800',
  },
  chartGrid: {
    width: '100%',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(128,85,141,0.55)',
    borderRadius: 3,
    backgroundColor: COLORS.white,
  },
  chartRow: {
    height: '25%',
    flexDirection: 'row',
  },
  chartHouse: {
    width: '25%',
    height: '100%',
    borderWidth: 1,
    borderColor: 'rgba(128,85,141,0.55)',
    padding: 5,
  },
  chartCenter: {
    position: 'absolute',
    left: '25%',
    top: '25%',
    width: '50%',
    borderWidth: 1,
    borderColor: 'rgba(128,85,141,0.55)',
    backgroundColor: COLORS.white,
  },
  chartMiddleSpace: {
    width: '50%',
    height: '100%',
  },
  chartTopLeft: {
    borderTopLeftRadius: 3,
  },
  chartTopRight: {
    borderTopRightRadius: 3,
  },
  chartBottomLeft: {
    borderBottomLeftRadius: 3,
  },
  chartBottomRight: {
    borderBottomRightRadius: 3,
  },
  houseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  houseNumber: {
    color: COLORS.peach,
    fontSize: 11,
    fontWeight: '800',
  },
  houseText: {
    marginTop: 5,
    color: COLORS.ink,
    fontSize: 11,
  },
  lagnaMarkOne: {
    position: 'absolute',
    borderBottomWidth: 2,
    borderColor: '#E8A6B7',
    width: 30,
    top: 10,
    marginLeft: -4,
    transform: [{rotate: '-45deg'}],
  },
  lagnaMarkTwo: {
    position: 'absolute',
    borderBottomWidth: 2,
    borderColor: '#E8A6B7',
    width: 40,
    top: 13,
    marginLeft: -5,
    transform: [{rotate: '-45deg'}],
  },
  menuDock: {
    position: 'absolute',
    right: 14,
    bottom: 18,
  },
  pageProgress: {
    position: 'absolute',
    left: 14,
    bottom: 25,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.purple,
  },
  pageProgressText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cream,
  },
  emptyTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  emptyText: {
    marginTop: 6,
    color: COLORS.muted,
  },
});

export default Page;
