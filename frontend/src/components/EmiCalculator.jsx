'use client';

import { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';
import { formatPrice } from '@/lib/utils';

export default function EmiCalculator({ carPrice = 1000000 }) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(10.5);
  const [tenureYears, setTenureYears] = useState(5);

  const { downPaymentAmount, loanPrincipal, emi, totalInterest, totalPayment, principalRatio } =
    useMemo(() => {
      const dp = (carPrice * downPaymentPercent) / 100;
      const P = Math.max(0, carPrice - dp);
      const r = interestRate / 12 / 100;
      const n = tenureYears * 12;

      if (P <= 0) {
        return {
          downPaymentAmount: dp,
          loanPrincipal: 0,
          emi: 0,
          totalInterest: 0,
          totalPayment: dp,
          principalRatio: 100,
        };
      }

      if (r === 0) {
        return {
          downPaymentAmount: dp,
          loanPrincipal: P,
          emi: Math.round(P / n),
          totalInterest: 0,
          totalPayment: carPrice,
          principalRatio: 100,
        };
      }

      const emiAmt = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalLoanPay = emiAmt * n;
      const totalInt = totalLoanPay - P;

      return {
        downPaymentAmount: dp,
        loanPrincipal: P,
        emi: Math.round(emiAmt),
        totalInterest: Math.round(totalInt),
        totalPayment: Math.round(totalLoanPay + dp),
        principalRatio: Math.round((P / (P + totalInt)) * 100),
      };
    }, [carPrice, downPaymentPercent, interestRate, tenureYears]);

  return (
    <div className="rounded-3xl border border-line bg-surface-elevated p-6 sm:p-8 md:p-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-line">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne mb-2">
            Finance Estimator
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
            Monthly{' '}
            <span className="font-editorial italic font-normal text-champagne-gradient">
              EMI plan.
            </span>
          </h2>
        </div>

        <div className="sm:text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
            Estimated Monthly
          </p>
          <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-champagne tabular-nums">
            {formatPrice(emi)}
            <span className="text-sm font-normal text-ink-subtle ml-1">/mo</span>
          </p>
        </div>
      </div>

      {/* Proportion Bar */}
      <div className="my-7 space-y-2.5">
        <div className="h-2 w-full rounded-full bg-surface-subtle overflow-hidden flex">
          <div
            className="h-full bg-champagne transition-all duration-300"
            style={{ width: `${principalRatio}%` }}
          />
          <div
            className="h-full bg-iris/70 transition-all duration-300"
            style={{ width: `${100 - principalRatio}%` }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted tabular-nums">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-champagne" />
            Loan Principal: <strong className="text-ink">{formatPrice(loanPrincipal)}</strong>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-iris/80" />
            Est. Interest: <strong className="text-ink">{formatPrice(totalInterest)}</strong>
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-7 pt-2">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <label className="text-sm font-medium text-ink">Down Payment</label>
            <span className="text-sm font-semibold text-ink tabular-nums">
              {downPaymentPercent}%{' '}
              <span className="font-normal text-ink-muted">({formatPrice(downPaymentAmount)})</span>
            </span>
          </div>
          <Slider
            min={0}
            max={90}
            step={5}
            value={[downPaymentPercent]}
            onValueChange={([v]) => setDownPaymentPercent(v)}
            aria-label="Down payment percentage"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label className="text-sm font-medium text-ink">Interest Rate</label>
              <span className="text-sm font-semibold text-ink tabular-nums">
                {interestRate.toFixed(1)}% p.a.
              </span>
            </div>
            <Slider
              min={6}
              max={18}
              step={0.1}
              value={[interestRate]}
              onValueChange={([v]) => setInterestRate(v)}
              aria-label="Annual interest rate"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label className="text-sm font-medium text-ink">Loan Tenure</label>
              <span className="text-sm font-semibold text-ink tabular-nums">
                {tenureYears} {tenureYears === 1 ? 'year' : 'years'} ({tenureYears * 12} mo)
              </span>
            </div>
            <Slider
              min={1}
              max={7}
              step={1}
              value={[tenureYears]}
              onValueChange={([v]) => setTenureYears(v)}
              aria-label="Loan tenure in years"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs text-ink-subtle font-mono tabular-nums">
        <span>Total Payable (incl. down payment): {formatPrice(totalPayment)}</span>
        <span>Rates indicative · Subject to bank approval</span>
      </div>
    </div>
  );
}
