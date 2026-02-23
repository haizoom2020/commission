/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, ReactNode } from 'react';
import { 
  Calendar, 
  ShieldCheck, 
  UserCheck, 
  AlertCircle, 
  Search, 
  ChevronRight, 
  Download,
  FileText,
  Clock,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface DisbursementEntry {
  performance: string;
  calculationDue: string;
  maturity: string;
  paymentStart: string;
  paymentEnd: string;
}

// --- Data ---

const DISBURSEMENT_DATA: DisbursementEntry[] = [
  { performance: "Jan 2026", calculationDue: "28-Feb-2026", maturity: "15-May-2026", paymentStart: "20-May-2026", paymentEnd: "5-Jun-2026" },
  { performance: "Feb 2026", calculationDue: "31-Mar-2026", maturity: "15-Jun-2026", paymentStart: "20-Jun-2026", paymentEnd: "5-Jul-2026" },
  { performance: "Mar 2026", calculationDue: "30-Apr-2026", maturity: "15-Jul-2026", paymentStart: "20-Jul-2026", paymentEnd: "4-Aug-2026" },
  { performance: "Apr 2026", calculationDue: "31-May-2026", maturity: "15-Aug-2026", paymentStart: "20-Jul-2026", paymentEnd: "4-Aug-2026" },
  { performance: "May 2026", calculationDue: "30-Jun-2026", maturity: "15-Sep-2026", paymentStart: "20-Aug-2026", paymentEnd: "4-Sep-2026" },
  { performance: "Jun 2026", calculationDue: "31-Jul-2026", maturity: "15-Oct-2026", paymentStart: "20-Sep-2026", paymentEnd: "5-Oct-2026" },
  { performance: "Jul 2026", calculationDue: "31-Aug-2026", maturity: "15-Nov-2026", paymentStart: "20-Jan-2027", paymentEnd: "4-Feb-2027" },
  { performance: "Aug 2026", calculationDue: "30-Sep-2026", maturity: "15-Dec-2026", paymentStart: "20-Feb-2027", paymentEnd: "7-Mar-2027" },
  { performance: "Sep 2026", calculationDue: "31-Oct-2026", maturity: "15-Jan-2027", paymentStart: "20-Mar-2027", paymentEnd: "4-Apr-2027" },
  { performance: "Oct 2026", calculationDue: "30-Nov-2026", maturity: "15-Feb-2027", paymentStart: "20-Apr-2027", paymentEnd: "5-May-2027" },
  { performance: "Nov 2026", calculationDue: "31-Dec-2026", maturity: "15-Mar-2027", paymentStart: "20-May-2027", paymentEnd: "4-Jun-2027" },
  { performance: "Dec 2026", calculationDue: "31-Jan-2027", maturity: "15-Apr-2027", paymentStart: "20-Jun-2027", paymentEnd: "5-Jul-2027" },
  { performance: "Jan 2027", calculationDue: "28-Feb-2027", maturity: "15-May-2027", paymentStart: "20-Jul-2027", paymentEnd: "4-Aug-2027" },
  { performance: "Feb 2027", calculationDue: "31-Mar-2027", maturity: "15-Jun-2027", paymentStart: "20-Jul-2027", paymentEnd: "4-Aug-2027" },
  { performance: "Mar 2027", calculationDue: "30-Apr-2027", maturity: "15-Jul-2027", paymentStart: "20-Aug-2027", paymentEnd: "4-Sep-2027" },
  { performance: "Apr 2027", calculationDue: "31-May-2027", maturity: "15-Aug-2027", paymentStart: "20-Aug-2027", paymentEnd: "4-Sep-2027" },
  { performance: "May 2027", calculationDue: "30-Jun-2027", maturity: "15-Sep-2027", paymentStart: "20-Jan-2028", paymentEnd: "4-Feb-2028" },
  { performance: "Jun 2027", calculationDue: "31-Jul-2027", maturity: "15-Oct-2027", paymentStart: "20-Feb-2028", paymentEnd: "6-Mar-2028" },
  { performance: "Jul 2027", calculationDue: "31-Aug-2027", maturity: "15-Jan-2028", paymentStart: "20-Mar-2028", paymentEnd: "4-Apr-2028" },
  { performance: "Aug 2027", calculationDue: "30-Sep-2027", maturity: "15-Feb-2028", paymentStart: "20-Apr-2028", paymentEnd: "5-May-2028" },
  { performance: "Sep 2027", calculationDue: "31-Oct-2027", maturity: "15-Mar-2028", paymentStart: "20-May-2028", paymentEnd: "4-Jun-2028" },
  { performance: "Oct 2027", calculationDue: "30-Nov-2027", maturity: "15-Apr-2028", paymentStart: "20-Jun-2028", paymentEnd: "5-Jul-2028" },
  { performance: "Nov 2027", calculationDue: "31-Dec-2027", maturity: "15-May-2028", paymentStart: "20-Jul-2028", paymentEnd: "4-Aug-2028" },
  { performance: "Dec 2027", calculationDue: "31-Jan-2028", maturity: "15-Jun-2028", paymentStart: "20-Aug-2028", paymentEnd: "4-Sep-2028" },
];

// --- Components ---

const PolicyCard = ({ title, icon: Icon, children, colorClass }: { title: string, icon: any, children: ReactNode, colorClass: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-100 flex flex-col h-full"
  >
    <div className={`w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center mb-4`}>
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-lg font-semibold text-zinc-900 mb-3">{title}</h3>
    <div className="text-zinc-600 text-sm leading-relaxed space-y-3 flex-grow whitespace-pre-wrap">
      {children}
    </div>
  </motion.div>
);

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCalendar = useMemo(() => {
    return DISBURSEMENT_DATA.filter(entry => 
      entry.performance.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">Commission Management Portal</h1>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Internal Corporate Directive</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <a href="#standards" className="text-sm font-medium text-zinc-500 hover:text-indigo-600 transition-colors">Standards</a>
              <a href="#calendar" className="text-sm font-medium text-zinc-500 hover:text-indigo-600 transition-colors">Schedule</a>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* 1. Core Operational Standards */}
        <motion.section 
          id="standards" 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900">Core Operational Standards</h2>
            <p className="text-zinc-500">Fundamental rules and eligibility criteria governing the commission system.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PolicyCard 
              title="1. Eligibility & Qualification Period" 
              icon={UserCheck} 
              colorClass="bg-emerald-50 text-emerald-600"
            >
              <p>New employees shall become eligible for their first commission calculation only after completing six (6) full months from their joining date.</p>
              <p>Eligibility shall be subject to the following conditions:</p>
              <ul className="space-y-1 list-disc list-inside ml-2">
                <li>Achieving the approved departmental performance metrics.</li>
                <li>Maintaining a professional record free of errors.</li>
                <li>Having no disciplinary actions or violations on record.</li>
              </ul>
              <p className="mt-2 text-xs font-medium text-zinc-500 italic">Note: From the concerned executive’s perspective, new employees may become eligible for their first commission after completing four (4) full months from their joining date, subject to EVP approval.</p>
            </PolicyCard>

            <PolicyCard 
              title="2. Performance Incentive & Retention" 
              icon={ShieldCheck} 
              colorClass="bg-blue-50 text-blue-600"
            >
              <p>The commission system is designed to motivate high-performing employees and support workforce retention.</p>
              <p>Accordingly:</p>
              <ul className="space-y-1 list-disc list-inside ml-2">
                <li>Commissions are payable to active employees only.</li>
                <li>Employees who resign or whose employment is terminated shall not be entitled to claim any unpaid or pending commissions.</li>
              </ul>
            </PolicyCard>

            <PolicyCard 
              title="3. Deduction Policy Related to Errors & Complaints" 
              icon={AlertCircle} 
              colorClass="bg-rose-50 text-rose-600"
            >
              <p>In the event of operational or professional errors resulting in:</p>
              <ul className="space-y-1 list-disc list-inside ml-2">
                <li>A formal complaint,</li>
                <li>A compensation claim, or</li>
                <li>Negative public reviews on social media platforms,</li>
              </ul>
              <p>The financial impact arising from such cases shall be deducted from the approved commission amount.</p>
              <p>This includes, but is not limited to:</p>
              <ul className="space-y-1 list-disc list-inside ml-2">
                <li>Info center error reports.</li>
                <li>Direct operational or task-related errors.</li>
                <li>Negative reviews on Google Maps or any other social media platforms submitted by Direct customers.</li>
              </ul>
              <p className="mt-2 font-medium">All deductions shall be calculated based on management evaluation and final approval.</p>
            </PolicyCard>
          </div>
        </motion.section>

        {/* 2. Disbursement Master Schedule */}
        <motion.section 
          id="calendar" 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">Disbursement Master Schedule</h2>
              <p className="text-zinc-500">Full lifecycle performance and payment maturity calendar.</p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search month..." 
                className="pl-10 pr-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200">
                    <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Lifecycle Performance</th>
                    <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Calculation Due</th>
                    <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Maturity</th>
                    <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Payment Window</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filteredCalendar.map((entry, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs">
                            {entry.performance.split(' ')[0][0]}
                          </div>
                          <span className="font-semibold text-zinc-900">{entry.performance}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-600 font-mono">{entry.calculationDue}</td>
                      <td className="px-6 py-4 text-sm text-zinc-600 font-mono">{entry.maturity}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-zinc-600 font-mono">
                          <span>{entry.paymentStart}</span>
                          <ChevronRight className="w-3 h-3 text-zinc-300" />
                          <span>{entry.paymentEnd}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredCalendar.length === 0 && (
              <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-100 mb-4">
                  <Search className="w-6 h-6 text-zinc-400" />
                </div>
                <p className="text-zinc-500 font-medium">No cycles found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </motion.section>

        {/* Footer Info */}
        <footer className="mt-16 pt-8 border-t border-zinc-200 text-center">
          <div className="flex items-center justify-center gap-2 text-zinc-400 text-sm mb-4">
            <Info className="w-4 h-4" />
            <p>All disbursements are subject to final management approval and audit.</p>
          </div>
          <p className="text-zinc-400 text-xs">© 2026 Corporate Commission Management System. All Rights Reserved.</p>
        </footer>
      </main>
    </div>
  );
}
