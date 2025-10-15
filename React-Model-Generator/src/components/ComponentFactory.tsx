// ComponentFactory.tsx
import React from 'react';
import { componentMap } from './componentMap';

interface ComponentConfig {
  type: 'RMGButton' | 'RMGHeader' | 'RMGInput' | 'RMGText' | 'RMGImage';
  props: any;
}


const ComponentFactory: React.FC<{ component: ComponentConfig }> = ({ component }) => {
  const { type, props } = component;
  const Comp = componentMap[type];
 
  if (!Comp) {
    console.warn(`Component type "${type}" not found in componentMap.`);
    return null;
  }
  
  return <Comp {...props} />;
};

export default ComponentFactory;
