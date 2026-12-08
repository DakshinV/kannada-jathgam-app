 import {Alert, Platform, ToastAndroid} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';

const SAMPLE_PDF_URL_PATTERN =
  /^https:\/\/onepagehoroscope\.com\/onepage-images\/sample_product_pdf\//i;

export const downloadReportPdf = async report => {
  const url = report?.sampleUrl?.trim();
  if (!report?.id || !url || !SAMPLE_PDF_URL_PATTERN.test(url)) {
    throw new Error('ಈ ವರದಿಗೆ ಮಾನ್ಯವಾದ PDF ಫೈಲ್ ಲಭ್ಯವಿಲ್ಲ.');
  }

  const safeId = String(report.id).replace(/[^a-zA-Z0-9_-]/g, '_');
  const fileName = `KannadaJadagam_${safeId}.pdf`;
  const filePath =
    Platform.OS === 'android'
      ? `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`
      : `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`;
  const config =
    Platform.OS === 'android'
      ? {
          addAndroidDownloads: {
            useDownloadManager: true,
            notification: true,
            path: filePath,
            mime: 'application/pdf',
            title: fileName,
            description: `${report.title} PDF ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ.`,
            mediaScannable: true,
          },
        }
      : {fileCache: true, path: filePath};

  const response = await RNFetchBlob.config(config).fetch('GET', url, {
    Accept: 'application/pdf',
  });
  const status = response.info()?.status;
  if (!Number.isInteger(status) || status < 200 || status >= 300) {
    throw new Error(`PDF ಡೌನ್‌ಲೋಡ್ ವಿಫಲವಾಯಿತು (${status ?? 'unknown'}).`);
  }

  if (Platform.OS === 'android') {
    ToastAndroid.show('PDF ಡೌನ್‌ಲೋಡ್ ಪೂರ್ಣಗೊಂಡಿದೆ', ToastAndroid.SHORT);
  } else {
    Alert.alert('ಡೌನ್‌ಲೋಡ್ ಪೂರ್ಣಗೊಂಡಿದೆ', `PDF ಉಳಿಸಲಾಗಿದೆ: ${filePath}`);
  }

  return filePath;
};
