import React, { useState } from 'react'
import FeatureFlagProvider from '../src/FeatureFlag'
import Example from './Example';

function App() {
  return <FeatureFlagProvider>
    <Example/>
  </FeatureFlagProvider>
}

export default App;
