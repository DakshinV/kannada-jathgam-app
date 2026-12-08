import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';

const ReportHeader = ({onBack, onShare}) => (
  <View style={styles.container}>
    <Image
      source={require('../Image/KannadaAstrologyPageHeader.png')}
      style={styles.banner}
      resizeMode="cover"
      accessibilityLabel="ಕನ್ನಡ ಜಾತಕ"
    />
    {onBack ? (
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="ಹಿಂದಕ್ಕೆ"
        onPress={onBack}
        style={[styles.actionButton, styles.backButton]}
        activeOpacity={0.8}>
        <View style={styles.backChevron} />
      </TouchableOpacity>
    ) : null}
    {onShare ? (
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="ಹಂಚಿಕೊಳ್ಳಿ"
        onPress={onShare}
        style={[styles.actionButton, styles.shareButton]}
        activeOpacity={0.8}>
        <Image
          source={require('../Image/app-share-icon.png')}
          style={styles.shareIcon}
          tintColor="#FFFFFF"
        />
      </TouchableOpacity>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  banner: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  actionButton: {
    position: 'absolute',
    top: 8,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(32, 8, 42, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    left: 8,
  },
  backChevron: {
    width: 12,
    height: 12,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#FFFFFF',
    transform: [{rotate: '45deg'}],
    marginLeft: 5,
  },
  shareButton: {
    right: 8,
  },
  shareIcon: {
    width: 21,
    height: 21,
  },
});

export default ReportHeader;
