import React from 'react';

export type CardProps = Readonly<{ 
  children: React.ReactNode;
  title?: string; 
}>;

// The Base Component
function Card({ children, title }: CardProps) {
  return (
    <div className="w-full max-w-xs rounded-3xl border border-gray-200 bg-white p-6 shadow-xl ring-1 ring-gray-100 min-h-[180px]">
      {title && <h3 className="text-lg font-bold mb-4">{title}</h3>}
      {children}
    </div>
  );
}


export default Card;