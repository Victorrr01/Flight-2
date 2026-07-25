/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Phone, Plane, Globe, Clock, CheckCircle2, Info } from 'lucide-react';

const TRACKING_NUMBER = "(888) 888-8888";
const TRACKING_TEL = "8888888888";

const COVERED_AIRLINES = [
  "Iberia",
  "All Nippon Airways",
  "Japan Airlines",
  "British Airways",
  "Virgin Atlantic",
  "Korean Airlines",
  "Eva Air",
  "Asiana Airlines"
];

export default function App() {
  const [utmData, setUtmData] = useState<Record<string, string>>({});

  useEffect(() => {
    // Capture UTM parameters and sub-ids for call tracking
    const params = new URLSearchParams(window.location.search);
    const captured = {
      utm_source: params.get('utm_source') || '',
      utm_campaign: params.get('utm_campaign') || '',
      'sub-id': params.get('sub-id') || '',
    };
    setUtmData(captured);
    
    // Developer Note: Pass `captured` to your call tracking platform here
    console.log("Captured campaign parameters:", captured);
  }, []);

  return (
    <div className="min-h-screen text-slate-50 font-sans relative pb-24 md:pb-0" style={{ background: 'radial-gradient(circle at 0% 0%, #1e293b 0%, #0f172a 100%)' }}>
      {/* Top Banner */}
      <div className="bg-white/5 border-b border-white/10 text-slate-400 text-xs py-2 text-center font-medium uppercase tracking-widest backdrop-blur-md">
        Advertisement
      </div>
      
      {/* Header */}
      <header className="border-b border-white/10 sticky top-0 z-40 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xl">
            <Plane className="w-6 h-6" />
            <span>FlightAssist</span>
          </div>
          <a 
            href={`tel:${TRACKING_TEL}`}
            className="hidden md:flex items-center gap-2 bg-gradient-to-br from-blue-500 to-blue-600 hover:scale-105 text-white px-5 py-2.5 rounded-full font-bold transition-all shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)]"
          >
            <Phone className="w-5 h-5" />
            {TRACKING_NUMBER}
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">
              Get help <span className="text-blue-500">booking, changing, or canceling</span> your flight
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
              Skip the hold time — talk to an agent now. Full-service flight booking support by phone for {COVERED_AIRLINES.slice(0, 3).join(", ")}, and more.
            </p>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl max-w-xl mx-auto space-y-6">
              <a 
                href={`tel:${TRACKING_TEL}`}
                className="flex items-center justify-center gap-3 bg-gradient-to-br from-blue-500 to-blue-600 hover:scale-[1.02] active:scale-[0.98] text-white w-full py-5 rounded-full font-black text-2xl shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)] transition-all"
              >
                <Phone className="w-7 h-7" />
                <span className="md:hidden">Tap to Call</span>
                <span className="hidden md:inline">{TRACKING_NUMBER}</span>
              </a>
              
              <div className="space-y-4 text-sm text-slate-300 text-left">
                <p className="flex items-start gap-2">
                  <Info className="w-5 h-5 shrink-0 mt-0.5 opacity-80" />
                  <span><strong>Independent Service:</strong> This is an independent third-party travel service, NOT affiliated with, endorsed by, or sponsored by any airline listed on this page.</span>
                </p>
                <p className="flex items-start gap-2 text-xs opacity-80 border-t border-white/10 pt-4">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>By calling the number above, you consent to be connected with a live agent or an automated dialing system, and calls may be recorded or monitored for quality assurance.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Covered Airlines */}
        <section className="py-12 px-4 border-b border-white/5 bg-white/5 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8 text-white">Assistance available for:</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 text-center">
              {COVERED_AIRLINES.map((airline) => (
                <div key={airline} className="bg-white/10 border border-white/5 py-4 px-2 rounded-xl font-semibold text-slate-200 shadow-sm flex items-center justify-center tracking-wider uppercase text-xs">
                  {airline}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Value Props */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/10 space-y-4">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">24/7 Phone Support</h3>
                <p className="text-slate-400 leading-relaxed">Reach our agents anytime. Recommended hours for fastest service: Mon–Sun 8am–8pm EST.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/10 space-y-4">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Comprehensive Help</h3>
                <p className="text-slate-400 leading-relaxed">Get immediate help with new reservations, flight changes, and cancellations handled by phone.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/10 space-y-4">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">English-Language Support</h3>
                <p className="text-slate-400 leading-relaxed">Dedicated support in English for individual travelers based in the United States.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 border-t border-white/5 bg-white/5 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="text-3xl font-bold text-white">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px bg-white/10 -z-10"></div>
              
              <div className="space-y-4 relative z-10">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto shadow-[0_0_15px_rgba(59,130,246,0.5)] border-4 border-slate-900">
                  1
                </div>
                <h3 className="text-xl font-bold text-white">Call the Number</h3>
                <p className="text-slate-400">Dial our toll-free support line to get started immediately.</p>
              </div>
              
              <div className="space-y-4 relative z-10">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto shadow-[0_0_15px_rgba(59,130,246,0.5)] border-4 border-slate-900">
                  2
                </div>
                <h3 className="text-xl font-bold text-white">Speak to a Live Agent</h3>
                <p className="text-slate-400">Skip the hold time and connect with a representative.</p>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto shadow-[0_0_15px_rgba(59,130,246,0.5)] border-4 border-slate-900">
                  3
                </div>
                <h3 className="text-xl font-bold text-white">Get Your Booking Handled</h3>
                <p className="text-slate-400">Complete your new booking, change, or cancellation over the phone.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 border-t border-white/5">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-white text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-lg mb-2 text-white">Is this an airline's official website?</h4>
                <p className="text-slate-400">No. We are an independent, third-party travel service that assists individual travelers with new reservations, changes, and cancellations. We are not affiliated with or endorsed by any airline.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-lg mb-2 text-white">What should I have ready before calling?</h4>
                <p className="text-slate-400">If you are calling to change or cancel an existing flight, please have your confirmation number, ticket number, and passenger details ready. For new bookings, have your travel dates and passenger information available.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-lg mb-2 text-white">Are you a service for travel agencies?</h4>
                <p className="text-slate-400">No, our service is strictly intended for individual travelers booking or managing their own personal itineraries.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-lg mb-2 text-white">What languages do you support?</h4>
                <p className="text-slate-400">We currently provide support exclusively in English.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-lg mb-2 text-white">When can I call?</h4>
                <p className="text-slate-400">Our lines are open 24/7. However, we recommend calling between Monday and Sunday, 8:00 AM to 8:00 PM EST for the fastest service.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Sticky Mobile Call Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/80 backdrop-blur-xl border-t border-white/10 shadow-[0_-4px_25px_rgba(0,0,0,0.5)] md:hidden z-50">
        <a 
          href={`tel:${TRACKING_TEL}`}
          className="flex items-center justify-center gap-2 bg-gradient-to-br from-blue-500 to-blue-600 text-white w-full py-4 rounded-full font-black text-xl active:scale-[0.98] transition-transform shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)]"
        >
          <Phone className="w-6 h-6" />
          Tap to Call
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950/50 text-slate-400 py-12 px-4 text-sm border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <div className="grid md:grid-cols-2 gap-8 pb-8 border-b border-white/10">
            <div className="space-y-4" id="privacy">
              <h4 className="text-slate-200 font-bold text-base">Privacy Policy</h4>
              <p>We are committed to protecting your privacy. We only collect information necessary to assist with your travel request (such as your phone number, name, and booking details when provided over the phone).</p>
              <p>Your phone number and data are used strictly to connect you with an agent and handle your request. We do not sell your personal data without your explicit consent. To opt-out of future communications, please inform our agent during your call.</p>
            </div>
            <div className="space-y-4" id="terms">
              <h4 className="text-slate-200 font-bold text-base">Terms of Use</h4>
              <p>By using this site and calling our number, you agree to our terms of service. You understand that we are an independent travel assistance service and that your call may be routed to a licensed travel agency partner for fulfillment.</p>
              <p>Standard call and text rates from your carrier may apply. You consent to be connected with a live agent or an automated dialing system, and acknowledge that calls may be recorded for quality assurance.</p>
            </div>
          </div>

          <div className="space-y-4 text-[10px] opacity-60 leading-relaxed">
            <p>
              <strong>Disclaimer:</strong> This website is an independent third-party flight booking assistance service. We are not an airline, and we are not affiliated with, endorsed by, sponsored by, or associated with any airline mentioned on this page. All airline names (including Iberia, All Nippon Airways, Japan Airlines, British Airways, Virgin Atlantic, Korean Airlines, Eva Air, and Asiana Airlines) are trademarks or registered trademarks of their respective owners. Their use is for identification purposes only and does not imply any affiliation or endorsement.
            </p>
            <p>
              This is an advertisement. When you call the number provided, your call may be routed to a third-party licensed travel agency partner who will assist you with new reservations, changes, or cancellations.
            </p>
            <p>© {new Date().getFullYear()} Independent Flight Assistance. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
