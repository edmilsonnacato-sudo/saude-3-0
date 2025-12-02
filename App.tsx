import React, { useState, useEffect } from 'react';
import BookingWizard from './components/BookingWizard';
import AdminPanel from './components/AdminPanel';
import PatientPortal from './components/PatientPortal';
import AccessibilityControls from './components/AccessibilityControls';
import { Appointment } from './types';
import { ShieldCheck, Activity, Lock, X, Database, User } from 'lucide-react';
import { db, isCloudEnabled } from './db';

const App: React.FC = () => {
  const [view, setView] = useState<'wizard' | 'admin' | 'patient'>('wizard');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Login Modal State
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Load appointments
  const loadAppointments = async () => {
    setIsLoading(true);
    try {
      const data = await db.getAppointments();
      setAppointments(data);
    } catch (error) {
      console.error("Failed to load appointments", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleBookingComplete = async (newBookingData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    const newAppointment: Appointment = {
      ...newBookingData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };

    // Save to DB (Cloud or Local)
    await db.createAppointment(newAppointment);

    // Refresh list locally for immediate feedback
    setAppointments(prev => [newAppointment, ...prev]);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'SesaU@2025') {
      setView('admin');
      setIsLoginOpen(false);
      setPassword('');
      setLoginError(false);
      // Reload data when entering admin to ensure freshness from cloud
      loadAppointments();
    } else {
      setLoginError(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      {/* Global Page Background Image & Overlay */}
      <div className="fixed inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=2000"
          alt="Health Background"
          className="w-full h-full object-cover"
        />
        {/* Soft gradient overlay for a gentle background color */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-slate-50/90 to-teal-50/90 backdrop-blur-[2px]"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setView('wizard')}
          >
            {/* Health Image in Header */}
            <img
              src="https://cdn-icons-png.flaticon.com/512/3304/3304567.png"
              alt="Logo Saúde"
              className="w-10 h-10 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110"
            />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                SaúdeConecta
              </h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide">AGENDAMENTO INTELIGENTE</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            {view === 'wizard' ? (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary transition-all px-4 py-2 rounded-full hover:bg-slate-50 border border-transparent hover:border-slate-200"
                title="Acesso Administrativo"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Área Restrita</span>
              </button>
            ) : (
              <button
                onClick={() => setView('wizard')}
                className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors px-4 py-2"
              >
                ← Voltar ao Agendamento
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-8 px-4 sm:px-6 relative">
        {view === 'wizard' ? (
          <div className="animate-fade-in max-w-5xl mx-auto">
            {/* Hero Section with Specific Background */}
            <div className="relative rounded-3xl overflow-hidden mb-10 shadow-xl border border-slate-100 animate-slide-up group">
              {/* Hero Background Image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1631217868269-df7560c47770?q=80&w=2070&auto=format&fit=crop"
                  alt="Medical Banner"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                {/* Overlay adjusted for better visibility of the background image */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40 backdrop-blur-[1px]"></div>
              </div>

              {/* Text Content */}
              <div className="relative z-10 px-6 py-16 md:py-24 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight drop-shadow-sm">
                  Cuidar da sua saúde <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    nunca foi tão simples
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed font-semibold">
                  Agende consultas e exames em poucos cliques. Rápido, seguro e disponível 24 horas por dia.
                </p>
              </div>
            </div>

            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => setView('patient')}
                className="bg-white border-2 border-primary text-primary font-bold py-3 px-6 rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm flex items-center gap-2"
              >
                <User className="w-5 h-5" />
                Minhas Consultas
              </button>
            </div>

            <BookingWizard onComplete={handleBookingComplete} />
          </div>
        ) : view === 'patient' ? (
          <PatientPortal onBack={() => setView('wizard')} />
        ) : (
          <div className="animate-fade-in">
            <AdminPanel
              appointments={appointments}
              onBack={() => setView('wizard')}
              onRefresh={loadAppointments}
              isLoading={isLoading}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-slate-200 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
              <Activity className="w-4 h-4 text-slate-400" />
            </div>
            <span className="font-bold text-slate-700">SaúdeConecta</span>
          </div>
          <p className="text-slate-500 mb-4 text-sm">
            Excelência e tecnologia a favor da sua vida.
          </p>
          <div className="h-px w-16 bg-slate-200 mx-auto mb-4"></div>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} SaúdeConecta. Todos os direitos reservados.<br />
            Em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD).
          </p>

          <div className="mt-4 flex justify-center items-center gap-2 text-[10px] text-slate-400">
            <Database className="w-3 h-3" />
            <span>Status do Sistema: {isCloudEnabled ? 'Online (Nuvem)' : 'Local (Dispositivo)'}</span>
          </div>
        </div>
      </footer>

      {/* Admin Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsLoginOpen(false)}
          ></div>

          {/* Modal */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm relative z-10 animate-slide-up">
            <button
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6 pt-2">
              <div className="w-14 h-14 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Acesso Administrativo</h3>
              <p className="text-sm text-slate-500 mt-1">Digite a senha de administrador.</p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (loginError) setLoginError(false);
                  }}
                  placeholder="Senha"
                  className={`w-full p-3.5 bg-slate-50 border rounded-xl outline-none focus:ring-2 transition-all font-medium text-center
                      ${loginError
                      ? 'border-red-300 focus:ring-red-200 text-red-900 placeholder:text-red-300'
                      : 'border-slate-200 focus:ring-primary/20 focus:border-primary text-slate-800'}`}
                  autoFocus
                />
                {loginError && (
                  <p className="text-red-500 text-xs mt-2 font-medium text-center">Senha incorreta.</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-all transform active:scale-[0.98] shadow-lg shadow-slate-900/10"
              >
                Entrar no Painel
              </button>
            </form>
          </div>
        </div>
      )}

      <AccessibilityControls />
    </div>
  );
};

export default App;