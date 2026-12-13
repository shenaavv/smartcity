import React from 'react';
import * as Lucide from 'lucide-react';

// Ikon Lucide lewat nama, dengan cadangan aman supaya nama yang tidak ada
// tidak menggagalkan render.
export const Icon = ({name, size = 20, color = 'currentColor', strokeWidth = 2, style}) => {
  const Comp = Lucide[name] ?? Lucide.Circle;
  return <Comp size={size} color={color} strokeWidth={strokeWidth} style={style} />;
};
