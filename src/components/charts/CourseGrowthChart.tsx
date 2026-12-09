import React, { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BookOpen, CheckCircle2, Clock, Info, TrendingUp } from 'lucide-react';
import { CourseGrowthDataset } from '../../types';
import { AnimatedCounter } from '../common/AnimatedCounter';

type TimeRange = 'monthly' | 'yearly' | 'allTime';

interface CourseGrowthChartProps {
  dataset: CourseGrowthDataset;
  compact?: boolean;
}

export const CourseGrowthChart: React.FC<CourseGrowthChartProps> = ({
  dataset,
  compact = false,
}) => {
  const [range, setRange] = useState<TimeRange>('monthly');

  const chartSeries =
    range === 'monthly'
      ? dataset.monthly
      : range === 'yearly'
        ? dataset.yearly
        : dataset.allTime;

  const statCards = [
    {
      label: 'Total Courses',
      value: dataset.summary.totalCourses,
      suffix: '',
      icon: BookOpen,
      detail: 'Institute offerings tracked',
    },
    {
      label: 'Completed Courses',
      value: dataset.summary.completedCourses,
      suffix: '',
      icon: CheckCircle2,
      detail: 'Batches successfully concluded',
    },
    {
      label: 'Ongoing Courses',
      value: dataset.summary.ongoingCourses,
      suffix: '',
      icon: Clock,
      detail: 'Active cohorts in progress',
    },
    {
      label: 'Course Completion Rate',
      value: dataset.summary.completionRate,
      suffix: '%',
      icon: TrendingUp,
      detail: 'Institute cohort completion',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Sample Data Notice — Transparent & Clear */}
      {dataset.isSampleData && (
        <div
          role="note"
          className="rounded-2xl bg-[#17171E] border border-[#FFD900]/30 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
        >
          <div className="flex items-start sm:items-center gap-2.5 text-white/90">
            <Info className="w-4 h-4 text-[#FFD900] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#FFD900] font-semibold">Sample Data:</strong>{' '}
              {dataset.disclaimer}
            </span>
          </div>
          <span className="text-xs text-[#A6ACBC] whitespace-nowrap shrink-0">
            Institute-level metrics only
          </span>
        </div>
      )}

      {/* 4 Dashboard Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-3xl glass-panel p-6 transition-colors duration-200 hover:border-white/20"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-[#A6ACBC]">{card.label}</span>
                <Icon className="w-4 h-4 text-[#FFD900]" aria-hidden="true" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1.5">
                <AnimatedCounter value={card.value} suffix={card.suffix} />
              </div>
              <p className="text-xs text-[#A6ACBC]">
                {card.detail}
                {dataset.isSampleData ? ' · Sample' : ''}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Recharts Line Graph Panel */}
      <div className="rounded-3xl glass-panel p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#FFD900] mb-1">
              Institute Course Analytics {dataset.isSampleData ? '· Sample Data' : ''}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Completed Courses &amp; Cumulative Growth
            </h3>
            <p className="text-sm text-[#A6ACBC] mt-1">
              Tracks institute-level courses completed over time across batches.
            </p>
          </div>

          {/* Interactive Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Course growth timeframe"
            className="inline-flex items-center p-1 rounded-xl bg-[#101014] border border-white/10 self-start"
          >
            {(
              [
                { id: 'monthly', label: 'Monthly' },
                { id: 'yearly', label: 'Yearly' },
                { id: 'allTime', label: 'All Time' },
              ] as const
            ).map((tab) => {
              const active = range === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRange(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#102D91] text-white'
                      : 'text-[#A6ACBC] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={compact ? 'h-[300px] sm:h-[340px] w-full' : 'h-[340px] sm:h-[420px] w-full'}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartSeries}
              margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="rgba(255,255,255,0.07)" strokeDasharray="4 4" vertical={false} />
              <XAxis
                dataKey="period"
                stroke="#A6ACBC"
                tick={{ fill: '#A6ACBC', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.12)' }}
                tickLine={false}
              />
              <YAxis
                stroke="#A6ACBC"
                tick={{ fill: '#A6ACBC', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#14141C',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '14px',
                  color: '#FFFFFF',
                  fontSize: '13px',
                }}
                labelStyle={{ color: '#FFD900', fontWeight: 700, marginBottom: '4px' }}
              />
              <Legend
                wrapperStyle={{ paddingTop: '16px', fontSize: '13px', color: '#E2E8F0' }}
              />
              <Line
                type="monotone"
                dataKey="cumulativeCourses"
                name="Cumulative Completed Courses"
                stroke="#C00072"
                strokeWidth={3}
                dot={{ r: 4, fill: '#F00016', stroke: '#FFFFFF', strokeWidth: 1.5 }}
                activeDot={{ r: 6, fill: '#FFD900', stroke: '#101014', strokeWidth: 2 }}
                animationDuration={550}
              />
              <Line
                type="monotone"
                dataKey="completedCourses"
                name="Courses Completed (Period)"
                stroke="#FFD900"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#FFD900', stroke: '#101014', strokeWidth: 1.5 }}
                activeDot={{ r: 6, fill: '#FFFFFF', stroke: '#102D91', strokeWidth: 2 }}
                animationDuration={550}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
