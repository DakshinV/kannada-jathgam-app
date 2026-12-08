import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import {ActivityIndicator, Alert, Linking, Text} from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';
import FullHoroscopePurchasePage from '../Component/FullHoroscopePurchasePage';
import {Downloadhtmlpdf} from '../Component/Dowloadpdf/sampledownloadpdf';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
  multiSet: jest.fn().mockResolvedValue(null),
}));

jest.mock('react-native-razorpay', () => ({
  __esModule: true,
  default: {open: jest.fn()},
}));

jest.mock('../Component/Dowloadpdf/sampledownloadpdf', () => ({
  Downloadhtmlpdf: jest.fn().mockResolvedValue('pdf-base64'),
}));

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Linking, 'openURL').mockResolvedValue();
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

const originalFetch = global.fetch;

test('generates and downloads the one-page horoscope from the current route data', async () => {
  const horoscopedata = {
    jathaga_vibaram: {name: 'Test User', rasi: 'ಮೇಷ / ರಾಶಿ'},
  };
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <FullHoroscopePurchasePage
        navigation={{goBack: jest.fn()}}
        route={{
          params: {
            horoscopedata,
            babyname: 'ಅಕ್ಷರಗಳು',
            palangal: 'ನಕ್ಷತ್ರದ ಫಲ',
          },
        }}
      />,
    );
    await Promise.resolve();
  });

  await ReactTestRenderer.act(async () => {
    await renderer!.root
      .findByProps({accessibilityLabel: 'ಈಗ ಖರೀದಿಸಿ: ಒಂದು ಪುಟದ ಜಾತಕ ಪುಸ್ತಕ'})
      .props.onPress();
  });

  expect(Downloadhtmlpdf).toHaveBeenCalledWith(
    horoscopedata,
    'ಅಕ್ಷರಗಳು',
    expect.objectContaining({
      fileName: expect.stringMatching(
        /^Horoscope_ಮೇಷ_ರಾಶಿ_\d{4}-\d{2}-\d{2}\.pdf$/,
      ),
      uploadToServer: false,
      palangal: 'ನಕ್ಷತ್ರದ ಫಲ',
    }),
  );
  expect(RazorpayCheckout.open).not.toHaveBeenCalled();
});

test('shows a friendly message when one-page PDF creation fails', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  (Downloadhtmlpdf as jest.Mock).mockRejectedValueOnce(
    new Error('Unable to write PDF'),
  );
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <FullHoroscopePurchasePage
        navigation={{goBack: jest.fn()}}
        route={{params: {horoscopedata: {jathaga_vibaram: {rasi: 'ಮೇಷ'}}}}}
      />,
    );
    await Promise.resolve();
  });
  await ReactTestRenderer.act(async () => {
    await renderer!.root
      .findByProps({accessibilityLabel: 'ಈಗ ಖರೀದಿಸಿ: ಒಂದು ಪುಟದ ಜಾತಕ ಪುಸ್ತಕ'})
      .props.onPress();
  });

  expect(Alert.alert).toHaveBeenCalledWith(
    'PDF ರಚನೆ ವಿಫಲವಾಯಿತು',
    'ಜಾತಕದ PDF ರಚಿಸಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  );
});

test('shows progress and prevents duplicate one-page PDF generation', async () => {
  let finishGeneration!: () => void;
  (Downloadhtmlpdf as jest.Mock).mockReturnValueOnce(
    new Promise<void>(resolve => {
      finishGeneration = resolve;
    }),
  );
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <FullHoroscopePurchasePage
        navigation={{goBack: jest.fn()}}
        route={{params: {horoscopedata: {jathaga_vibaram: {rasi: 'ಮೇಷ'}}}}}
      />,
    );
    await Promise.resolve();
  });
  const buyNow = renderer!.root.findByProps({
    accessibilityLabel: 'ಈಗ ಖರೀದಿಸಿ: ಒಂದು ಪುಟದ ಜಾತಕ ಪುಸ್ತಕ',
  });
  await ReactTestRenderer.act(() => {
    buyNow.props.onPress();
  });

  expect(renderer!.root.findAllByType(ActivityIndicator)).toHaveLength(1);
  expect(buyNow.props.disabled).toBe(true);

  await ReactTestRenderer.act(async () => {
    finishGeneration();
  });
  expect(renderer!.root.findAllByType(ActivityIndicator)).toHaveLength(0);
});

