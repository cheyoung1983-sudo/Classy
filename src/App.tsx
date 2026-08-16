import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TeamSection } from './components/TeamSection';
import { InsightsSection } from './components/InsightsSection';
import { FAQSection } from './components/FAQSection';
import { TrustImpactSection } from './components/TrustImpactSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ClientPortalModal } from './components/ClientPortalModal';
import { Phase1LoadoutModal } from './components/Phase1LoadoutModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TriageAIWidget } from './components/TriageAIWidget';
import { ScrollProgress } from './components/ScrollProgress';
import { CheckCircle2, XCircle, X } from 'lucide-react';

export const App: React.FC = () => {
  const [showEstimatorModal, setShowEstimatorModal] = useState(false);
  const [showClientPortal, setShowClientPortal] = useState(false);
  const [showLoadoutModal, setShowLoadoutModal] = useState(false);
  const [initialEstimatorService, setInitialEstimatorService] = useState<string | undefined>(undefined);
  const [contactInitialScope, setContactInitialScope] = useState<string>('');
  
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'canceled' | null>(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get('success')) {
      setPaymentStatus('success');
      // Clean up URL
      window.history.replaceState(null, '', window.location.pathname);
    }
    if (query.get('canceled')) {
      setPaymentStatus('canceled');
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForEstimate = (serviceId: string) => {
    setInitialEstimatorService(serviceId);
    setShowEstimatorModal(true);
  };

  const handleOpenContactWithScope = (summary: string) => {
    setShowEstimatorModal(false);
    setContactInitialScope(summary);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-white">
      <ScrollProgress />
      
      {/* Top Navbar */}
      <Navbar
        onOpenClientPortal={() => setShowClientPortal(true)}
        onOpenEstimator={() => {
          setInitialEstimatorService(undefined);
          setShowEstimatorModal(true);
        }}
        onOpenContact={scrollToContact}
        onOpenLoadoutModal={() => setShowLoadoutModal(true)}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenEstimator={() => {
            setInitialEstimatorService(undefined);
            setShowEstimatorModal(true);
          }}
          onOpenContact={scrollToContact}
          onOpenClientPortal={() => setShowClientPortal(true)}
          onOpenLoadoutModal={() => setShowLoadoutModal(true)}
        />

        {/* 2. Services / Capabilities */}
        <ServicesSection
          onSelectServiceForEstimate={handleSelectServiceForEstimate}
          onOpenContact={scrollToContact}
        />

        {/* 3. Interactive Repair Unit Economics Calculator Banner Section */}
        <section id="loadout" className="py-16 bg-slate-950 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectEstimator
              initialServiceId={initialEstimatorService}
              onOpenContactWithScope={handleOpenContactWithScope}
            />
          </div>
        </section>

        {/* 4. Portfolio & Case Studies */}
        <PortfolioSection onOpenContact={scrollToContact} />

        {/* 5. Team Leadership */}
        <TeamSection onOpenContact={scrollToContact} />

        {/* 6. Trust & Impact Metrics & Countdown */}
        <TrustImpactSection onOpenContact={scrollToContact} />

        {/* 7. Insights & Technical Notes */}
        <InsightsSection onOpenContact={scrollToContact} />

        {/* 8. FAQ & Knowledge Base */}
        <FAQSection onOpenContact={scrollToContact} />

        {/* 9. Contact & Mobile Lab Dispatch */}
        <ContactSection initialScopeSummary={contactInitialScope} />
      </main>

      {/* Footer */}
      <Footer
        onOpenEstimator={() => {
          setInitialEstimatorService(undefined);
          setShowEstimatorModal(true);
        }}
        onOpenClientPortal={() => setShowClientPortal(true)}
        onOpenContact={scrollToContact}
        onOpenLoadoutModal={() => setShowLoadoutModal(true)}
      />

      {/* Estimator Standalone Modal */}
      {showEstimatorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto">
            <ProjectEstimator
              initialServiceId={initialEstimatorService}
              onClose={() => setShowEstimatorModal(false)}
              onOpenContactWithScope={handleOpenContactWithScope}
            />
          </div>
        </div>
      )}

      {/* Client Portal Modal */}
      {showClientPortal && (
        <ClientPortalModal onClose={() => setShowClientPortal(false)} />
      )}

      {/* Phase 1 Loadout Modal */}
      {showLoadoutModal && (
        <Phase1LoadoutModal
          isOpen={showLoadoutModal}
          onClose={() => setShowLoadoutModal(false)}
        />
      )}

      {/* ElevenLabs Triage AI Widget */}
      <TriageAIWidget />

      {/* Payment Status Toast */}
      {paymentStatus && (
        <div className="fixed bottom-6 left-6 z-[99999] animate-fade-in-up">
          <div className={`p-4 rounded-xl shadow-2xl border flex items-start gap-3 max-w-sm ${
            paymentStatus === 'success' 
              ? 'bg-emerald-950/90 border-emerald-800 text-emerald-50' 
              : 'bg-red-950/90 border-red-800 text-red-50'
          } backdrop-blur-md`}>
            <div className="mt-0.5 shrink-0">
              {paymentStatus === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400" />
              )}
            </div>
            <div>
              <h4 className="font-bold text-sm">
                {paymentStatus === 'success' ? 'Payment Successful' : 'Payment Canceled'}
              </h4>
              <p className="text-xs mt-1 opacity-80">
                {paymentStatus === 'success' 
                  ? 'Your transaction has been securely processed. A receipt has been sent to your email.' 
                  : 'Your checkout session was canceled. No charges were made.'}
              </p>
            </div>
            <button 
              onClick={() => setPaymentStatus(null)}
              className="ml-auto p-1 rounded-md hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4 opacity-70" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
