import React, {useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Downloadhtmlpdf} from '../Dowloadpdf/sampledownloadpdf';
import kn from '../i18n/kn.json';

function Downloadpdf({horoscopedata, babyname}) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!horoscopedata) {
      Alert.alert(kn.error, kn.unableGenerate);
      return;
    }

    setLoading(true);
    try {
      await Downloadhtmlpdf(horoscopedata, babyname);
    } catch (error) {
      Alert.alert(kn.error, kn.pdfDownloadFailed);
      console.warn('PDF generation failed:', error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={handleDownload}
        activeOpacity={0.85}>
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>{kn.buyFullHoroscope}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#173D32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default Downloadpdf;
