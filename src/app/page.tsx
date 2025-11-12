'use client';

import { useState } from 'react';
import { ChevronDown, Check, ArrowRight, Shield, Zap, BarChart3, DollarSign, Lock, AlertCircle } from 'lucide-react';

export default function App() {
  // Hero section content
  const heroHeader = "Your Idle Cash is Costing You €50,000. Fix It in 7 Days.";

  // Hero subheader options - choose one by changing the variable assignment
  const heroSubheaders = {
    current: "You've built a successful business, but hidden expenses are eroding margins, inflation is weakening your cash, and you're anxious about your financial position.",
    problem_focused: "Hidden costs, idle cash, and zero financial visibility. Your profits are leaking while you're busy running the business.",
    comparison: "Most Malta SaaS and agency founders lose €47k annually to preventable cash mismanagement. Are you one of them?",
    aspirational: "Stop guessing if you can afford growth. Get real-time financial clarity and unlock hidden profit in just 7 days.",
    direct: "Your cash is earning 0%. Hidden subscriptions bleed €2k/month. You can't answer \"what's our runway?\" with confidence.",
    outcome: "Turn financial anxiety into strategic confidence. See exactly where money goes, what you can deploy, and when to hire."
  };

  const heroSubheader = heroSubheaders.current;

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    email: '',
    type: '',
    revenue: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <div className="min-h-screen bg-background text-text font-sans">
        {/* Navigation */}
        <nav className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-semibold">FinSight</h1>
              <button className="bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-5 rounded-default transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-20 pb-16 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <AlertCircle className="w-4 h-4" />
              For Malta SaaS, Agencies & IT Services
            </div>
            
            <h1 className="text-5xl md:text-6xl font-semibold mb-6 max-w-5xl mx-auto">
              {heroHeader.split('€50,000').map((part, i, arr) => (
                i < arr.length - 1 ? (
                  <span key={i}>
                    {part}
                    <span className="text-primary">€50,000</span>
                  </span>
                ) : part
              ))}
            </h1>

            <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
              {heroSubheader}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-8 rounded-default transition-colors flex items-center gap-2">
                Get My Hidden-Profit Report (Free)
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-6 text-sm">
                <div>Average year-one gain: <span className="font-semibold text-primary">€47,000</span></div>
                <div>Our fee starts at <span className="font-semibold">€1,200 → €450/mo</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* The Leaky Bucket */}
        <section className="py-16 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-12">The Leaky-Bucket Reality</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: DollarSign, title: "€150k on 2%", desc: "You lose ~€3,000/year to inflation." },
                { icon: Zap, title: "Unused subscriptions", desc: "and duplicate tools." },
                { icon: Shield, title: "CEO blindfold", desc: "\"Can we afford two more team members?\" becomes a guess." },
                { icon: AlertCircle, title: "Mid-month panic", desc: "Bill and payroll nerves from unknown cash position." },
                { icon: BarChart3, title: "Cash left on the table", desc: "€150k at 2% annual yield risk-free treasuries vs 0%." },
                { icon: Lock, title: "Inaction is a choice", desc: "—and the most expensive one." }
              ].map((item, i) => (
                <div key={i} className="bg-background border border-border rounded-default p-6 shadow-default">
                  <item.icon className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Changes */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-semibold mb-6">What Changes with Your Financial OS</h2>
            <p className="text-xl text-text-secondary mb-12">Three engines. One dashboard. Live in 7 days.</p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { title: "KPI Engine", desc: "The 13 metrics that matter (MRR, churn, CAC, runway, DSO). Threshold alerts. Time-tested Benchmarks. No vanity." },
                { title: "Expense Doctor", desc: "A historical scan assesses payment frequencies and identifies potential subscription bleed and wasteful expenses, providing material cost savings/month." },
                { title: "Cash Strategist", desc: "12-month cash forecast with 90% confidence, including scenario analysis. Identifies \"safe to deploy\" cash and recommends a simple treasury ladder." }
              ].map((engine, i) => (
                <div key={i} className="bg-background border border-border rounded-default p-8 shadow-default">
                  <div className="w-12 h-12 bg-primary/10 rounded-default flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{engine.title}</h3>
                  <p className="text-text-secondary">{engine.desc}</p>
                </div>
              ))}
            </div>
            
            <p className="text-lg font-medium">You stay in control. We recommend; you approve.</p>
          </div>
        </section>

        {/* Real Example */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="bg-background border border-border rounded-default p-8 md:p-12 shadow-default max-w-4xl mx-auto">
              <h2 className="text-3xl font-semibold mb-8 text-center">A Real Malta Example (879% ROI)</h2>
              <div className="text-center mb-8">
                <p className="text-lg mb-2">Client: <span className="font-medium">SaaS, €850k ARR, €140k avg cash.</span></p>
              </div>
              <div className="space-y-4 mb-8">
                {[
                  "Idle cash to 4% treasuries: +€5,600/year",
                  "Expense audit (11 tools): +€28,400/year",
                  "Terms optimisation (Net-30 → Net-15): +€8,200 unlocked",
                  "Tax categorisation improvements: +€4,800"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold mb-2">Total Year-One Gain: <span className="text-primary">€47,000</span></p>
                <p className="text-lg">Cost: €4,800. ROI: <span className="font-semibold">879%</span>. Time to first win: 14 days.</p>
                <p className="mt-6 italic text-text-secondary">"We stopped guessing. Hired with confidence and added €3.9k/mo back to margin."</p>
                <p className="text-sm mt-1">— Founder, Malta SaaS</p>
              </div>
            </div>
          </div>
        </section>

        {/* From Operator to Owner */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-semibold mb-8">From Operator to Owner</h2>
            <p className="text-xl mb-8">Your dashboard doesn't just show the past. It tells you:</p>
            <div className="bg-primary/5 border border-primary/20 rounded-default p-8 max-w-3xl mx-auto">
              <p className="text-lg font-medium">
                "Safe to deploy €60k into 3-month treasuries. Forecasted minimum cash: €42k on Mar 3 (↑€22k above buffer). Expected return: ~€720 in 90 days."
              </p>
            </div>
            <p className="text-xl mt-8 font-medium">That's the difference between worry and control.</p>
          </div>
        </section>

        {/* Go Live in 7 Days */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-semibold text-center mb-12">Go Live in 7 Days</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { day: "Days 1–2", title: "Connect & Extract", desc: "Xero/QuickBooks/CSV. Effort: ~5 minutes." },
                { day: "Days 3–5", title: "Detailed Analysis & Review", desc: "Every assumption checked." },
                { day: "Day 6", title: "Strategy Session", desc: "Dashboard, audit, 90-day plan." },
                { day: "Day 7+", title: "OS Live", desc: "Monthly forecast refresh, quarterly reviews." }
              ].map((step, i) => (
                <div key={i} className="bg-background border border-border rounded-default p-6 shadow-default">
                  <div className="text-primary font-semibold mb-2">{step.day}</div>
                  <h3 className="font-semibold mb-1">{step.title}</h3>
                  <p className="text-text-secondary text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center mt-8 text-sm text-text-secondary">
              Security: GDPR-ready, encrypted storage, OAuth connections. Cancel anytime.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-semibold text-center mb-4">Choose Your Plan</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[
                {
                  name: "The 90-Day Blueprint",
                  price: "€1,200",
                  billing: "One-time",
                  features: [
                    "Deep expense audit",
                    "Full subscription inventory",
                    "90-day cash forecast",
                    "KPI baseline report (13 metrics)",
                    "Cash deployment plan",
                    "45-min strategy call",
                    "Detailed action plan",
                    "One-time strategy. No live dashboard."
                  ],
                  cta: "Get Started"
                },
                {
                  name: "The Financial OS",
                  price: "€450/mo",
                  billing: "Monthly • Cancel anytime",
                  popular: true,
                  features: [
                    "Everything in Blueprint",
                    "Live KPI dashboard (auto-updated)",
                    "Monthly forecast refresh",
                    "Automated cash-deployment alerts",
                    "Quarterly expense re-audits",
                    "Unlimited scenario modeling",
                    "Quarterly strategy calls (30 min)",
                    "Slack/email support",
                    "Annual financial model & projections"
                  ],
                  cta: "Get Started"
                }
              ].map((plan, i) => (
                <div key={i} className={`bg-background border ${plan.popular ? 'border-primary' : 'border-border'} rounded-default p-8 shadow-default relative`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-semibold mb-1">{plan.name}</h3>
                    <div className="text-3xl font-semibold mb-1">{plan.price}</div>
                    <p className="text-text-secondary">{plan.billing}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 px-6 rounded-default font-semibold transition-colors ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary-hover text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-text'
                  }`}>
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="py-20 px-6 bg-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-6">Guarantee (Better-Than-Free)</h2>
            <p className="text-xl mb-4">
              Find €10,000+ in savings or new returns in year one or we refund 100%—and pay €500 for your time.
            </p>
            <p className="text-sm text-text-secondary">
              <AlertCircle className="w-4 h-4 inline mr-1" />
              We onboard 10 firms per month to keep support tight.
            </p>
          </div>
        </section>

        {/* Quick Answers */}
        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-12">Quick Answers</h2>
            <div className="space-y-8">
              {[
                { q: "What if I need the cash?", a: "We only deploy \"safe\" cash based on your forecast and buffer. You approve every step." },
                { q: "Is this a replacement for my accountant?", a: "No. They do compliance. We do forward strategy, forecasting, and cash optimisation." },
                { q: "How fast is payback?", a: "Typical payback <30 days on expense wins alone." }
              ].map((faq, i) => (
                <details key={i} className="group">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="font-medium">{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-text-secondary group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-3 text-text-secondary pl-6">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Form */}
        <section className="py-20 px-6 bg-primary text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-semibold mb-6">Get My Hidden-Profit Report (Free)</h2>
            <p className="text-xl mb-12">We'll send you a personalized estimate in 24 hours showing exactly where your money is leaking</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name *"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-default placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Company Name *"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-default placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Your Role * (e.g., Founder, CFO, Operations Manager)"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-default placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent md:col-span-2"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email *"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-default placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <select
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-default text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option value="" disabled>Business Type *</option>
                  <option value="saas" className="text-gray-900">SaaS / Software</option>
                  <option value="agency" className="text-gray-900">Digital Agency / Marketing</option>
                  <option value="it" className="text-gray-900">IT Services / MSP</option>
                  <option value="consulting" className="text-gray-900">Consulting / Professional Services</option>
                  <option value="other" className="text-gray-900">Other</option>
                </select>
                <select
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-default text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent md:col-span-2"
                  value={formData.revenue}
                  onChange={(e) => setFormData({...formData, revenue: e.target.value})}
                >
                  <option value="" disabled>Annual Revenue *</option>
                  <option value="under-250k" className="text-gray-900">Under €250k</option>
                  <option value="250k-500k" className="text-gray-900">€250k–€500k</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-white text-primary hover:bg-gray-100 font-semibold py-4 px-8 rounded-default transition-colors text-lg">
                Send My Free Report
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-12 px-6">
          <div className="max-w-7xl mx-auto text-center text-text-secondary">
            <p className="mb-2">© 2025 FinSight. All rights reserved.</p>
            <p className="text-sm">GDPR-ready • Encrypted • OAuth connections</p>
          </div>
        </footer>
      </div>
    </>
  );
}