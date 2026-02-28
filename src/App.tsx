import React, { useState, useEffect } from 'react';
import { 
  Anchor, 
  Calendar, 
  Ticket as TicketIcon, 
  User, 
  Home as HomeIcon, 
  ChevronRight, 
  ChevronLeft, 
  MapPin, 
  Clock, 
  Users, 
  CheckCircle2, 
  QrCode, 
  Info, 
  Bell, 
  Settings, 
  HelpCircle, 
  LogOut,
  Star,
  ArrowRightLeft,
  Navigation,
  ShieldCheck,
  Camera,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ORIGIN_PIERS, DESTINATION_PIERS, TIME_SLOTS, Pier, Ticket } from './types';

// --- Components ---

const Header = ({ title, onBack, rightIcon: RightIcon, onRightClick }: { title: string, onBack?: () => void, rightIcon?: any, onRightClick?: () => void }) => (
  <header className="sticky top-0 z-40 bg-premium-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-black/5">
    <div className="w-10">
      {onBack && (
        <button onClick={onBack} className="p-2 -ml-2 active:scale-90 transition-transform">
          <ChevronLeft className="w-6 h-6 text-navy" />
        </button>
      )}
    </div>
    <h1 className="text-lg font-bold text-navy tracking-tight">{title}</h1>
    <div className="w-10 flex justify-end">
      {RightIcon && (
        <button onClick={onRightClick} className="p-2 -mr-2 active:scale-90 transition-transform">
          <RightIcon className="w-5 h-5 text-navy" />
        </button>
      )}
    </div>
  </header>
);

const TabBar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: HomeIcon, label: 'Início' },
    { id: 'reserve', icon: Calendar, label: 'Reservar' },
    { id: 'tickets', icon: TicketIcon, label: 'Bilhetes' },
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 px-6 pt-3 pb-8 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === tab.id ? 'text-vibrant-blue' : 'text-navy/40'}`}
        >
          <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? 'fill-vibrant-blue/10' : ''}`} />
          <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

// --- Screens ---

