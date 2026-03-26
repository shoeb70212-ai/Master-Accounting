import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'motion/react';
import { Calculator, IndianRupee, TrendingDown, Info, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { GlowCard } from './ui/GlowCard';

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat('en-IN').format(Math.round(latest));
      }
    });
  }, [springValue]);

  return <span ref={ref}>{Intl.NumberFormat('en-IN').format(value)}</span>;
}

export function TaxCalculator() {
  const [income, setIncome] = useState<number>(1200000);
  const [investments, setInvestments] = useState<number>(150000);
  const [isSalaried, setIsSalaried] = useState<boolean>(true);
  const [showBreakdown, setShowBreakdown] = useState<boolean>(false);

  const [details, setDetails] = useState({
    old: { netIncome: 0, tax: 0, rebate: 0, surcharge: 0, cess: 0, total: 0 },
    new: { netIncome: 0, tax: 0, rebate: 0, marginalRelief: 0, surcharge: 0, cess: 0, total: 0 }
  });

  useEffect(() => {
    // --- OLD REGIME ---
    const oldStdDed = isSalaried ? 50000 : 0;
    const oldNetIncome = Math.max(0, income - oldStdDed - investments);
    let oldTax = 0;
    
    if (oldNetIncome > 250000) {
      if (oldNetIncome <= 500000) oldTax = (oldNetIncome - 250000) * 0.05;
      else if (oldNetIncome <= 1000000) oldTax = 12500 + (oldNetIncome - 500000) * 0.20;
      else oldTax = 112500 + (oldNetIncome - 1000000) * 0.30;
    }
    
    const oldRebate = oldNetIncome <= 500000 ? oldTax : 0;
    const oldTaxAfterRebate = oldTax - oldRebate;

    // --- NEW REGIME (FY 2026-27) ---
    const newStdDed = isSalaried ? 75000 : 0;
    const newNetIncome = Math.max(0, income - newStdDed);
    let newTax = 0;

    if (newNetIncome > 300000) {
      if (newNetIncome <= 700000) newTax = (newNetIncome - 300000) * 0.05;
      else if (newNetIncome <= 1000000) newTax = 20000 + (newNetIncome - 700000) * 0.10;
      else if (newNetIncome <= 1200000) newTax = 50000 + (newNetIncome - 1000000) * 0.15;
      else if (newNetIncome <= 1500000) newTax = 80000 + (newNetIncome - 1200000) * 0.20;
      else newTax = 140000 + (newNetIncome - 1500000) * 0.30;
    }

    let newRebate = 0;
    let newMarginalRelief = 0;
    
    if (newNetIncome <= 700000) {
      newRebate = newTax;
    } else {
      // Marginal relief for 87A in New Regime
      const incomeAbove7L = newNetIncome - 700000;
      if (newTax > incomeAbove7L) {
        newMarginalRelief = newTax - incomeAbove7L;
      }
    }
    
    const newTaxAfterRebate = newTax - newRebate - newMarginalRelief;

    // --- SURCHARGE ---
    const getSurcharge = (netInc: number, tax: number, isNew: boolean) => {
      let rate = 0;
      if (netInc > 50000000) rate = isNew ? 0.25 : 0.37;
      else if (netInc > 20000000) rate = 0.25;
      else if (netInc > 10000000) rate = 0.15;
      else if (netInc > 5000000) rate = 0.10;
      return tax * rate;
    };

    const oldSurcharge = getSurcharge(oldNetIncome, oldTaxAfterRebate, false);
    const newSurcharge = getSurcharge(newNetIncome, newTaxAfterRebate, true);

    // --- CESS ---
    const oldCess = (oldTaxAfterRebate + oldSurcharge) * 0.04;
    const newCess = (newTaxAfterRebate + newSurcharge) * 0.04;

    setDetails({
      old: {
        netIncome: oldNetIncome,
        tax: oldTax,
        rebate: oldRebate,
        surcharge: oldSurcharge,
        cess: oldCess,
        total: Math.round(oldTaxAfterRebate + oldSurcharge + oldCess)
      },
      new: {
        netIncome: newNetIncome,
        tax: newTax,
        rebate: newRebate,
        marginalRelief: newMarginalRelief,
        surcharge: newSurcharge,
        cess: newCess,
        total: Math.round(newTaxAfterRebate + newSurcharge + newCess)
      }
    });
  }, [income, investments, isSalaried]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<number>>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setter(Number(val));
  };

  const taxSavings = Math.abs(details.old.total - details.new.total);
  const betterRegime = details.new.total <= details.old.total ? 'New Regime' : 'Old Regime';

  return (
    <section className="py-16 md:py-24 px-4 md:px-12 bg-brand-50 relative overflow-hidden section-divider">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-3 bg-brand-100 rounded-2xl mb-6 text-brand-900"
          >
            <Calculator className="w-8 h-8" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-medium text-brand-900 mb-4"
          >
            Smart Tax Estimator
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-brand-600 max-w-2xl mx-auto font-light"
          >
            Interactive comparison with marginal relief and surcharge calculations.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-brand-100"
          >
            <div className="mb-8 flex items-center justify-between bg-brand-50 p-1 rounded-xl">
              <button
                onClick={() => setIsSalaried(true)}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  isSalaried ? 'bg-white text-brand-900 shadow-sm' : 'text-brand-600 hover:text-brand-900'
                }`}
              >
                Salaried
              </button>
              <button
                onClick={() => setIsSalaried(false)}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  !isSalaried ? 'bg-white text-brand-900 shadow-sm' : 'text-brand-600 hover:text-brand-900'
                }`}
              >
                Self-Employed
              </button>
            </div>

            <div className="space-y-8">
              {/* Income Input */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-medium text-brand-900">Total Annual Income</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-500 font-medium">₹</span>
                    <input
                      type="text"
                      value={income === 0 ? '' : income.toLocaleString('en-IN')}
                      onChange={(e) => handleNumberInput(e, setIncome)}
                      className="w-32 md:w-40 pl-8 pr-3 py-2 bg-brand-50 border border-brand-100 rounded-lg text-right font-serif text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000000"
                  step="50000"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  className="w-full h-2 bg-brand-100 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="flex justify-between text-xs text-brand-400 mt-2">
                  <span>₹0</span>
                  <span>₹50L+</span>
                </div>
              </div>

              {/* Deductions Input */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-brand-900">Total Deductions</label>
                    <div className="group relative hidden sm:block">
                      <Info className="w-4 h-4 text-brand-400 cursor-help" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-brand-900 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                        80C, 80D, HRA, LTA, etc. (Only applicable for Old Regime)
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-500 font-medium">₹</span>
                    <input
                      type="text"
                      value={investments === 0 ? '' : investments.toLocaleString('en-IN')}
                      onChange={(e) => handleNumberInput(e, setInvestments)}
                      className="w-32 md:w-40 pl-8 pr-3 py-2 bg-brand-50 border border-brand-100 rounded-lg text-right font-serif text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1500000"
                  step="10000"
                  value={investments}
                  onChange={(e) => setInvestments(Number(e.target.value))}
                  className="w-full h-2 bg-brand-100 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="flex justify-between text-xs text-brand-400 mt-2">
                  <span>₹0</span>
                  <span>₹15L+</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <div className="lg:col-span-7 flex flex-col gap-4 md:gap-6">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {/* New Regime Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <GlowCard className={`h-full p-6 md:p-8 rounded-3xl border-2 transition-all duration-500 overflow-hidden relative ${betterRegime === 'New Regime' ? '!border-brand-500 !bg-brand-50 text-brand-900 shadow-2xl scale-[1.03] ring-4 ring-brand-500/30' : '!border-transparent bg-white text-brand-900'}`}>
                  {betterRegime === 'New Regime' && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/10 to-transparent opacity-50 pointer-events-none z-0" />
                  )}
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <h3 className="text-lg font-medium mb-1 text-brand-900">New Regime</h3>
                        <p className="text-sm text-brand-600">Default & Recommended</p>
                      </div>
                      {betterRegime === 'New Regime' && (
                        <motion.div 
                          initial={{ scale: 0 }} 
                          animate={{ scale: [1, 1.05, 1] }} 
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="flex items-center gap-1 px-3 py-1 bg-brand-500 text-brand-900 text-xs font-bold rounded-full shadow-lg shadow-brand-500/30"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Best
                        </motion.div>
                      )}
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-sm text-brand-600">Estimated Tax</p>
                      <div className="flex items-center gap-1 text-brand-900">
                        <IndianRupee className="w-6 h-6 md:w-8 md:h-8" />
                        <span className="text-4xl md:text-5xl font-serif font-medium tracking-tight">
                          <AnimatedNumber value={details.new.total} />
                        </span>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>

              {/* Old Regime Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                <GlowCard className={`h-full p-6 md:p-8 rounded-3xl border-2 transition-all duration-500 overflow-hidden relative ${betterRegime === 'Old Regime' ? '!border-brand-500 !bg-brand-50 text-brand-900 shadow-2xl scale-[1.03] ring-4 ring-brand-500/30' : '!border-transparent bg-white text-brand-900'}`}>
                  {betterRegime === 'Old Regime' && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/10 to-transparent opacity-50 pointer-events-none z-0" />
                  )}
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <h3 className="text-lg font-medium mb-1 text-brand-900">Old Regime</h3>
                        <p className="text-sm text-brand-600">With Deductions</p>
                      </div>
                      {betterRegime === 'Old Regime' && (
                        <motion.div 
                          initial={{ scale: 0 }} 
                          animate={{ scale: [1, 1.05, 1] }} 
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="flex items-center gap-1 px-3 py-1 bg-brand-500 text-brand-900 text-xs font-bold rounded-full shadow-lg shadow-brand-500/30"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Best
                        </motion.div>
                      )}
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-sm text-brand-600">Estimated Tax</p>
                      <div className="flex items-center gap-1 text-brand-900">
                        <IndianRupee className="w-6 h-6 md:w-8 md:h-8" />
                        <span className="text-4xl md:text-5xl font-serif font-medium tracking-tight">
                          <AnimatedNumber value={details.old.total} />
                        </span>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            </div>

            {/* Savings Banner */}
            <AnimatePresence mode="wait">
              {taxSavings > 0 && (
                <motion.div
                  key="savings-banner"
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center justify-center gap-3 text-emerald-800 overflow-hidden"
                >
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                    <TrendingDown className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-sm md:text-base font-medium">
                    You save <span className="font-bold">{formatCurrency(taxSavings)}</span> by choosing the {betterRegime}.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Breakdown Toggle */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-2"
            >
              <button
                onClick={() => setShowBreakdown(!showBreakdown)}
                className={`w-full flex items-center justify-between p-4 md:p-5 border transition-all duration-300 font-medium ${
                  showBreakdown 
                    ? 'bg-brand-50 border-brand-200 rounded-t-2xl' 
                    : 'bg-white border-brand-100 rounded-2xl hover:bg-brand-50 hover:border-brand-200'
                }`}
              >
                <span className="text-brand-900">View Detailed Breakdown</span>
                <motion.div animate={{ rotate: showBreakdown ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="w-5 h-5 text-brand-500" />
                </motion.div>
              </button>

              <AnimatePresence>
                {showBreakdown && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-white border border-t-0 border-brand-200 rounded-b-2xl text-sm shadow-inner">
                      <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-brand-100 font-medium text-brand-500">
                        <div>Component</div>
                        <div className="text-right">New Regime</div>
                        <div className="text-right">Old Regime</div>
                      </div>
                      
                      <div className="space-y-3 text-brand-900">
                        <div className="grid grid-cols-3 gap-4">
                          <div>Gross Income</div>
                          <div className="text-right">{formatCurrency(income)}</div>
                          <div className="text-right">{formatCurrency(income)}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-brand-500">
                          <div>Standard Deduction</div>
                          <div className="text-right">- {formatCurrency(isSalaried ? 75000 : 0)}</div>
                          <div className="text-right">- {formatCurrency(isSalaried ? 50000 : 0)}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-brand-500">
                          <div>Other Deductions</div>
                          <div className="text-right">- ₹0</div>
                          <div className="text-right">- {formatCurrency(investments)}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 font-medium pt-2 border-t border-brand-50">
                          <div>Net Taxable Income</div>
                          <div className="text-right">{formatCurrency(details.new.netIncome)}</div>
                          <div className="text-right">{formatCurrency(details.old.netIncome)}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 pt-2">
                          <div>Tax on Income</div>
                          <div className="text-right">{formatCurrency(details.new.tax)}</div>
                          <div className="text-right">{formatCurrency(details.old.tax)}</div>
                        </div>
                        {(details.new.rebate > 0 || details.old.rebate > 0) && (
                          <div className="grid grid-cols-3 gap-4 text-emerald-600">
                            <div>Rebate u/s 87A</div>
                            <div className="text-right">- {formatCurrency(details.new.rebate)}</div>
                            <div className="text-right">- {formatCurrency(details.old.rebate)}</div>
                          </div>
                        )}
                        {details.new.marginalRelief > 0 && (
                          <div className="grid grid-cols-3 gap-4 text-emerald-600">
                            <div>Marginal Relief</div>
                            <div className="text-right">- {formatCurrency(details.new.marginalRelief)}</div>
                            <div className="text-right">- ₹0</div>
                          </div>
                        )}
                        {(details.new.surcharge > 0 || details.old.surcharge > 0) && (
                          <div className="grid grid-cols-3 gap-4 text-red-500">
                            <div>Surcharge</div>
                            <div className="text-right">+ {formatCurrency(details.new.surcharge)}</div>
                            <div className="text-right">+ {formatCurrency(details.old.surcharge)}</div>
                          </div>
                        )}
                        <div className="grid grid-cols-3 gap-4 text-red-500">
                          <div>Health & Edu Cess (4%)</div>
                          <div className="text-right">+ {formatCurrency(details.new.cess)}</div>
                          <div className="text-right">+ {formatCurrency(details.old.cess)}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 font-bold text-base pt-4 border-t border-brand-100">
                          <div>Total Tax Payable</div>
                          <div className="text-right">{formatCurrency(details.new.total)}</div>
                          <div className="text-right">{formatCurrency(details.old.total)}</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
        
        <p className="text-center text-xs text-brand-400 mt-8 max-w-3xl mx-auto">
          * This estimator uses FY 2026-27 (AY 2027-28) tax slabs. It includes standard deduction, marginal relief for 87A, surcharge, and 4% Health & Education Cess. Actual tax liability may vary based on specific exemptions, agricultural income, or other individual circumstances.
        </p>
      </div>
    </section>
  );
}
