import React from 'react';
import Card from './card';
export type CardProps = Readonly<{ 
  children: React.ReactNode;
  title?: string; 
}>;
function WarningCard(props: CardProps) {
  return (
    <div className="rounded-3xl border-4 border-yellow-400 inline-block">
      <Card {...props} />
    </div>
  );
}
export default WarningCard;