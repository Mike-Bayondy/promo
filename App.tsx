
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import ChatRoom from './components/ChatRoom';
import AISearch from './components/AISearch';
import ProfilePage from './components/ProfilePage';
import SettingsPage from './components/SettingsPage';
import { Clock, ShieldAlert, ShieldCheck, Mail, Send, Loader2, CheckCircle2, MessageCircle, AlertCircle, Copy, Check, ExternalLink, User, GraduationCap, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const ADMIN_EMAIL = "bayondyedouard@gmail.com";
  const ADMIN_WHATSAPP = "50941781531"; 

  // Restauration de la session au démarrage
  useEffect(() => {
    const savedSession = localStorage.getItem('ns3_session_user');
    if (savedSession) {
      const email = savedSession.toLowerCase();
      setCurrentUserEmail(email);
      setIsAuthenticated(true);
      setCurrentPage('dashboard');
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isAuthenticated && currentUserEmail) {
      // Sauvegarde de la session
      localStorage.setItem('ns3_session_user', currentUserEmail);

      if (currentUserEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        setIsAdmin(true);
        setIsApproved(true);
      } else {
        const checkApproval = () => {
          const approvedEmails = JSON.parse(localStorage.getItem('ns3_approved_emails') || '[]');
          const status = approvedEmails.includes(currentUserEmail.toLowerCase());
          setIsApproved(status);
        };
        checkApproval();
        const interval = setInterval(checkApproval, 3000);
        return () => clearInterval(interval);
      }
    }
  }, [isAuthenticated, currentUserEmail]);

  const handleLogin = (email: string) => {
    const lowerEmail = email.toLowerCase();
    setCurrentUserEmail(lowerEmail);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    return true;
  };

  const handleLogout = () => {
    localStorage.removeItem('ns3_session_user');
    setIsAuthenticated(false);
    setIsAdmin(false);
    setIsApproved(false);
    setCurrentUserEmail('');
    setCurrentPage('home');
    setResendSuccess(false);
  };

  const handleManualNotify = async () => {
    setIsResending(true);
    const savedConfig = JSON.parse(localStorage.getItem('ns3_email_config') || '{"serviceId": "service_3gdwmlt", "templateId": "template_fmn7i1r", "publicKey": "ZKk3Fuv-u7wf8hsSZ"}');
    
    try {
      await emailjs.send(
        savedConfig.serviceId,
        savedConfig.templateId,
        {
          name: "Relance Élève",
          email: currentUserEmail,
          message: `L'élève (${currentUserEmail}) attend toujours sa validation sur PROMO AETERNUM.`
        },
        savedConfig.publicKey
      );
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 5000);
    } catch (err) {
      console.error("Erreur :", err);
    } finally {
      setIsResending(false);
    }
  };

  const copyId = () => {
    const id = btoa(currentUserEmail).substring(0, 8).toUpperCase();
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isHydrated) return null;

  const renderPage = () => {
    if (isAuthenticated && !isApproved && !isAdmin) {
      const requestId = btoa(currentUserEmail).substring(0, 8).toUpperCase();
      return (
        <div className="max-w-2xl mx-auto px-6 py-24 flex flex-col items-center text-center animate-in fade-in duration-700">
          <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-10 relative">
            <div className="absolute inset-0 bg-indigo-200 rounded-full animate-ping opacity-20"></div>
            <Clock className="w-10 h-10 text-indigo-600 relative" />
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-6 uppercase tracking-tighter">Validation en cours</h2>
          
          <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl mb-8 flex items-start gap-4 text-left">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
            <div>
              <p className="text-sm font-bold text-amber-900 uppercase tracking-tight">Vérification Mike Shield</p>
              <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                Votre accès doit être validé manuellement par l'administration. Votre ID de demande est prêt ci-dessous.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-100 p-8 rounded-[40px] shadow-xl shadow-gray-100 w-full mb-10">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">ID UNIQUE DE VALIDATION</p>
            <div className="flex items-center justify-center gap-4 bg-gray-50 p-6 rounded-3xl border border-dashed border-gray-200">
              <span className="text-3xl font-black text-gray-900 tracking-widest">{requestId}</span>
              <button onClick={copyId} className="p-3 bg-white rounded-xl shadow-sm text-gray-400 hover:text-indigo-600 transition-colors">
                {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <button onClick={handleManualNotify} disabled={isResending || resendSuccess} className={`flex items-center justify-center gap-3 py-5 rounded-[28px] text-[10px] font-black uppercase tracking-widest transition-all ${resendSuccess ? 'bg-emerald-500 text-white' : 'bg-[#1a1a1a] text-white hover:bg-indigo-600'}`}>
              {isResending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
              {resendSuccess ? 'Alerte Renvoyée' : 'Relancer l\'E-mail'}
            </button>
            <a href={`https://wa.me/${ADMIN_WHATSAPP}?text=Salut, je viens de m'inscrire sur PROMO AETERNUM. Peux-tu valider mon accès ? Mon ID est : ${requestId} (${currentUserEmail})`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 py-5 bg-emerald-500 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100">
              <MessageCircle className="w-4 h-4" /> Contacter via WhatsApp
            </a>
          </div>

          <button onClick={handleLogout} className="mt-12 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors">Déconnexion</button>
        </div>
      );
    }

    switch (currentPage) {
      case 'home': return <Hero onNavigate={() => setCurrentPage(isAuthenticated ? 'dashboard' : 'auth')} />;
      case 'auth': return <Auth onLogin={handleLogin} />;
      case 'dashboard': return <Dashboard isAdmin={isAdmin} onSecurityUpdate={refreshSecurityState} />;
      case 'chat': return <ChatRoom />;
      case 'ai-search': return <AISearch />;
      case 'profile': return <ProfilePage email={currentUserEmail} isAdmin={isAdmin} />;
      case 'settings': return <SettingsPage onLogout={handleLogout} />;
      default: return <Hero onNavigate={() => setCurrentPage('auth')} />;
    }
  };

  const refreshSecurityState = () => {
    const approvedEmails = JSON.parse(localStorage.getItem('ns3_approved_emails') || '[]');
    if (currentUserEmail && approvedEmails.includes(currentUserEmail.toLowerCase())) setIsApproved(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated} onLogout={handleLogout} isAdmin={isAdmin} currentUserEmail={currentUserEmail} />
      <main className="flex-grow pt-16">{renderPage()}</main>
      
      <footer className="py-16 border-t border-gray-100 flex flex-col items-center gap-10 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"></div>
        
        <div className="flex flex-col items-center group">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-2xl overflow-hidden relative z-10 ring-1 ring-gray-100 transform group-hover:scale-105 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=200&auto=format&fit=crop" 
                alt="Edouard Mike B" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Edouard+Mike+B&background=6366f1&color=fff&size=200";
                }}
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg border-2 border-white z-20">
              <ShieldCheck className="w-3 h-3" />
            </div>
          </div>
          
          <div className="text-center space-y-1">
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Edouard Mike B</h3>
            <div className="flex items-center justify-center gap-2">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] bg-indigo-50 px-3 py-1 rounded-full">Founder & Developer</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
            <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.5em]">PROMO AETERNUM &copy; 2026</p>
            <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
          </div>
          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] italic flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Designed for Excellence
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
