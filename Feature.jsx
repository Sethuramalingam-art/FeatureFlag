import React from 'react'
import {FeatureFlag} from '../src/FeatureFlag';

const Feature = ({feature1, children, value}) => {
    const {feature} = React.useContext(FeatureFlag);
    return feature[feature1] === value ? children : null;
}

export default Feature