const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  const slides = [
    {
      title: "Pé na areia, sem trânsito.",
      desc: "A forma mais rápida e premium de chegar à praia da Barra.",
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Reserve seu horário e embarque com conforto.",
      desc: "Escolha o melhor momento para sua travessia e evite filas.",
      img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "QR de acesso + check-in no píer = fila organizada.",
      desc: "Tecnologia a favor do seu lazer. Embarque simples e rápido.",
      img: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=800",
    }
  ];

  return (
    <div className="fixed inset-0 bg-navy z-[60] flex flex-col">
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="absolute inset-0 flex flex-col"
          >
            <img 
              src={slides[step].img} 
              className="w-full h-full object-cover opacity-60" 
              alt="Onboarding"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-10 space-y-4">
              <h2 className="text-4xl font-bold text-white leading-tight">{slides[step].title}</h2>
              <p className="text-white/70 text-lg">{slides[step].desc}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="p-10 bg-navy space-y-8">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all ${i === step ? 'w-8 bg-vibrant-blue' : 'w-2 bg-white/20'}`} />
          ))}
        </div>
        
        <button 
          onClick={() => step < 2 ? setStep(step + 1) : onComplete()}
          className="btn-primary w-full bg-vibrant-blue hover:bg-vibrant-blue/90"
        >
          {step === 2 ? 'Começar' : 'Próximo'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const Login = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="fixed inset-0 bg-premium-white z-[55] flex flex-col p-8 pt-20">
      <div className="space-y-2 mb-12">
        <h2 className="text-3xl font-bold text-navy">Bem-vindo ao Barra Express</h2>
        <p className="text-navy/60">Entre para gerenciar suas reservas e bilhetes.</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase text-navy/40 ml-1">Nome Completo</label>
          <input type="text" placeholder="Seu nome" className="w-full p-4 rounded-2xl bg-white border border-black/5 focus:outline-none focus:border-vibrant-blue/30" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase text-navy/40 ml-1">Telefone</label>
          <input type="tel" placeholder="(21) 99999-9999" className="w-full p-4 rounded-2xl bg-white border border-black/5 focus:outline-none focus:border-vibrant-blue/30" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase text-navy/40 ml-1">E-mail</label>
          <input type="email" placeholder="seu@email.com" className="w-full p-4 rounded-2xl bg-white border border-black/5 focus:outline-none focus:border-vibrant-blue/30" />
        </div>
      </div>

      <div className="mt-12 space-y-4">
        <button onClick={onLogin} className="btn-primary w-full">Entrar</button>
        <button onClick={onLogin} className="btn-secondary w-full">Continuar como visitante</button>
      </div>
    </div>
  );
};

const Home = ({ onReserve, onTickets, onCheckIn, onHowToGetToPier, onRules, onRoundTrip }: { onReserve: () => void, onTickets: () => void, onCheckIn: () => void, onHowToGetToPier: () => void, onRules: () => void, onRoundTrip: () => void, key?: string }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-8 pb-32">
      <div className="space-y-1">
        <h2 className="text-3xl font-bold text-navy">Barra Express Marítimo</h2>
        <p className="text-navy/60">Acesso direto às praias da Barra</p>
      </div>

      <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-emerald-700 font-medium text-sm">Operação: Normal ✅</span>
      </div>

      <div className="card-premium bg-navy text-white space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Anchor className="w-24 h-24" />
        </div>
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Próxima Saída</span>
          <h3 className="text-xl font-bold">Parque Olímpico</h3>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-vibrant-blue" />
            <span className="font-bold">14:00</span>
          </div>
          <span className="text-xs text-white/60">Vagas: 12</span>
        </div>
        <button onClick={onReserve} className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-colors">Reservar Agora</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={onReserve} className="card-premium flex flex-col gap-4 items-start active:scale-95 transition-transform">
          <div className="p-3 bg-vibrant-blue/10 rounded-xl">
            <Calendar className="w-6 h-6 text-vibrant-blue" />
          </div>
          <span className="font-bold text-navy">Reservar Viagem</span>
        </button>
        <button onClick={onTickets} className="card-premium flex flex-col gap-4 items-start active:scale-95 transition-transform">
          <div className="p-3 bg-gold/10 rounded-xl">
            <TicketIcon className="w-6 h-6 text-gold" />
          </div>
          <span className="font-bold text-navy">Meus Bilhetes</span>
        </button>
      </div>

      <button onClick={onCheckIn} className="card-premium w-full flex items-center justify-between active:scale-95 transition-transform group">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-navy/5 rounded-xl group-hover:bg-navy group-hover:text-white transition-colors">
            <QrCode className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-navy">Check-in / Embarque</h4>
            <p className="text-xs text-navy/40">Valide seu acesso no píer</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-navy/20" />
      </button>

      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-widest text-navy/40">Atalhos</h4>
        <div className="space-y-2">
          {[
            { icon: ArrowRightLeft, label: "Ida e volta", action: onRoundTrip },
            { icon: Navigation, label: "Como chegar ao píer", action: onHowToGetToPier },
            { icon: ShieldCheck, label: "Regras de embarque", action: onRules }
          ].map((item, i) => (
            <button 
              key={i} 
              onClick={item.action}
              className="w-full p-4 bg-white rounded-2xl flex items-center justify-between border border-black/5 active:bg-premium-white transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-navy/60" />
                <span className="font-medium text-navy">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-navy/20" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Reserve = ({ onComplete }: { onComplete: (ticket: Ticket) => void, key?: string }) => {
  const [step, setStep] = useState(1);
  const [origin, setOrigin] = useState<Pier | null>(null);
  const [destination, setDestination] = useState<Pier | null>(null);
  const [date, setDate] = useState('Hoje');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [accessType, setAccessType] = useState<'mensalista' | 'avulso'>('avulso');

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleConfirm = () => {
    const newTicket: Ticket = {
      id: Math.random().toString(36).substr(2, 9),
      code: `BX-${Math.floor(1000 + Math.random() * 9000)}`,
      origin: origin?.name || '',
      destination: destination?.name || '',
      date,
      time,
      passengers,
      type: accessType,
      status: 'confirmado'
    };
    onComplete(newTicket);
  };

  return (
    <div className="min-h-screen pb-32">
      <Header title="Reservar Viagem" onBack={step > 1 ? prevStep : undefined} />
      
      <div className="p-6">
        {/* Stepper Indicator */}
        <div className="flex justify-between mb-8 px-2">
          {[1, 2, 3, 4, 5, 6, 7].map((s) => (
            <div key={s} className={`h-1 flex-1 mx-0.5 rounded-full transition-all ${s <= step ? 'bg-vibrant-blue' : 'bg-navy/10'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Onde você está?</h3>
                <p className="text-navy/60">Escolha o píer de origem na Barra Olímpica.</p>
              </div>
              <div className="space-y-3">
                {ORIGIN_PIERS.map((pier) => (
                  <button 
                    key={pier.id} 
                    onClick={() => { setOrigin(pier); nextStep(); }}
                    className={`w-full p-5 rounded-2xl flex items-center justify-between border transition-all ${origin?.id === pier.id ? 'bg-navy text-white border-navy' : 'bg-white border-black/5'}`}
                  >
                    <div className="flex items-center gap-4">
                      <MapPin className={`w-5 h-5 ${origin?.id === pier.id ? 'text-vibrant-blue' : 'text-navy/20'}`} />
                      <span className="font-bold">{pier.name}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-20" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Para onde vamos?</h3>
                <p className="text-navy/60">Escolha seu destino na Praia da Barra.</p>
              </div>
              <div className="space-y-3">
                {DESTINATION_PIERS.map((pier) => (
                  <button 
                    key={pier.id} 
                    onClick={() => { setDestination(pier); nextStep(); }}
                    className={`w-full p-5 rounded-2xl flex items-center justify-between border transition-all ${destination?.id === pier.id ? 'bg-navy text-white border-navy' : 'bg-white border-black/5'}`}
                  >
                    <div className="flex items-center gap-4">
                      <Navigation className={`w-5 h-5 ${destination?.id === pier.id ? 'text-vibrant-blue' : 'text-navy/20'}`} />
                      <span className="font-bold">{pier.name}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-20" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Quando você vai?</h3>
                <p className="text-navy/60">Selecione o dia da sua viagem.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {['Hoje', 'Amanhã'].map((d) => (
                  <button 
                    key={d} 
                    onClick={() => { setDate(d); nextStep(); }}
                    className={`p-6 rounded-2xl border flex flex-col items-center gap-2 transition-all ${date === d ? 'bg-navy text-white border-navy' : 'bg-white border-black/5'}`}
                  >
                    <Calendar className="w-6 h-6 mb-2" />
                    <span className="font-bold">{d}</span>
                  </button>
                ))}
              </div>
              <button className="w-full p-5 rounded-2xl border border-black/5 bg-white text-navy/40 font-bold flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Selecionar outra data
              </button>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Qual o melhor horário?</h3>
                <p className="text-navy/60">Tempo estimado: 22 min</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {TIME_SLOTS.map((t) => (
                  <button 
                    key={t} 
                    onClick={() => { setTime(t); nextStep(); }}
                    className={`p-4 rounded-xl border flex flex-col items-center gap-1 transition-all ${time === t ? 'bg-vibrant-blue text-white border-vibrant-blue' : 'bg-white border-black/5'}`}
                  >
                    <span className="font-bold text-lg">{t}</span>
                    <span className={`text-[9px] font-bold uppercase ${time === t ? 'text-white/60' : 'text-navy/30'}`}>24 Vagas</span>
                    {t === '10:00' || t === '11:00' ? (
                      <span className="bg-gold/20 text-gold text-[8px] font-bold px-1.5 py-0.5 rounded-full mt-1">PICO</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Quantos passageiros?</h3>
                <p className="text-navy/60">Máximo de 4 pessoas por reserva.</p>
              </div>
              <div className="flex items-center justify-center gap-8 py-10">
                <button onClick={() => setPassengers(Math.max(1, passengers - 1))} className="w-16 h-16 rounded-full bg-white border border-black/5 flex items-center justify-center text-3xl font-light text-navy active:scale-90 transition-transform">-</button>
                <div className="flex flex-col items-center">
                  <span className="text-6xl font-bold text-navy">{passengers}</span>
                  <span className="text-xs font-bold uppercase text-navy/40">Pessoas</span>
                </div>
                <button onClick={() => setPassengers(Math.min(4, passengers + 1))} className="w-16 h-16 rounded-full bg-white border border-black/5 flex items-center justify-center text-3xl font-light text-navy active:scale-90 transition-transform">+</button>
              </div>
              <button onClick={nextStep} className="btn-primary w-full">Continuar</button>
            </motion.div>
          )}

          {step === 6 && (
            <motion.div key="s6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Tipo de Acesso</h3>
                <p className="text-navy/60">Como você deseja realizar o pagamento?</p>
              </div>
              <div className="space-y-4">
                <button 
                  onClick={() => { setAccessType('mensalista'); nextStep(); }}
                  className={`w-full p-6 rounded-3xl border text-left transition-all ${accessType === 'mensalista' ? 'border-vibrant-blue bg-vibrant-blue/5' : 'border-black/5 bg-white'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-vibrant-blue/10 rounded-lg">
                      <Star className="w-5 h-5 text-vibrant-blue" />
                    </div>
                    {accessType === 'mensalista' && <CheckCircle2 className="w-6 h-6 text-vibrant-blue" />}
                  </div>
                  <h4 className="font-bold text-navy text-lg">Mensalista (Condomínio)</h4>
                  <p className="text-sm text-navy/60">Incluído no seu plano. Confirmação imediata.</p>
                </button>

                <button 
                  onClick={() => { setAccessType('avulso'); nextStep(); }}
                  className={`w-full p-6 rounded-3xl border text-left transition-all ${accessType === 'avulso' ? 'border-navy bg-navy/5' : 'border-black/5 bg-white'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-navy/10 rounded-lg">
                      <TicketIcon className="w-5 h-5 text-navy" />
                    </div>
                    {accessType === 'avulso' && <CheckCircle2 className="w-6 h-6 text-navy" />}
                  </div>
                  <h4 className="font-bold text-navy text-lg">Avulso</h4>
                  <p className="text-sm text-navy/60">Valor por viagem: a partir de R$ 39,00. Pague no app.</p>
                </button>
              </div>
            </motion.div>
          )}

          {step === 7 && (
            <motion.div key="s7" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-navy">Confirmar Reserva</h3>
                <p className="text-navy/60">Confira os detalhes antes de finalizar.</p>
              </div>
              
              <div className="card-premium space-y-4">
                <div className="flex justify-between items-start pb-4 border-b border-black/5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-navy/40">Rota</span>
                    <div className="flex items-center gap-2 font-bold text-navy">
                      <span>{origin?.name}</span>
                      <ArrowRightLeft className="w-3 h-3 text-vibrant-blue" />
                      <span>{destination?.name}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-navy/40">Data e Hora</span>
                    <p className="font-bold text-navy">{date}, {time}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-navy/40">Passageiros</span>
                    <p className="font-bold text-navy">{passengers} {passengers > 1 ? 'Pessoas' : 'Pessoa'}</p>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <span className="text-xs font-bold text-navy/60">Ganhe +40 pontos</span>
                  </div>
                  <span className="text-sm font-bold text-navy uppercase">{accessType}</span>
                </div>
              </div>

              <div className="p-4 bg-vibrant-blue/10 rounded-2xl flex items-start gap-3">
                <Info className="w-5 h-5 text-vibrant-blue shrink-0 mt-0.5" />
                <p className="text-xs text-vibrant-blue font-medium leading-relaxed">
                  Ao confirmar, você concorda com as regras de embarque. Chegue ao píer com 15 minutos de antecedência.
                </p>
              </div>

              <button onClick={handleConfirm} className="btn-primary w-full mt-4">CONFIRMAR RESERVA</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const SuccessScreen = ({ ticket, onDone }: { ticket: Ticket, onDone: () => void }) => {
  return (
    <div className="fixed inset-0 bg-premium-white z-[70] flex flex-col p-8 pt-20 overflow-y-auto">
      <div className="flex flex-col items-center text-center space-y-4 mb-8">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-bold text-navy">Reserva Confirmada!</h2>
        <p className="text-navy/60">Seu bilhete já está disponível para embarque.</p>
      </div>

      <div className="card-premium bg-white border-2 border-dashed border-navy/10 flex flex-col items-center p-8 space-y-6">
        <div className="p-4 bg-premium-white rounded-2xl">
          <QrCode className="w-48 h-48 text-navy" />
        </div>
        <div className="text-center space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Código do Bilhete</span>
          <p className="text-2xl font-bold text-navy tracking-widest">{ticket.code}</p>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <button onClick={onDone} className="btn-primary w-full">Ver Bilhete</button>
        <button onClick={onDone} className="btn-secondary w-full">Adicionar ao calendário</button>
      </div>
    </div>
  );
};

const Tickets = ({ tickets, onSelect, onBack }: { tickets: Ticket[], onSelect: (t: Ticket) => void, onBack: () => void, key?: string }) => {
  const [activeTab, setActiveTab] = useState('Ativos');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-32">
      <Header title="Meus Bilhetes" onBack={onBack} />
      
      <div className="p-6 space-y-6">
        <div className="flex bg-navy/5 p-1 rounded-2xl">
          {['Ativos', 'Agendados', 'Histórico'].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${activeTab === tab ? 'bg-white text-navy shadow-sm' : 'text-navy/40'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {tickets.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <div className="w-16 h-16 bg-navy/5 rounded-full flex items-center justify-center mx-auto">
                <TicketIcon className="w-8 h-8 text-navy/20" />
              </div>
              <p className="text-navy/40 font-medium">Você ainda não tem bilhetes {activeTab.toLowerCase()}.</p>
            </div>
          ) : (
            tickets.map((ticket) => (
              <button 
                key={ticket.id} 
                onClick={() => onSelect(ticket)}
                className="card-premium w-full text-left p-0 overflow-hidden active:scale-[0.98] transition-transform"
              >
                <div className="p-5 flex justify-between items-start">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-navy text-white px-2 py-0.5 rounded-full">{ticket.code}</span>
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full uppercase">{ticket.status}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-bold text-navy">
                        <span>{ticket.origin}</span>
                        <ArrowRightLeft className="w-3 h-3 text-vibrant-blue" />
                        <span>{ticket.destination}</span>
                      </div>
                      <p className="text-xs text-navy/40 font-medium">{ticket.date} às {ticket.time}</p>
                    </div>
                  </div>
                  <div className="p-3 bg-premium-white rounded-xl">
                    <QrCode className="w-8 h-8 text-navy" />
                  </div>
                </div>
                <div className="bg-navy/5 px-5 py-3 flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase text-navy/40">{ticket.type}</span>
                  <span className="text-[10px] font-bold text-vibrant-blue uppercase">Ver detalhes</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};

const TicketDetail = ({ ticket, onBack }: { ticket: Ticket, onBack: () => void }) => {
  return (
    <div className="fixed inset-0 bg-premium-white z-[80] flex flex-col overflow-y-auto">
      <Header title="Detalhes do Bilhete" onBack={onBack} />
      
      <div className="p-6 space-y-6 pb-20">
        <div className="card-premium flex flex-col items-center p-8 space-y-6">
          <div className="p-4 bg-premium-white rounded-2xl">
            <QrCode className="w-56 h-56 text-navy" />
          </div>
          <button className="text-vibrant-blue text-sm font-bold flex items-center gap-2">
            <Star className="w-4 h-4 fill-vibrant-blue" />
            Aumentar brilho da tela
          </button>
          
          <div className="w-full pt-6 border-t border-black/5 space-y-4">
            <div className="flex justify-between">
              <span className="text-xs text-navy/40 font-bold uppercase">Código</span>
              <span className="text-sm font-bold text-navy">{ticket.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-navy/40 font-bold uppercase">Status</span>
              <span className="text-sm font-bold text-emerald-500 uppercase">{ticket.status}</span>
            </div>
          </div>
        </div>

        <div className="card-premium space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-navy/40">Informações de Viagem</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-navy" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-navy/40">Origem</p>
                <p className="font-bold text-navy">{ticket.origin}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-vibrant-blue/5 flex items-center justify-center shrink-0">
                <Navigation className="w-4 h-4 text-vibrant-blue" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-navy/40">Destino</p>
                <p className="font-bold text-navy">{ticket.destination}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-navy" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-navy/40">Horário</p>
                  <p className="font-bold text-navy">{ticket.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-navy" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-navy/40">Passageiros</p>
                  <p className="font-bold text-navy">{ticket.passengers}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card-premium space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-navy/40">Regras Rápidas</h4>
          <ul className="space-y-3">
            {[
              "Chegue 15 min antes do horário",
              "Tolerância máxima de 10 min",
              "Check-in obrigatório no píer",
              "Apresente este QR code ao embarcar"
            ].map((rule, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-navy/60 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-vibrant-blue" />
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <button className="w-full py-4 text-red-500 font-bold text-sm">Cancelar Reserva</button>
      </div>
    </div>
  );
};

const CheckIn = ({ tickets, onBack }: { tickets: Ticket[], onBack: () => void }) => {
  const [step, setStep] = useState(1);
  const [pierName, setPierName] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showScanner, setShowScanner] = useState(false);

  const simulateScan = () => {
    setShowScanner(true);
    setTimeout(() => {
      setShowScanner(false);
      setPierName('Parque Olímpico');
      setStep(2);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-premium-white pb-32">
      <Header title="Check-in e Embarque" onBack={onBack} />
      
      <div className="p-6 space-y-8">
        {/* Step 1: Pier Check-in */}
        <div className={`space-y-4 transition-opacity ${step < 1 ? 'opacity-40' : 'opacity-100'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-navy text-white' : 'bg-navy/10 text-navy/40'}`}>1</div>
            <h3 className="font-bold text-navy">Check-in no Píer</h3>
          </div>
          
          {pierName ? (
            <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                <div>
                  <p className="text-[10px] font-bold uppercase text-emerald-600/60">Localização Confirmada</p>
                  <p className="font-bold text-emerald-700">Píer: {pierName}</p>
                </div>
              </div>
              <button onClick={() => { setPierName(''); setStep(1); }} className="text-xs font-bold text-emerald-600 uppercase">Alterar</button>
            </div>
          ) : (
            <button onClick={simulateScan} className="btn-primary w-full py-6">
              <Camera className="w-6 h-6" />
              Escanear QR do Píer
            </button>
          )}
        </div>

        {/* Step 2: Validate Ticket */}
        <div className={`space-y-4 transition-all ${step < 2 ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-navy text-white' : 'bg-navy/10 text-navy/40'}`}>2</div>
            <h3 className="font-bold text-navy">Validar Bilhete</h3>
          </div>

          {selectedTicket ? (
            <div className="card-premium p-5 flex items-center justify-between border-vibrant-blue bg-vibrant-blue/5">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-vibrant-blue/10 rounded-lg">
                  <TicketIcon className="w-5 h-5 text-vibrant-blue" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-vibrant-blue/60">Bilhete Selecionado</p>
                  <p className="font-bold text-navy">{selectedTicket.code} - {selectedTicket.time}</p>
                </div>
              </div>
              <button onClick={() => setStep(3)} className="btn-primary py-2 px-4 text-xs">Validar</button>
            </div>
          ) : (
            <button onClick={() => {/* Open ticket list */}} className="btn-secondary w-full py-6">
              Selecionar bilhete
            </button>
          )}
          
          {/* Mock ticket selection if tickets exist */}
          {!selectedTicket && tickets.length > 0 && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase text-navy/40 ml-1">Bilhetes Disponíveis</p>
              {tickets.map(t => (
                <button key={t.id} onClick={() => setSelectedTicket(t)} className="w-full p-4 bg-white rounded-2xl border border-black/5 text-left flex justify-between items-center">
                  <span className="font-bold text-navy">{t.code} ({t.time})</span>
                  <ChevronRight className="w-4 h-4 text-navy/20" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Step 3: Queue and Boarding */}
        <div className={`space-y-4 transition-all ${step < 3 ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-navy text-white' : 'bg-navy/10 text-navy/40'}`}>3</div>
            <h3 className="font-bold text-navy">Fila e Embarque</h3>
          </div>

          <div className="card-premium grid grid-cols-2 gap-4 p-6">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase text-navy/40">Sua Posição</p>
              <p className="text-3xl font-bold text-navy">#12</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase text-navy/40">Embarque em</p>
              <p className="text-3xl font-bold text-vibrant-blue">10 min</p>
            </div>
            <div className="col-span-2 pt-4 border-t border-black/5">
              <p className="text-[10px] font-bold uppercase text-navy/40">Área de Embarque</p>
              <p className="font-bold text-navy">Portão A - Setor Premium</p>
            </div>
          </div>

          <button className="btn-secondary w-full">Ver instruções do píer</button>
          
          <div className="p-4 bg-gold/10 rounded-2xl flex items-start gap-3 border border-gold/20">
            <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <p className="text-xs text-navy/70 font-medium leading-relaxed">
              Fique atento aos avisos sonoros. Sem check-in realizado no píer, sua reserva expira automaticamente.
            </p>
          </div>
        </div>
      </div>

      {/* Scanner Simulation Overlay */}
      <AnimatePresence>
        {showScanner && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy z-[90] flex flex-col items-center justify-center p-10 text-center space-y-8"
          >
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 border-2 border-vibrant-blue rounded-3xl" />
              <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-vibrant-blue shadow-[0_0_15px_rgba(0,116,217,0.8)]"
              />
              <QrCode className="absolute inset-0 m-auto w-32 h-32 text-white/20" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Escaneando QR do Píer...</h3>
              <p className="text-white/40">Aponte a câmera para o código físico no terminal.</p>
            </div>
            <button onClick={() => setShowScanner(false)} className="text-white/60 font-bold uppercase text-xs tracking-widest">Cancelar</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const HowToGetToPier = ({ onBack }: { onBack: () => void }) => {
  const [isNavigating, setIsNavigating] = useState(false);

  const startNavigation = () => {
    setIsNavigating(true);
    setTimeout(() => setIsNavigating(false), 5000);
  };

  return (
    <div className="fixed inset-0 bg-premium-white z-[85] flex flex-col overflow-y-auto">
      <Header title="Como chegar ao píer" onBack={onBack} />
      
      <div className="p-6 space-y-6 pb-20">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-navy">Como chegar ao píer</h2>
          <p className="text-navy/60 text-sm">Transporte rápido até o embarque</p>
        </div>

        {/* Mini Map Prototype */}
        <div className="card-premium p-0 overflow-hidden relative h-64 bg-slate-100 border-2 border-navy/5">
          <div className="absolute inset-0 opacity-20">
            {/* Simple grid pattern for map feel */}
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#001F3F 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>
          
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
            {/* Trajeto Line */}
            <motion.path
              d="M 50 250 Q 150 200 200 150 T 350 50"
              fill="none"
              stroke="#0074D9"
              strokeWidth="4"
              strokeDasharray="10,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isNavigating ? 1 : 0.8 }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
            
            {/* Start Point: Ilha Pura */}
            <circle cx="50" cy="250" r="6" fill="#001F3F" />
            <text x="60" y="265" className="text-[10px] font-bold fill-navy">Ilha Pura</text>
            
            {/* End Point: Píer Parque Olímpico */}
            <circle cx="350" cy="50" r="6" fill="#D4AF37" />
            <text x="260" y="45" className="text-[10px] font-bold fill-navy">Píer Parque Olímpico</text>

            {/* Moving Dot during navigation */}
            {isNavigating && (
              <motion.circle
                r="5"
                fill="#0074D9"
                initial={{ offsetDistance: "0%" }}
                animate={{ offsetDistance: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                style={{ offsetPath: "path('M 50 250 Q 150 200 200 150 T 350 50')" }}
              />
            )}
          </svg>

          <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-black/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-vibrant-blue animate-pulse" />
              <span className="text-[10px] font-bold text-navy uppercase">Sua Localização</span>
            </div>
            <span className="text-[10px] font-bold text-navy/40">850m de distância</span>
          </div>
        </div>

        {/* Partner Transport Card */}
        <div className="card-premium space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-vibrant-blue/10 rounded-lg">
              <Navigation className="w-5 h-5 text-vibrant-blue" />
            </div>
            <h3 className="font-bold text-navy">Transporte até o píer</h3>
          </div>
          
          <p className="text-sm text-navy/60 leading-relaxed">
            Para facilitar o embarque, o Barra Express possui transporte parceiro que leva moradores do condomínio até o píer com rapidez e conforto.
          </p>

          <div className="space-y-3 pt-2">
            {[
              { icon: Camera, label: "Carrinho elétrico do condomínio", time: "3 a 5 min" },
              { icon: Users, label: "Mini van compartilhada", time: "5 a 8 min" },
              { icon: Navigation, label: "Caminhada", time: "10 a 15 min" }
            ].map((opt, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-premium-white rounded-xl border border-black/5">
                <div className="flex items-center gap-3">
                  <opt.icon className="w-4 h-4 text-navy/40" />
                  <span className="text-xs font-bold text-navy">{opt.label}</span>
                </div>
                <span className="text-[10px] font-bold text-vibrant-blue uppercase">{opt.time}</span>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={startNavigation}
          className="btn-primary w-full py-5 text-lg shadow-xl shadow-vibrant-blue/20 bg-vibrant-blue hover:bg-vibrant-blue/90"
        >
          {isNavigating ? 'NAVEGANDO...' : 'VER ROTA NO MAPA'}
        </button>

        {/* Extra Info */}
        <div className="p-5 bg-gold/5 rounded-3xl border border-gold/10 space-y-2">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Dica Barra Express</h4>
          </div>
          <p className="text-sm text-navy/70 font-medium">
            Chegue ao píer com 10 minutos de antecedência para um embarque tranquilo e organizado.
          </p>
        </div>
      </div>
    </div>
  );
};

const BoardingRules = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="fixed inset-0 bg-premium-white z-[85] flex flex-col overflow-y-auto">
      <Header title="Regras de Embarque" onBack={onBack} />
      <div className="p-6 space-y-6 pb-20">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-navy">Regras do Serviço</h2>
          <p className="text-navy/60 text-sm">Diretrizes para uma viagem segura</p>
        </div>
        <div className="space-y-4">
          {[
            { t: "Cancelamento", d: "Reservas podem ser canceladas até 30 minutos antes sem custo." },
            { t: "Tolerância", d: "O barco aguarda no máximo 10 minutos após o horário previsto." },
            { t: "Segurança", d: "É obrigatório o uso de colete salva-vidas durante toda a travessia." },
            { t: "Animais", d: "Permitido apenas animais de pequeno porte em caixas de transporte." },
            { t: "Check-in", d: "O check-in no píer é obrigatório para garantir sua vaga na fila." },
            { t: "Bagagem", d: "Permitido apenas bagagem de mão e itens de praia (cadeiras, guarda-sol)." }
          ].map((r, i) => (
            <div key={i} className="card-premium space-y-2">
              <h4 className="font-bold text-navy">{r.t}</h4>
              <p className="text-sm text-navy/60 leading-relaxed">{r.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Profile = ({ onBack }: { onBack: () => void, key?: string }) => {
  const [showDetail, setShowDetail] = useState<string | null>(null);

  const menuItems = [
    { id: 'notif', icon: Bell, label: 'Notificações', desc: 'Alertas de embarque e promoções' },
    { id: 'data', icon: User, label: 'Meus Dados', desc: 'Informações da sua conta' },
    { id: 'favs', icon: Star, label: 'Píeres Favoritos', desc: 'Seus terminais mais usados' },
    { id: 'rules', icon: ShieldCheck, label: 'Regras do Serviço', desc: 'Termos e condições de uso' },
    { id: 'help', icon: HelpCircle, label: 'Ajuda e Suporte', desc: 'FAQ e contato direto' },
    { id: 'settings', icon: Settings, label: 'Configurações', desc: 'Tema e privacidade' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen pb-32">
      <Header title="Meu Perfil" onBack={onBack} />
      
      <div className="p-6 space-y-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-navy flex items-center justify-center text-white text-3xl font-bold">LF</div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-navy">Luiz Felipe</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold bg-gold/20 text-gold px-2 py-0.5 rounded-full uppercase">Mensalista</span>
              <span className="text-[10px] font-bold text-navy/40 uppercase">Cond. Ilha Pura</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="card-premium p-4 flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-navy">1.240</span>
            <span className="text-[10px] font-bold uppercase text-navy/40">Pontos</span>
          </div>
          <div className="card-premium p-4 flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-navy">12</span>
            <span className="text-[10px] font-bold uppercase text-navy/40">Viagens</span>
          </div>
        </div>

        <div className="space-y-2">
          {menuItems.map((item) => (
            <button 
              key={item.id} 
              onClick={() => setShowDetail(item.id)}
              className="w-full p-5 bg-white rounded-2xl flex items-center justify-between border border-black/5 active:bg-premium-white transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-navy/5 rounded-xl">
                  <item.icon className="w-5 h-5 text-navy/60" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-navy">{item.label}</p>
                  <p className="text-[10px] text-navy/40 font-medium">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-navy/20" />
            </button>
          ))}
        </div>

        <button className="w-full p-5 flex items-center justify-center gap-2 text-red-500 font-bold">
          <LogOut className="w-5 h-5" />
          Sair da Conta
        </button>
      </div>

      {/* Profile Detail Screens */}
      <AnimatePresence>
        {showDetail && (
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-premium-white z-[100] flex flex-col"
          >
            <Header title={menuItems.find(i => i.id === showDetail)?.label || ''} onBack={() => setShowDetail(null)} />
            <div className="p-6 space-y-6 overflow-y-auto">
              {showDetail === 'notif' && (
                <div className="space-y-4">
                  {[
                    { label: 'Alertas de Embarque', desc: 'Receba avisos 15 min antes da saída' },
                    { label: 'Promoções e Pontos', desc: 'Novidades sobre o programa de fidelidade' },
                    { label: 'Status da Operação', desc: 'Avisos sobre interrupções ou atrasos' }
                  ].map((n, i) => (
                    <div key={i} className="card-premium flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-bold text-navy">{n.label}</p>
                        <p className="text-xs text-navy/40">{n.desc}</p>
                      </div>
                      <div className="w-12 h-6 bg-vibrant-blue rounded-full relative p-1">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {showDetail === 'rules' && (
                <div className="space-y-4">
                  {[
                    { t: "Cancelamento", d: "Reservas podem ser canceladas até 30 minutos antes sem custo." },
                    { t: "Tolerância", d: "O barco aguarda no máximo 10 minutos após o horário previsto." },
                    { t: "Segurança", d: "É obrigatório o uso de colete salva-vidas durante toda a travessia." },
                    { t: "Animais", d: "Permitido apenas animais de pequeno porte em caixas de transporte." }
                  ].map((r, i) => (
                    <div key={i} className="card-premium space-y-2">
                      <h4 className="font-bold text-navy">{r.t}</h4>
                      <p className="text-sm text-navy/60 leading-relaxed">{r.d}</p>
                    </div>
                  ))}
                </div>
              )}
              {showDetail === 'help' && (
                <div className="space-y-4">
                  <div className="card-premium space-y-4">
                    <h4 className="font-bold text-navy">Perguntas Frequentes</h4>
                    <div className="space-y-3">
                      <p className="text-sm font-bold text-navy">Como funciona o check-in?</p>
                      <p className="text-sm text-navy/60">Basta escanear o QR Code localizado na entrada do píer para validar sua presença.</p>
                    </div>
                  </div>
                  <button className="btn-primary w-full bg-emerald-500 hover:bg-emerald-600 border-none">
                    Falar no WhatsApp
                  </button>
                </div>
              )}
              {/* Default content for other screens */}
              {!['notif', 'rules', 'help'].includes(showDetail) && (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-navy/5 rounded-full flex items-center justify-center mx-auto">
                    <Info className="w-8 h-8 text-navy/20" />
                  </div>
                  <p className="text-navy/40 font-medium">Conteúdo em desenvolvimento para este protótipo.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [confirmedTicket, setConfirmedTicket] = useState<Ticket | null>(null);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showHowToGetToPier, setShowHowToGetToPier] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const handleReserveComplete = (ticket: Ticket) => {
    setTickets([ticket, ...tickets]);
    setConfirmedTicket(ticket);
    setActiveTab('tickets');
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-premium-white relative shadow-2xl overflow-x-hidden">
      <AnimatePresence>
        {showOnboarding && (
          <Onboarding onComplete={() => setShowOnboarding(false)} />
        )}
        {!showOnboarding && !isLoggedIn && (
          <Login onLogin={() => setIsLoggedIn(true)} />
        )}
      </AnimatePresence>

      {isLoggedIn && (
        <main className="min-h-screen">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <Home 
                key="home" 
                onReserve={() => setActiveTab('reserve')} 
                onTickets={() => setActiveTab('tickets')}
                onCheckIn={() => setShowCheckIn(true)}
                onHowToGetToPier={() => setShowHowToGetToPier(true)}
                onRules={() => setShowRules(true)}
                onRoundTrip={() => setActiveTab('reserve')}
              />
            )}
            {activeTab === 'reserve' && (
              <Reserve key="reserve" onComplete={handleReserveComplete} />
            )}
            {activeTab === 'tickets' && (
              <Tickets key="tickets" tickets={tickets} onSelect={setSelectedTicket} onBack={() => setActiveTab('home')} />
            )}
            {activeTab === 'profile' && (
              <Profile key="profile" onBack={() => setActiveTab('home')} />
            )}
          </AnimatePresence>

          <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
        </main>
      )}

      {/* Overlays */}
      <AnimatePresence>
        {confirmedTicket && (
          <SuccessScreen ticket={confirmedTicket} onDone={() => setConfirmedTicket(null)} />
        )}
        {selectedTicket && (
          <TicketDetail ticket={selectedTicket} onBack={() => setSelectedTicket(null)} />
        )}
        {showCheckIn && (
          <div className="fixed inset-0 z-[90]">
            <CheckIn tickets={tickets} onBack={() => setShowCheckIn(false)} />
          </div>
        )}
        {showHowToGetToPier && (
          <HowToGetToPier onBack={() => setShowHowToGetToPier(false)} />
        )}
        {showRules && (
          <BoardingRules onBack={() => setShowRules(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