test('opens the selected report purchase sheet with payment details', async () => {
  const navigation = {goBack: jest.fn()};
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <FullHoroscopePurchasePage navigation={navigation} />,
    );
    await Promise.resolve();
  });

  const renderedText = renderer!.root
    .findAllByType(Text)
    .map(node => String(node.props.children))
    .join('\n');

  expect(renderedText).toContain('ಒಂದು ಪುಟದ ಜಾತಕ ಪುಸ್ತಕ');
  expect(renderedText).toContain('ವಿವಾಹ ಜಾತಕ');
  expect(renderedText).toContain('ಋತು ಜಾತಕ');
  expect(renderedText).toContain('ಪ್ರೇಮ ಜಾತಕ');
  expect(renderedText).toContain('೨೫ ವರ್ಷಗಳ ಜೀವನ ಭವಿಷ್ಯ');

  await ReactTestRenderer.act(() => {
    renderer!.root
      .findByProps({accessibilityLabel: 'ಈಗ ಖರೀದಿಸಿ: ವಿವಾಹ ಜಾತಕ'})
      .props.onPress();
  });
  const purchaseText = renderer!.root
    .findAllByType(Text)
    .map(node => String(node.props.children))
    .join('\n');

  expect(purchaseText).toContain('ಸುರಕ್ಷಿತ ಖರೀದಿ');
  expect(purchaseText).toContain('ಪಾವತಿ ವಿವರಗಳು');
  expect(purchaseText).toContain('353.00');
  expect(
    renderer!.root.findByProps({accessibilityLabel: 'ತಂದೆಯ ಹೆಸರು'}),
  ).toBeDefined();
  expect(
    renderer!.root.findByProps({accessibilityLabel: 'ತಾಯಿಯ ಹೆಸರು'}),
  ).toBeDefined();
  expect(
    renderer!.root.findByProps({accessibilityLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'}),
  ).toBeDefined();

  await ReactTestRenderer.act(() => {
    renderer!.root
      .findByProps({accessibilityLabel: 'ಮುಂದುವರಿಸಿ ಮತ್ತು ಪಾವತಿಸಿ'})
      .props.onPress();
  });
  const validationText = renderer!.root
    .findAllByType(Text)
    .map(node => String(node.props.children))
    .join('\n');
  expect(validationText).toContain('ತಂದೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.');
  expect(validationText).toContain('ತಾಯಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.');
  expect(validationText).toContain('ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.');

  await ReactTestRenderer.act(() => {
    renderer!.root
      .findByProps({accessibilityLabel: 'ಮುನ್ನೋಟ: ವಿವಾಹ ಜಾತಕ'})
      .props.onPress();
  });
  expect(Linking.openURL).toHaveBeenCalledWith(
    'https://onepagehoroscope.com/onepage-images/sample_product_pdf/predictions/marriage_predictions/marriage_prediction_tamil.pdf',
  );

  await ReactTestRenderer.act(() => {
    renderer!.root.findByProps({accessibilityLabel: 'ಹಿಂದಕ್ಕೆ'}).props.onPress();
  });
  expect(navigation.goBack).toHaveBeenCalledTimes(1);
});

test('does not start unsupported report payments', async () => {
  const fetchMock = jest.fn();
  global.fetch = fetchMock as typeof fetch;
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <FullHoroscopePurchasePage navigation={{goBack: jest.fn()}} />,
    );
    await Promise.resolve();
  });

  await ReactTestRenderer.act(() => {
    renderer!.root
      .findByProps({accessibilityLabel: 'ಈಗ ಖರೀದಿಸಿ: ಋತು ಜಾತಕ'})
      .props.onPress();
  });
  await ReactTestRenderer.act(() => {
    renderer!.root
      .findByProps({accessibilityLabel: 'ತಂದೆಯ ಹೆಸರು'})
      .props.onChangeText('ತಂದೆ');
    renderer!.root
      .findByProps({accessibilityLabel: 'ತಾಯಿಯ ಹೆಸರು'})
      .props.onChangeText('ತಾಯಿ');
    renderer!.root
      .findByProps({accessibilityLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'})
      .props.onChangeText('9876543210');
  });
  await ReactTestRenderer.act(() => {
    renderer!.root
      .findByProps({accessibilityLabel: 'ಮುಂದುವರಿಸಿ ಮತ್ತು ಪಾವತಿಸಿ'})
      .props.onPress();
  });
  expect(Alert.alert).toHaveBeenCalledWith(
    'ಖರೀದಿ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ',
    expect.stringContaining('ಋತು ಜಾತಕ ವರದಿ'),
  );
  expect(fetchMock).not.toHaveBeenCalled();
  expect(RazorpayCheckout.open).not.toHaveBeenCalled();
});
