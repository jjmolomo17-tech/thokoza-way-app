import React from 'react';
import { Text, View } from 'react-native';
import { render } from '@testing-library/react-native';

function OfflineStatusBanner({ isOffline }: { isOffline: boolean }) {
  if (!isOffline) return null;
  return (
    <View>
      <Text>Offline Mode — Using Downloaded Cemetery Pack</Text>
    </View>
  );
}

describe('AVBOB Thokoza Way — UI Component Smoke Tests', () => {
  test('T-US-06: renders offline indicator banner when disconnected', async () => {
    const { getByText } = await render(<OfflineStatusBanner isOffline={true} />);
    expect(getByText('Offline Mode — Using Downloaded Cemetery Pack')).toBeTruthy();
  });

  test('hides offline banner when device is online', async () => {
    const { queryByText } = await render(<OfflineStatusBanner isOffline={false} />);
    expect(queryByText('Offline Mode — Using Downloaded Cemetery Pack')).toBeNull();
  });
});
