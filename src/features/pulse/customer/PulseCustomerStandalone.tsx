// Standalone entry for customer Pulse feedback app
// Can be accessed via different URL patterns for testing

import { useEffect, useState } from 'react';
import PulseCustomerApp from './PulseCustomerApp';

export default function PulseCustomerStandalone() {
  const [channelParam, setChannelParam] = useState('r');
  const [outletParam, setOutletParam] = useState('outlet-main');
  const [tableParam, setTableParam] = useState('12');
  const [sessionParam, setSessionParam] = useState('session-abc123');
  const [orderIdParam, setOrderIdParam] = useState('');
  const [tokenParam, setTokenParam] = useState('');

  useEffect(() => {
    // Parse URL to determine channel and parameters
    // In production, this would use React Router or similar
    const path = window.location.pathname;
    const segments = path.split('/').filter(Boolean);

    // Example: /pulse/r/outlet/table/session (dine-in)
    // Example: /pulse/d/orderId/token (delivery)
    // Example: /pulse/o/orderId (online)

    if (segments.includes('pulse')) {
      const pulseIndex = segments.indexOf('pulse');
      const channel = segments[pulseIndex + 1];
      
      if (channel === 'd') {
        setChannelParam('d');
        setOrderIdParam(segments[pulseIndex + 2] || 'ORD-12345');
        setTokenParam(segments[pulseIndex + 3] || 'token-xyz');
      } else if (channel === 'o') {
        setChannelParam('o');
        setOrderIdParam(segments[pulseIndex + 2] || 'ORD-67890');
      } else {
        // Default to dine-in
        setChannelParam('r');
        setOutletParam(segments[pulseIndex + 2] || 'outlet-main');
        setTableParam(segments[pulseIndex + 3] || '12');
        setSessionParam(segments[pulseIndex + 4] || 'session-abc123');
      }
    }
  }, []);

  return (
    <PulseCustomerApp
      channelParam={channelParam}
      outletParam={outletParam}
      tableParam={tableParam}
      sessionParam={sessionParam}
      orderIdParam={orderIdParam}
      tokenParam={tokenParam}
    />
  );
}
