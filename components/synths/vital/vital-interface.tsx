import { SerumConfig } from '@/components/synths/serum/config';
import React from 'react';
import { translateSerumToVital } from '@/utils/synth/translate';

type VitalProps = {
  config: SerumConfig
};
const VitalInterface: React.FC<VitalProps> = ({config}: VitalProps) => {
  let vitalTranslation = translateSerumToVital(config);
  return <span>{JSON.stringify(vitalTranslation)}</span>
}

export default VitalInterface;