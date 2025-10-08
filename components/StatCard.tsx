import React, { forwardRef } from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const StatCard = forwardRef<HTMLButtonElement, StatCardProps>(({ title, value, icon, onClick }, ref) => {
  const isClickable = !!onClick;

  const content = (
    <>
      <div>
        <p className="text-sm font-medium text-gray-300 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold text-white">{value}</p>
      </div>
      <div className="bg-white/10 rounded-full p-3">
        {icon}
      </div>
    </>
  );

  const baseClassName = "bg-black/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/10 flex items-center justify-between text-left w-full";

  if (isClickable) {
    return (
      <button
        ref={ref}
        onClick={onClick}
        className={`${baseClassName} hover:shadow-2xl hover:bg-black/30 transform transition-all duration-300 cursor-pointer`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={baseClassName}>
      {content}
    </div>
  );
});

export default StatCard;
