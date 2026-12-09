import React from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  title,
  subtitle,
  align = 'left',
  action,
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-10 sm:mb-12 ${
        isCentered
          ? 'text-center max-w-2xl mx-auto'
          : 'flex flex-col md:flex-row md:items-end justify-between gap-6'
      }`}
    >
      <div className={isCentered ? '' : 'max-w-2xl'}>
        {kicker && (
          <p className="text-sm font-semibold text-[#FFD900] tracking-wide mb-2.5">
            {kicker}
          </p>
        )}
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base text-[#A6ACBC] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {!isCentered && action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
