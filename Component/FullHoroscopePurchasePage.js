import React, {useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RazorpayCheckout from 'react-native-razorpay';
import {Downloadhtmlpdf} from './Dowloadpdf/sampledownloadpdf';
import ReportHeader from './ReportHeader.js';

const COLORS = {
  ink: '#3F2D4D',
  muted: '#887B8C',
  purple: '#80558D',
  peach: '#D59666',
  cream: '#FFF8F3',
  white: '#FFFEFC',
  line: '#F0E2E1',
  palePink: '#FCEBF0',
  paper: '#FFF4EB',
  rose: '#D56B8C',
  buyPeach: '#D59666',
  buyPeachDark: '#B87756',
};

const buildHoroscopeFileName = (horoscopedata, date = new Date()) => {
  const rawSign = horoscopedata?.jathaga_vibaram?.rasi;
  const sign = String(rawSign || 'UnknownSign')
    .trim()
    .replace(/[<>:"/\\|?*]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '') || 'UnknownSign';
  const dateStamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
  return `Horoscope_${sign}_${dateStamp}.pdf`;
};

const REPORTS = [
  {
    id: 'one-page-horoscope',
    title: 'ಒಂದು ಪುಟದ ಜಾತಕ ಪುಸ್ತಕ',
    price: '₹59',
    priceValue: 59,
    badge: 'ಸರಣಿಯ ಮೊದಲ ಪುಸ್ತಕ',
    description:
      'ಜನ್ಮ ವಿವರಗಳ ಆಧಾರದ ಮೇಲೆ ಗ್ರಹಗಳ ಸ್ಥಾನ ಮತ್ತು ದಶಾ–ಭುಕ್ತಿ ವಿವರಗಳನ್ನು ಸುಲಭವಾಗಿ ಓದಬಹುದಾದ ಪಿಡಿಎಫ್ ರೂಪದಲ್ಲಿ ಒದಗಿಸುವ ವೈಯಕ್ತಿಕ ಜಾತಕ ಅವಲೋಕನ. ನಮ್ಮ ಜ್ಯೋತಿಷ್ಯ ವರದಿ ಸರಣಿಯ ಮೊದಲ ಪುಸ್ತಕ.',
    features: [
      'ಜನ್ಮ ಜಾತಕದ ಅವಲೋಕನ',
      'ಗ್ರಹಗಳ ಸ್ಥಾನ',
      'ದಶಾ–ಭುಕ್ತಿ ವಿವರಗಳು',
      'ಪಿಡಿಎಫ್ ವರದಿ',
    ],
    accent: '#80558D',
    points: [
      'ನಿಮ್ಮ ಜನ್ಮ ವಿವರಗಳನ್ನು ಆಧರಿಸಿದ ವೈಯಕ್ತಿಕ ಜಾತಕ ಅವಲೋಕನ',
      'ಗ್ರಹಗಳ ಸ್ಥಾನಗಳು ಮತ್ತು ಜಾತಕದ ಪ್ರಮುಖ ಸ್ಥಿತಿಗಳು',
      'ಪ್ರಮುಖ ಅವಧಿಗಳನ್ನು ತಿಳಿಯಲು ದಶಾ–ಭುಕ್ತಿ ವಿವರಗಳು',
      'ಸುಲಭವಾಗಿ ಓದಲು ಪಿಡಿಎಫ್ ವರದಿ ರೂಪದಲ್ಲಿ ಲಭ್ಯ',
      'ಜ್ಯೋತಿಷ್ಯ ವರದಿ ಸರಣಿಯ ಮೊದಲ ಉತ್ಪನ್ನ',
    ],
    sampleUrl: "https://onepagehoroscope.com/onepage-images/sample_product_pdf/predictions/one_page_horoscope/one_page_horoscope_tamil.pdf",
  },
  {
    id: 'marriage-prediction',
    title: 'ವಿವಾಹ ಜಾತಕ',
    price: '₹353',
    priceValue: 353,
    apiAmount: 352.82,
    description:
      'ವಿವಾಹದ ಸಮಯ, ಹೊಂದಾಣಿಕೆ, ದೋಷಗಳ ವಿವರಗಳು ಮತ್ತು ಅನುಕೂಲಕರ ದಶಾ–ಭುಕ್ತಿ ಅವಧಿಗಳ ಕುರಿತು ತಿಳಿದುಕೊಳ್ಳಿ.',
    features: [
      'ವಿವಾಹದ ಸಮಯ',
      'ಜಾತಕ ಹೊಂದಾಣಿಕೆ',
      'ದಶಾ–ಭುಕ್ತಿ ವಿಶ್ಲೇಷಣೆ',
      'ದೋಷ ಪರಿಹಾರದ ಮಾರ್ಗದರ್ಶನ',
    ],
    accent: '#D56B8C',
    points: [
      'ವಿವಾಹದ ವಯಸ್ಸು ಮತ್ತು ಸಂಭವನೀಯ ಸಮಯ',
      'ಏಳನೇ ಭಾವದ ವಿಶ್ಲೇಷಣೆ, ಕಲತ್ರ ದೋಷ, ಕುಜ ದೋಷ ಮತ್ತು ರಾಹು–ಕೇತು ದೋಷಗಳ ಪರಿಶೀಲನೆ',
      'ವಿಳಂಬಕ್ಕೆ ಸಂಭವನೀಯ ಕಾರಣಗಳು, ಪರಿಹಾರಗಳು ಮತ್ತು ಅನುಕೂಲಕರ ದಶಾ–ಭುಕ್ತಿ ಅವಧಿಗಳು',
      'ಜೀವನ ಸಂಗಾತಿಯ ಗುಣಲಕ್ಷಣಗಳು; ಹೊಂದಾಣಿಕೆ ವಿಶ್ಲೇಷಣೆಗೆ ಸಂಗಾತಿಯ ವಿವರಗಳನ್ನು ಐಚ್ಛಿಕವಾಗಿ ನೀಡಬಹುದು',
    ],
    sampleUrl: "https://onepagehoroscope.com/onepage-images/sample_product_pdf/predictions/marriage_predictions/marriage_prediction_tamil.pdf",
  },
  {
    id: 'ruthu-jathagam',
    title: 'ಋತು ಜಾತಕ',
    price: '₹354',
    priceValue: 354,
    apiAmount: 354,
    description:
      'ಮೊದಲ ಋತು ಸಮಯದ ಆಧಾರದ ಮೇಲೆ ರೂಪಿಸಿದ ವೈಯಕ್ತಿಕ ಜಾತಕ ವಿಶ್ಲೇಷಣೆ; ಜೀವನ ಮತ್ತು ದಾಂಪತ್ಯದ ಕುರಿತು ಮಾರ್ಗದರ್ಶನ.',
    features: [
      'ಋತು ಸಮಯದ ವಿಶ್ಲೇಷಣೆ',
      'ಸಾಂಪ್ರದಾಯಿಕ ಭವಿಷ್ಯ',
      'ಜೀವನ ಮತ್ತು ದಾಂಪತ್ಯ',
      'ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ',
    ],
    accent: '#D59666',
    points: [
      'ಮೊದಲ ಋತುವಿನ ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ಜಾತಕ',
      'ವಾರ, ತಿಥಿ, ನಕ್ಷತ್ರ, ಯೋಗ, ಕರಣ ಮತ್ತು ಲಗ್ನ',
      'ಜೀವನ ಮತ್ತು ದಾಂಪತ್ಯದ ಕುರಿತು ಮಾರ್ಗದರ್ಶನ',
      'ದೋಷವಿದ್ದಲ್ಲಿ ಪರಿಹಾರಗಳು',
    ],
    sampleUrl: "https://onepagehoroscope.com/onepage-images/sample_product_pdf/ruthu_jathagam/ruthu_jathagam.pdf"
  
   
  },
  {
    id: 'love-prediction',
    title: 'ಪ್ರೇಮ ಜಾತಕ',
    price: '₹294',
    priceValue: 294,
    apiAmount: 293.82,
    description:
      'ಪ್ರೇಮ ಜೀವನದ ವಿಷಯಗಳು, ಹೊಂದಾಣಿಕೆ, ಅನುಕೂಲಕರ ಅವಧಿಗಳು ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ತಿಳಿಯಿರಿ.',
    features: [
      'ಪ್ರೇಮ ಹೊಂದಾಣಿಕೆ',
      'ವಿವಾಹದ ಸಾಧ್ಯತೆಗಳು',
      'ಅನುಕೂಲಕರ ಅವಧಿಗಳು',
      'ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ',
    ],
    accent: '#D56B8C',
    points: [
      '5ನೇ, 7ನೇ ಮತ್ತು 11ನೇ ಭಾವಗಳು ಹಾಗೂ ಶುಕ್ರನ ವಿಶ್ಲೇಷಣೆ',
      'ಪ್ರೇಮ ವಿವಾಹದ ಸಾಧ್ಯತೆಗಳು ಮತ್ತು ಅನುಕೂಲಕರ ಅವಧಿಗಳು',
      'ಜಾತಕ ಹೊಂದಾಣಿಕೆಗಾಗಿ ಸಂಗಾತಿಯ ವಿವರಗಳನ್ನು ಐಚ್ಛಿಕವಾಗಿ ನೀಡಬಹುದು',
      'ಗಮನಿಸಬೇಕಾದ ಅಂಶಗಳು ಮತ್ತು ಸೂಚಿಸಲಾದ ಪರಿಹಾರಗಳು',
    ],
    sampleUrl: "https://onepagehoroscope.com/onepage-images/sample_product_pdf/predictions/love_horoscope/love_horoscope_tamil.pdf"
  },
  {
    id: 'year-prediction-25',
    title: '೨೫ ವರ್ಷಗಳ ಜೀವನ ಭವಿಷ್ಯ',
    price: '₹412',
    priceValue: 412,
    apiAmount: 411.82,
    description:
      'ಶಿಕ್ಷಣ, ವೃತ್ತಿ, ಹಣಕಾಸು, ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬದ ಕುರಿತು ವರ್ಷದಿಂದ ವರ್ಷಕ್ಕೆ ಭವಿಷ್ಯ ನೋಟ.',
    features: [
      '೨೫ ವರ್ಷಗಳ ಅವಲೋಕನ',
      'ದಶಾ ಭವಿಷ್ಯ',
      'ವರ್ಷವಾರು ವಿವರಗಳು',
      'ವಿವರವಾದ ಪಿಡಿಎಫ್ ವರದಿ',
    ],
    accent: '#674274',
    points: [
      'ಮುಂದಿನ ೨೫ ವರ್ಷಗಳ ವರ್ಷವಾರು ಭವಿಷ್ಯ',
      'ವಿಂಶೋತ್ತರಿ ದಶಾ–ಭುಕ್ತಿ ಮತ್ತು ಗುರು, ಶನಿ, ರಾಹು ಹಾಗೂ ಕೇತು ಸಂಚಾರಗಳು',
      'ಶನಿಯ ಪ್ರಮುಖ ಅವಧಿಗಳ ಕುರಿತು ಮಾರ್ಗದರ್ಶನ',
      'ಶಿಕ್ಷಣ, ವೃತ್ತಿ, ಹಣಕಾಸು, ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ',
      'ಬಳಕೆದಾರರ ಜನ್ಮ ವಿವರಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ; ಆರಂಭದ ವರ್ಷವು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಪ್ರಸ್ತುತ ವರ್ಷವಾಗಿರುತ್ತದೆ',
    ],
    sampleUrl: "https://onepagehoroscope.com/onepage-images/sample_product_pdf/predictions/twentify_years_predictions/twenty_five_years_prediction_tamil.pdf",
  },
];

const PURCHASE_STEPS = [
  'ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕ ವರದಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  'ಆ ವರದಿಗೆ ಅಗತ್ಯವಾದ ಜನ್ಮ ವಿವರಗಳನ್ನು ನೀಡಿ.',
  'ಪಾವತಿ ವ್ಯವಸ್ಥೆ ಸಕ್ರಿಯಗೊಂಡ ನಂತರ ಖರೀದಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
  'ಸಿದ್ಧವಾದ ಪಿಡಿಎಫ್ ವರದಿಯನ್ನು ನನ್ನ ವರದಿಗಳು ವಿಭಾಗದಲ್ಲಿ ಪಡೆಯಿರಿ.',
];

const API_BASE_URL = 'https://api.onepagehoroscope.com/api';
const RAZORPAY_ORDER_URL = `${API_BASE_URL}/RazerPay`;
const RAZORPAY_STATUS_URL = `${API_BASE_URL}/RazerPay_status`;

const postJson = async (url, payload) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  let responseData;
  try {
    responseData = await response.json();
  } catch (error) {
    throw new Error(`Invalid server response (${response.status})`);
  }
  if (!response.ok) {
    throw new Error(
      responseData?.message || `Request failed (${response.status})`,
    );
  }
  return responseData;
};

const getTaxBreakdown = total => {
  const taxableAmount = Math.round((total / 1.18) * 100) / 100;
  const taxAmount = Math.round((total - taxableAmount) * 100) / 100;
  const cgst = Math.round((taxAmount / 2) * 100) / 100;
  return {
    taxableAmount,
    cgst,
    sgst: Math.round((taxAmount - cgst) * 100) / 100,
  };
};

const FullHoroscopePurchasePage = ({navigation, route}) => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [purchaseModalVisible, setPurchaseModalVisible] = useState(false);
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [customerData, setCustomerData] = useState(null);
  const [generatingPdfReportId, setGeneratingPdfReportId] = useState(null);
  const paymentInProgress = useRef(false);
  const pdfGenerationInProgress = useRef(false);
  const pendingTransaction = useRef(null);

  useEffect(() => {
    const loadCustomerData = async () => {
      try {
        const [storedForm, storedUser, customerId, userId] = await Promise.all([
          AsyncStorage.getItem('JADHAGA_FORM_DATA'),
          AsyncStorage.getItem('UserInfo'),
          AsyncStorage.getItem('customer_id'),
          AsyncStorage.getItem('user_id'),
        ]);
        const formData = storedForm ? JSON.parse(storedForm) : {};
        const userInfo = storedUser ? JSON.parse(storedUser) : {};
        const routeData = route?.params?.customerData || route?.params?.jadhagamvivaram || {};
        const details = {...formData, ...routeData};
        const day = details.day || details.Day;
        const month = details.month || details.Month;
        const year = details.year || details.Year;
        const birthTime =
          details.birthTime ||
          details.BirthTime ||
          details.time ||
          (details.hour && details.minute
            ? `${details.hour}:${details.minute} ${details.period || ''}`.trim()
            : '');

        setCustomerData({
          name: details.Name || details.name || userInfo?.user?.name || '',
          email: details.emailId || details.email || userInfo?.user?.email || '',
          gender: details.Gender || details.gender || '',
          birthDate:
            details.birthDate ||
            details.DateofBirth ||
            details.date ||
            (day && month && year ? `${day}-${month}-${year}` : ''),
          birthTime,
          birthPlace:
            details.Place || details.birthPlace || details.birth_place || '',
          latitude: details.latitude || details.Latitude || '',
          longitude: details.longitude || details.Longitude || '',
          customerId: customerId || '',
          userId: userId || '',
        });
      } catch (error) {
        console.warn('Saved horoscope details could not be loaded:', error?.message);
        Alert.alert('ದೋಷ', 'ಉಳಿಸಿದ ಜನ್ಮ ವಿವರಗಳನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
      }
    };

    loadCustomerData();
  }, [route?.params]);

  const handleBuy = async report => {
    if (report.id === 'one-page-horoscope') {
      if (pdfGenerationInProgress.current) {
        return;
      }

      const horoscopedata = route?.params?.horoscopedata;
      if (!horoscopedata) {
        Alert.alert(
          'ಜಾತಕದ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ',
          'PDF ರಚಿಸಲು ಮೊದಲು ಜಾತಕವನ್ನು ಲೆಕ್ಕ ಹಾಕಿ.',
        );
        return;
      }

      pdfGenerationInProgress.current = true;
      setGeneratingPdfReportId(report.id);
      try {
        await Downloadhtmlpdf(
          horoscopedata,
          route?.params?.babyname || '',
          {
            fileName: buildHoroscopeFileName(horoscopedata),
            uploadToServer: false,
            palangal: route?.params?.palangal || '',
          },
        );
      } catch (error) {
        console.warn('One-page horoscope PDF failed:', error?.message);
        Alert.alert(
          'PDF ರಚನೆ ವಿಫಲವಾಯಿತು',
          'ಜಾತಕದ PDF ರಚಿಸಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        );
      } finally {
        pdfGenerationInProgress.current = false;
        setGeneratingPdfReportId(null);
      }
      return;
    }

    setSelectedReport(report);
    setErrors({});
    setPurchaseModalVisible(true);
  };

  const validatePurchase = () => {
    const nextErrors = {};
    if (!fatherName.trim()) {
      nextErrors.fatherName = 'ತಂದೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.';
    }
    if (!motherName.trim()) {
      nextErrors.motherName = 'ತಾಯಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.';
    }
    if (!mobileNumber) {
      nextErrors.mobileNumber = 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.';
    } else if (!/^\d{10}$/.test(mobileNumber)) {
      nextErrors.mobileNumber = '10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const ensureCustomerDetails = () => {
    const required = [
      'name',
      'email',
      'gender',
      'birthDate',
      'birthTime',
      'birthPlace',
      'latitude',
      'longitude',
    ];
    const missing = required.filter(key => !customerData?.[key]);
    if (missing.length) {
      throw new Error(
        'ಖರೀದಿಗೆ ಅಗತ್ಯವಾದ ಜನ್ಮ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ. ಮೊದಲು ನಿಮ್ಮ ಜನ್ಮ ವಿವರಗಳನ್ನು ಉಳಿಸಿ.',
      );
    }
  };

  const savePredictionCustomer = async (url, payload, callbackUrl) => {
    const pending = pendingTransaction.current;
    if (pending?.reportId === selectedReport.id) {
      await handlePayment(
        pending.customerId,
        pending.userId,
        pending.callbackUrl,
      );
      return;
    }
    if (pending) {
      throw new Error(
        'ಹಿಂದಿನ ವರದಿಯ ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ ಅಥವಾ ಅದೇ ವರದಿಯನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ.',
      );
    }

    const response = await postJson(url, payload);
    if (
      response?.status !== true ||
      response?.data?.customerDataId == null ||
      response?.data?.userId == null
    ) {
      throw new Error(response?.message || 'ಗ್ರಾಹಕರ ವಿವರಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
    }
    const customerId = response.data.customerDataId;
    const userId = response.data.userId;
    pendingTransaction.current = {
      reportId: selectedReport.id,
      customerId,
      userId,
      callbackUrl,
      paymentId: null,
      verifiedPayment: null,
    };
    await AsyncStorage.multiSet([
      ['customerid', String(customerId)],
      ['userid', String(userId)],
    ]);
    await handlePayment(customerId, userId, callbackUrl);
  };

  const handlePayment = async (customerId, userId, callbackUrl) => {
    let transaction = pendingTransaction.current;
    if (!transaction || transaction.reportId !== selectedReport.id) {
      transaction = {
        reportId: selectedReport.id,
        customerId,
        userId,
        callbackUrl,
        paymentId: null,
        verifiedPayment: null,
      };
      pendingTransaction.current = transaction;
    }
    if (!transaction.paymentId) {
      const order = await postJson(RAZORPAY_ORDER_URL, {
        amount: Math.round(selectedReport.priceValue * 100),
      });
      if (!order?.id || !order?.amount) {
        throw new Error('ಪಾವತಿ ಆರ್ಡರ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
      }

      const payment = await RazorpayCheckout.open({
        description: 'ಕನ್ನಡ ಜಾತಕ ವರದಿ',
        image: 'https://ctsvsolutions.com/onepage-images/shine_astro_talk.png',
        currency: 'INR',
        key: 'rzp_live_Q8cg9V1R9YPHWc',
        amount: order.amount,
        name: 'ಕನ್ನಡ ಜಾತಕ',
        order_id: order.id,
        prefill: {
          email: customerData.email,
          contact: mobileNumber,
          name: customerData.name,
        },
        theme: {color: '#80558D'},
      });

      if (!payment?.razorpay_payment_id) {
        throw new Error('ಪಾವತಿ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ.');
      }
      transaction = {...transaction, paymentId: payment.razorpay_payment_id};
      pendingTransaction.current = transaction;
    }
    if (!transaction.verifiedPayment) {
      const verified = await postJson(RAZORPAY_STATUS_URL, {
        paymentId: transaction.paymentId,
      });
      if (verified?.status !== true || !verified?.data?.payment_id) {
        throw new Error(verified?.message || 'ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
      }
      transaction = {...transaction, verifiedPayment: verified.data};
      pendingTransaction.current = transaction;
    }
    const callbackResult = await postJson(callbackUrl, {
      paymentId: transaction.verifiedPayment.payment_id,
      method: transaction.verifiedPayment.method,
      userId,
      customerDataId: customerId,
      amount: transaction.verifiedPayment.amount / 100,
      statementId: '',
    });
    if (!callbackResult || callbackResult.status === false) {
      throw new Error(callbackResult?.message || 'ಪಾವತಿ ಸ್ಥಿತಿಯನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
    }
    pendingTransaction.current = null;
  };

  const predictionPayload = packageName => ({
    buyerName: customerData.name,
    buyerEmail: customerData.email,
    buyerMobileNo: mobileNumber,
    name: customerData.name,
    DateofBirth: customerData.birthDate,
    birthTime: customerData.birthTime,
    gender: customerData.gender,
    birthPlace: customerData.birthPlace,
    father_name: fatherName.trim(),
    mother_name: motherName.trim(),
    Amount: selectedReport.apiAmount,
    Package: packageName,
    latitude: customerData.latitude,
    longitude: customerData.longitude,
    countryCode: 91,
    countryName: 'IN',
    language: 'ka',
    medium: 'kannadaJathagam_app',
  });

  const MarriagePrediction = async () => {
    await savePredictionCustomer(
      `${API_BASE_URL}/marriage-prediction-Statement-Insert`,
      predictionPayload('marriage_prediction'),
      `${API_BASE_URL}/update-razerpay-payment-mg-prediction-status`,
    );
  };

  const LovePrediction = async () => {
    await savePredictionCustomer(
      `${API_BASE_URL}/Love-Horoscope-Statement-Insert`,
      predictionPayload('love_horoscope'),
      `${API_BASE_URL}/update-razerpay-payment-mg-prediction-status`,
    );
  };

  const handleContinue = async () => {
    if (paymentInProgress.current || !selectedReport || !validatePurchase()) {
      return;
    }
    paymentInProgress.current = true;
    setLoading(true);
    try {
      if (selectedReport.id === 'ruthu-jathagam') {
        throw new Error(
          'ಋತು ಜಾತಕ ವರದಿ ಸಿದ್ಧಪಡಿಸುವ ಕಾರ್ಯವಿಧಾನ ಲಭ್ಯವಿಲ್ಲ; ಪಾವತಿ ಪ್ರಾರಂಭಿಸಲಾಗಿಲ್ಲ.',
        );
      }
      if (selectedReport.id === 'year-prediction-25') {
        throw new Error(
          'Year-Prediction-25 PDF generator ಲಭ್ಯವಿಲ್ಲ; ಪಾವತಿ ಪ್ರಾರಂಭಿಸಲಾಗಿಲ್ಲ.',
        );
      }
      if (
        pendingTransaction.current &&
        pendingTransaction.current.reportId !== selectedReport.id
      ) {
        throw new Error(
          'ಹಿಂದಿನ ವರದಿಯ ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ ಅಥವಾ ಅದೇ ವರದಿಯನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ.',
        );
      }
      ensureCustomerDetails();
      switch (selectedReport.id) {
        case 'marriage-prediction':
          await MarriagePrediction();
          break;
        case 'love-prediction':
          await LovePrediction();
          break;
        default:
          throw new Error('ಈ ವರದಿಗೆ ಖರೀದಿ ಕಾರ್ಯವಿಧಾನ ಲಭ್ಯವಿಲ್ಲ.');
      }
      setPurchaseModalVisible(false);
      Alert.alert('ಪಾವತಿ ಯಶಸ್ವಿ', 'ನಿಮ್ಮ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿದೆ.');
    } catch (error) {
      const cancelled =
        error?.code === 2 ||
        error?.code === '2' ||
        /cancel/i.test(error?.description || error?.message || '');
      Alert.alert(
        cancelled ? 'ಪಾವತಿ ರದ್ದುಮಾಡಲಾಗಿದೆ' : 'ಖರೀದಿ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ',
        cancelled
          ? 'ಪಾವತಿ ರದ್ದಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು.'
          : error?.message || 'ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      );
    } finally {
      paymentInProgress.current = false;
      setLoading(false);
    }
  };

  const taxBreakdown = selectedReport
    ? getTaxBreakdown(selectedReport.priceValue)
    : null;

  const handlePreview = (url) => {
    if (!url) {
      Alert.alert(
        'ಮುನ್ನೋಟ ಲಭ್ಯವಿಲ್ಲ',
        'ಈ ವರದಿಗೆ ಮುನ್ನೋಟ URL ಲಭ್ಯವಿಲ್ಲ.',
      );
      return;
    }
    Linking.openURL(url).catch((error) => {
      console.warn('Unable to open preview URL:', error);
      Alert.alert(
        'ಮುನ್ನೋಟ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
        'PDF ಮುನ್ನೋಟವನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      );
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#2A1237" />
      <ReportHeader onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Text style={styles.introTitle}>ವಿಶೇಷ ಜ್ಯೋತಿಷ್ಯ ವರದಿಗಳು</Text>
          <View style={styles.introRule} />
          <Text style={styles.introText}>
            ನಿಮಗೆ ಅನುಗುಣವಾಗಿ ತಯಾರಿಸಿದ ಜ್ಯೋತಿಷ್ಯ ವರದಿಗಳನ್ನು ಸುಲಭವಾಗಿ ಓದಬಹುದಾದ ಪಿಡಿಎಫ್ ರೂಪದಲ್ಲಿ ಪಡೆಯಿರಿ.
          </Text>
        </View>

        {REPORTS.map(report => (
          <View key={report.id} style={styles.reportCard}>
            <ReportArtwork report={report} />
            <View style={styles.reportBody}>
              <Text style={styles.reportTitle}>{report.title}</Text>
              <Text style={styles.priceLabel}> {report.price}</Text>
              <Text style={styles.reportDescription}>{report.description}</Text>

              <View style={styles.featureList}>
                {report.features.map(feature => (
                  <View key={feature} style={styles.featureChip}>
                    <View style={styles.checkBadge}>
                      <Text style={styles.checkMark}>✓</Text>
                    </View>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={`ಈಗ ಖರೀದಿಸಿ: ${report.title}`}
                  accessibilityState={{
                    disabled: generatingPdfReportId !== null,
                  }}
                  disabled={generatingPdfReportId !== null}
                  style={styles.buyButton}
                  onPress={() => handleBuy(report)}
                  activeOpacity={0.85}>
                  {generatingPdfReportId === report.id ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <Text style={styles.buyButtonText}>ಈಗ ಖರೀದಿಸಿ  🛒</Text>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={`ಮುನ್ನೋಟ: ${report.title}`}
                  style={styles.previewButton}
                  onPress={() => handlePreview(report.sampleUrl)}
                  activeOpacity={0.85}>
                  <Text style={styles.previewButtonText}>ಮುನ್ನೋಟ  ◉</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.reviewCard}>
          <Text style={styles.sectionTitle}>ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು</Text>
          <Text style={styles.reviewText}>
            ಪ್ರಸ್ತುತ ಈ ವರದಿಗಳ ಕುರಿತು ಪರಿಶೀಲಿತ ಗ್ರಾಹಕ ವಿಮರ್ಶೆಗಳು ಲಭ್ಯವಿಲ್ಲ.
          </Text>
        </View>

        <View style={styles.stepsCard}>
          <Text style={styles.sectionTitle}>ಖರೀದಿ ವಿಧಾನ</Text>
          {PURCHASE_STEPS.map((step, index) => (
            <View key={step} style={styles.stepRow}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>
                  {['೧', '೨', '೩', '೪'][index]}
                </Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.availabilityNote}>
          ಪಾವತಿಗೆ ಮುನ್ನ ವರದಿ ಮತ್ತು ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ. ತೆರಿಗೆ ಸೇರಿ ಒಟ್ಟು ಮೊತ್ತವನ್ನು ತೋರಿಸಲಾಗಿದೆ.
        </Text>
      </ScrollView>

      <Modal
        visible={purchaseModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setPurchaseModalVisible(false)}>
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.purchaseSheet}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderText}>
                <Text style={styles.modalEyebrow}>ಸುರಕ್ಷಿತ ಖರೀದಿ</Text>
                <Text style={styles.modalTitle}>
                  {selectedReport?.title || ''}
                </Text>
              </View>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="ಖರೀದಿ ಮುಚ್ಚಿ"
                onPress={() => setPurchaseModalVisible(false)}
                style={styles.closeButton}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalContent}>
              <Text style={styles.modalSectionTitle}>ಕುಟುಂಬದ ವಿವರಗಳು</Text>
              <Text style={styles.inputLabel}>ತಂದೆಯ ಹೆಸರು</Text>
              <TextInput
                accessibilityLabel="ತಂದೆಯ ಹೆಸರು"
                value={fatherName}
                onChangeText={value => {
                  setFatherName(value);
                  setErrors(current => ({...current, fatherName: ''}));
                }}
                placeholder="ತಂದೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ"
                placeholderTextColor={COLORS.muted}
                style={[styles.modalInput, errors.fatherName && styles.inputError]}
                returnKeyType="next"
              />
              {errors.fatherName ? (
                <Text style={styles.errorText}>{errors.fatherName}</Text>
              ) : null}

              <Text style={styles.inputLabel}>ತಾಯಿಯ ಹೆಸರು</Text>
              <TextInput
                accessibilityLabel="ತಾಯಿಯ ಹೆಸರು"
                value={motherName}
                onChangeText={value => {
                  setMotherName(value);
                  setErrors(current => ({...current, motherName: ''}));
                }}
                placeholder="ತಾಯಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ"
                placeholderTextColor={COLORS.muted}
                style={[styles.modalInput, errors.motherName && styles.inputError]}
                returnKeyType="next"
              />
              {errors.motherName ? (
                <Text style={styles.errorText}>{errors.motherName}</Text>
              ) : null}

              <Text style={styles.inputLabel}>ಮೊಬೈಲ್ ಸಂಖ್ಯೆ</Text>
              <TextInput
                accessibilityLabel="ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"
                value={mobileNumber}
                onChangeText={value => {
                  setMobileNumber(value.replace(/\D/g, '').slice(0, 10));
                  setErrors(current => ({...current, mobileNumber: ''}));
                }}
                placeholder="10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"
                placeholderTextColor={COLORS.muted}
                keyboardType="number-pad"
                maxLength={10}
                style={[
                  styles.modalInput,
                  errors.mobileNumber && styles.inputError,
                ]}
              />
              {errors.mobileNumber ? (
                <Text style={styles.errorText}>{errors.mobileNumber}</Text>
              ) : null}

              <View style={styles.paymentCard}>
                <Text style={styles.modalSectionTitle}>ಪಾವತಿ ವಿವರಗಳು</Text>
                {selectedReport ? (
                  <>
                    <PaymentLine
                      label="ಉತ್ಪನ್ನದ ಬೆಲೆ (ತೆರಿಗೆ ಮೊದಲು)"
                      amount={taxBreakdown.taxableAmount}
                    />
                    <PaymentLine
                      label="CGST (9%)"
                      amount={taxBreakdown.cgst}
                    />
                    <PaymentLine
                      label="SGST (9%)"
                      amount={taxBreakdown.sgst}
                    />
                    <View style={styles.paymentDivider} />
                    <PaymentLine
                      label="ಒಟ್ಟು ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ"
                      amount={selectedReport.priceValue}
                      emphasized
                    />
                  </>
                ) : null}
              </View>
              {selectedReport?.id === 'ruthu-jathagam' ||
              selectedReport?.id === 'year-prediction-25' ? (
                <Text style={styles.unavailableNote}>
                  {selectedReport.id === 'ruthu-jathagam'
                    ? 'ವರದಿ ಸಿದ್ಧಪಡಿಸುವ ಹಳೆಯ WebView ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ಪಾವತಿ ಪ್ರಾರಂಭಿಸಲಾಗುವುದಿಲ್ಲ.'
                    : 'Year-Prediction-25 ಮತ್ತು ಪಾವತಿಯ ನಂತರದ ವಿಸ್ತೃತ ಜಾತಕ PDF generator ಲಭ್ಯವಿಲ್ಲ; ಪಾವತಿ ಪ್ರಾರಂಭಿಸಲಾಗುವುದಿಲ್ಲ.'}
                </Text>
              ) : null}
            </ScrollView>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="ಮುಂದುವರಿಸಿ ಮತ್ತು ಪಾವತಿಸಿ"
              onPress={handleContinue}
              disabled={loading}
              activeOpacity={0.85}
              style={[styles.continueButton, loading && styles.disabledButton]}>
              {loading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.continueButtonText}>
                  ಮುಂದುವರಿಸಿ / ಪಾವತಿಸಿ
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const PaymentLine = ({label, amount, emphasized}) => (
  <View style={styles.paymentLine}>
    <Text style={[styles.paymentLabel, emphasized && styles.totalLabel]}>
      {label}
    </Text>
    <Text style={[styles.paymentAmount, emphasized && styles.totalAmount]}>
      ₹{amount.toFixed(2)}
    </Text>
  </View>
);

const ReportArtwork = ({report}) => (
  <View style={styles.artworkStage}>
    <View style={[styles.paperSheet, styles.paperSheetBack]} />
    <View style={[styles.paperSheet, styles.paperSheetMiddle]} />
    <View style={[styles.reportCover, {backgroundColor: report.accent}]}>
      <Text style={styles.coverBrand}>ಜಾತಕ ವರದಿಗಳು</Text>
      <View style={styles.coverRule} />
      <Text style={styles.coverTitle} numberOfLines={3}>
        {report.title}
      </Text>
      <View style={styles.coverLines}>
        <View style={styles.coverLine} />
        <View style={[styles.coverLine, styles.coverLineShort]} />
        <View style={styles.coverLine} />
      </View>
      <Text style={styles.coverFooter}>ವೈಯಕ್ತಿಕ ಜ್ಯೋತಿಷ್ಯ ಪಿಡಿಎಫ್</Text>
    </View>
    <View style={styles.reportBadge}>
      <Text style={styles.reportBadgeText}>
        {report.badge || 'ಪಿಡಿಎಫ್ ವರದಿ'}
      </Text>
    </View>
    <View style={styles.pdfBadge}>
      <Text style={styles.pdfBadgeText}>ಪಿಡಿಎಫ್</Text>
    </View>
  </View>
);




const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 36,
  },
  intro: {
    marginBottom: 20,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  introTitle: {
    color: COLORS.purple,
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center',
  },
  introRule: {
    width: 76,
    height: 3,
    marginTop: 9,
    borderRadius: 2,
    backgroundColor: COLORS.peach,
  },
  introText: {
    marginTop: 12,
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
  reportCard: {
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1DCE3',
    borderRadius: 24,
    backgroundColor: COLORS.white,
    elevation: 3,
    shadowColor: '#674274',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  artworkStage: {
    height: 228,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.paper,
  },
  paperSheet: {
    position: 'absolute',
    width: 168,
    height: 152,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#F1DCE3',
    backgroundColor: '#FFFEFC',
  },
  paperSheetBack: {
    transform: [{rotate: '-15deg'}, {translateX: -11}, {translateY: 9}],
  },
  paperSheetMiddle: {
    transform: [{rotate: '12deg'}, {translateX: 9}, {translateY: 7}],
  },
  reportCover: {
    width: 152,
    height: 176,
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{rotate: '-4deg'}],
    elevation: 5,
    shadowColor: '#3F2D4D',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  coverBrand: {
    color: '#FFE7C8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  coverRule: {
    width: 30,
    height: 2,
    marginTop: 9,
    marginBottom: 9,
    backgroundColor: COLORS.peach,
  },
  coverTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 20,
    textAlign: 'center',
  },
  coverLines: {
    width: '82%',
    marginTop: 12,
  },
  coverLine: {
    height: 2,
    marginTop: 5,
    backgroundColor: 'rgba(255,255,255,0.42)',
  },
  coverLineShort: {
    width: '70%',
    alignSelf: 'center',
  },
  coverFooter: {
    position: 'absolute',
    right: 6,
    bottom: 8,
    left: 6,
    color: '#FFE7C8',
    fontSize: 8,
    textAlign: 'center',
  },
  reportBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: COLORS.rose,
    elevation: 3,
  },
  reportBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },
  pdfBadge: {
    position: 'absolute',
    top: 92,
    right: '27%',
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
    backgroundColor: COLORS.rose,
  },
  pdfBadgeText: {
    color: COLORS.white,
    fontSize: 8,
    fontWeight: '900',
  },
  reportBody: {
    padding: 18,
  },
  reportTitle: {
    color: COLORS.ink,
    fontSize: 23,
    fontWeight: '900',
    lineHeight: 31,
  },
  priceLabel: {
    marginTop: 8,
    color: COLORS.rose,
    fontSize: 20,
    fontWeight: '900',
  },
  reportDescription: {
    marginTop: 12,
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 24,
  },
  featureList: {
    marginTop: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureChip: {
    minHeight: 38,
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1DCE3',
    borderRadius: 10,
    backgroundColor: '#FFF4EB',
  },
  checkBadge: {
    width: 19,
    height: 19,
    marginRight: 7,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.purple,
  },
  checkMark: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },
  featureText: {
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  actionRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buyButton: {
    minHeight: 52,
    flex: 1.4,
    marginRight: 10,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.buyPeach,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.buyPeachDark,
  },
  buyButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
  },
  previewButton: {
    minHeight: 52,
    flex: 0.9,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.purple,
    borderBottomWidth: 3,
    borderBottomColor: '#674274',
  },
  previewButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  stepsCard: {
    marginTop: 4,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },
  reviewCard: {
    marginTop: 4,
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },
  reviewText: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  sectionTitle: {
    marginBottom: 10,
    color: COLORS.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  stepRow: {
    marginTop: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.purple,
  },
  stepNumber: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  stepText: {
    flex: 1,
    marginLeft: 10,
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  availabilityNote: {
    marginTop: 14,
    paddingHorizontal: 6,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  purchaseSheet: {
    maxHeight: '92%',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 22,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: COLORS.cream,
  },
  modalHandle: {
    width: 42,
    height: 5,
    marginBottom: 14,
    borderRadius: 3,
    alignSelf: 'center',
    backgroundColor: '#E8A6B7',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalHeaderText: {
    flex: 1,
    paddingRight: 12,
  },
  modalEyebrow: {
    color: COLORS.rose,
    fontSize: 12,
    fontWeight: '800',
  },
  modalTitle: {
    marginTop: 3,
    color: COLORS.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  closeButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: '#FCEBF0',
  },
  closeButtonText: {
    marginTop: -4,
    color: COLORS.ink,
    fontSize: 30,
    lineHeight: 34,
  },
  modalContent: {
    paddingBottom: 16,
  },
  modalSectionTitle: {
    marginBottom: 10,
    color: COLORS.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  inputLabel: {
    marginTop: 8,
    marginBottom: 5,
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  modalInput: {
    minHeight: 48,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    color: COLORS.ink,
    fontSize: 15,
  },
  inputError: {
    borderColor: '#C93636',
  },
  errorText: {
    marginTop: 4,
    color: '#B3261E',
    fontSize: 12,
  },
  paymentCard: {
    marginTop: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 15,
    backgroundColor: COLORS.white,
  },
  paymentLine: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentLabel: {
    flex: 1,
    paddingRight: 8,
    color: COLORS.muted,
    fontSize: 13,
  },
  paymentAmount: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  paymentDivider: {
    height: 1,
    marginTop: 12,
    backgroundColor: COLORS.line,
  },
  totalLabel: {
    color: COLORS.ink,
    fontWeight: '900',
  },
  totalAmount: {
    color: COLORS.purple,
    fontSize: 18,
    fontWeight: '900',
  },
  unavailableNote: {
    marginTop: 12,
    color: COLORS.rose,
    fontSize: 12,
    lineHeight: 18,
  },
  continueButton: {
    minHeight: 52,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: COLORS.purple,
  },
  disabledButton: {
    opacity: 0.65,
  },
  continueButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
  },
});

export default FullHoroscopePurchasePage;
