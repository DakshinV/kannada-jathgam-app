import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import BuyFullHoroscopeButton from '../Component/BuyFullHoroscopeButton.js';

test('navigates to the horoscope purchase information page', async () => {
  const navigation = {navigate: jest.fn()};
  const horoscopedata = {jathaga_vibaram: {}};
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <BuyFullHoroscopeButton
        navigation={navigation}
        horoscopedata={horoscopedata}
      />,
    );
  });

  await ReactTestRenderer.act(() => {
    renderer!.root.findByProps({accessibilityLabel: 'Buy Full Horoscope'}).props.onPress();
  });

  expect(navigation.navigate).toHaveBeenCalledWith('FullHoroscopePurchase', {
    horoscopedata,
  });
});

test('passes the visible horoscope details used by the PDF generator', async () => {
  const navigation = {navigate: jest.fn()};
  const horoscopedata = {jathaga_vibaram: {}};
  let renderer: ReturnType<typeof ReactTestRenderer.create> | undefined;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <BuyFullHoroscopeButton
        navigation={navigation}
        horoscopedata={horoscopedata}
        babyname="ಅಕ್ಷರಗಳು"
        palangal="ನಕ್ಷತ್ರದ ಫಲ"
      />,
    );
  });
  await ReactTestRenderer.act(() => {
    renderer!.root.findByProps({accessibilityLabel: 'Buy Full Horoscope'}).props.onPress();
  });

  expect(navigation.navigate).toHaveBeenCalledWith('FullHoroscopePurchase', {
    horoscopedata,
    babyname: 'ಅಕ್ಷರಗಳು',
    palangal: 'ನಕ್ಷತ್ರದ ಫಲ',
  });
});
