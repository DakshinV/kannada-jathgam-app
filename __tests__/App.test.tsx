/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('@react-navigation/native', () => {
  const React = require('react');
  const {View} = require('react-native');
  return {
    NavigationContainer: ({children}: {children: React.ReactNode}) =>
      React.createElement(View, null, children),
  };
});

jest.mock('@react-navigation/stack', () => {
  const React = require('react');
  const {View} = require('react-native');
  const createStackNavigator = () => ({
    Navigator: ({children}: {children: React.ReactNode}) =>
      React.createElement(View, null, children),
    Screen: () => null,
  });
  return {createStackNavigator};
});

jest.mock('react-native-gesture-handler', () => {
  const {View} = require('react-native');
  return {GestureHandlerRootView: View};
});

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(async () => ({isConnected: true})),
}));

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const {View} = require('react-native');
  return {
    SafeAreaProvider: ({children}: {children: React.ReactNode}) =>
      React.createElement(View, null, children),
  };
});

jest.mock('../Component/CheckForUpdate', () => ({
  CheckForUpdate: jest.fn(async () => undefined),
}));

jest.mock('../Component/Mainpage', () => {
  const React = require('react');
  const {View} = require('react-native');
  return {__esModule: true, default: () => React.createElement(View)};
});

jest.mock('../Component/Page', () => {
  const React = require('react');
  const {View} = require('react-native');
  return {__esModule: true, default: () => React.createElement(View)};
});

import App from '../App';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
