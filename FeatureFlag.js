import React, {useState} from 'react'

export const FeatureFlag = React.createContext({});

const FeatureFlagProvider = ({children}) => {
  const [feature, setFeature] = useState({
    darkmode: true,
    chatEnabled: false
  })
  return <FeatureFlag.Provider value={{feature}}>{children}</FeatureFlag.Provider>
}

export default FeatureFlagProvider
