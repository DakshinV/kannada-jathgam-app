import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import kn from './i18n/kn.json';

const BuyFullHoroscopeButton = ({
  navigation,
  horoscopedata,
  babyname,
  palangal,
}) => (
  <TouchableOpacity
    style={styles.button}
    onPress={() => {
      if (horoscopedata) {
        const params = {horoscopedata};
        if (babyname !== undefined) {
          params.babyname = babyname;
        }
        if (palangal !== undefined) {
          params.palangal = palangal;
        }
        navigation.navigate('FullHoroscopePurchase', params);
      } else {
        navigation.navigate('FullHoroscopePurchase');
      }
    }}
    accessibilityRole="button"
    accessibilityLabel={kn.buyFullHoroscope}
    activeOpacity={0.85}>
    <Text style={styles.buttonText}>{kn.buyFullHoroscope}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#80558D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default BuyFullHoroscopeButton;
