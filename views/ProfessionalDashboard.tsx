
import React, { useState } from 'react';
import { Search, MapPin, Hammer, Send, CheckCircle2, Lock, Unlock, Phone, ShieldCheck, UserCheck } from 'lucide-react';
import { User, Job, Bid } from '../types';
import { formatCurrency } from '../utils';

interface ProfessionalDashboardProps {
  user: User;
  jobs: Job[];
  onUpdateJob: (job: Job) => void;
}

const ProfessionalDashboard: React.FC<ProfessionalDashboardProps> = ({ user, jobs, onUpdateJob }) => {
  const [activeTab, setActiveTab] = useState<'MURAL' | 'MY_BIDS'>('MURAL');
  const [bidModal, setBidModal] = useState<Job | null>(null);
  const [bidData, setBidData] = useState({ amount: '', message: '' });

  const handleSendBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bidModal) return;

    const newBid: Bid = {
      id: Math.random().toString(36).substr(2, 9),
      professionalId: user.id,
      professionalName: user.name,
      amount: Number(bidData.amount),
      message: bidData.message,
      status: 'PENDING'
    };

    const updatedJob = {
      ...bidModal,
      bids: [...bidModal.bids, newBid],
      status: 'IN_NEGOTIATION' as Job['status']
    };

    onUpdateJob(updatedJob);
    setBidModal(null);
    setBidData({ amount: '', message: '' });
  };

  const myBids = jobs.filter(j => j.bids.some(b => b.professionalId === user.id));
  const muralJobs = jobs.filter(j => !j.bids.some(b => b.professionalId === user.id) && j.status === 'PUBLISHED');

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Mural de Obras</h1>
          <p className="text-slate-500 font-medium">Olá {user.name}, orçamentos são enviados diretamente para a revisão do Marino.</p>
        </div>
        <div className="flex bg-slate-200 p-1.5 rounded-2xl">
          <button 
            onClick={() => setActiveTab('MURAL')}
            className={`px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'MURAL' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Mural de Obras
          </button>
          <button 
            onClick={() => setActiveTab('MY_BIDS')}
            className={`px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'MY_BIDS' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Meus Envios
          </button>
        </div>
      </header>

      {activeTab === 'MURAL' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {muralJobs.length === 0 ? (
            <div className="col-span-full py-24 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
              <ShieldCheck size={48} className="mx-auto mb-4 text-slate-200" />
              <p className="text-slate-400 font-bold">Aguardando novas obras aprovadas pelo Marino.</p>
            </div>
          ) : (
            muralJobs.map(job => (
              <div key={job.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">Curadoria Marino</span>
                    <div className="flex items-center gap-1 text-slate-300 text-[10px] font-black uppercase">
                      <Lock size={12} /> Identidade Protegida
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">{job.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-3 leading-relaxed">{job.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold bg-slate-50 p-2 rounded-lg">
                      <UserCheck size={16} className="text-slate-300" />
                      <span>Cliente: Obras do Marino (ID: {job.id.slice(0,4)})</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                      <MapPin size={16} className="text-amber-500" />
                      <span>{job.fullAddress.split(',').slice(-2).join(',')}</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-5 rounded-2xl text-white">
                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Repasse Previsto</div>
                    <div className="text-2xl font-black text-amber-500">{formatCurrency(job.adminRepasse || 0)}</div>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border-t border-slate-100">
                  <button 
                    onClick={() => setBidModal(job)}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                  >
                    <Send size={16} /> Enviar Orçamento ao Marino
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {myBids.length === 0 ? (
            <div className="py-24 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
              <p className="text-slate-400 font-bold">Suas propostas enviadas aparecerão aqui.</p>
            </div>
          ) : (
            myBids.map(job => {
              const myBid = job.bids.find(b => b.professionalId === user.id);
              const isContracted = job.status === 'CONTRACTED' && job.acceptedBidId === myBid?.id;
              
              return (
                <div key={job.id} className={`bg-white rounded-[2rem] border p-8 flex flex-col md:flex-row md:items-center gap-8 transition-all ${isContracted ? 'border-green-500 ring-4 ring-green-500/10 shadow-xl' : 'border-slate-100 shadow-sm'}`}>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-black text-slate-900">{job.title}</h3>
                      {isContracted ? (
                        <span className="bg-green-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-green-600/20">CONTRATO LIBERADO</span>
                      ) : (
                        <span className="bg-slate-100 text-slate-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-200">Em Análise Marino</span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-slate-50 p-4 rounded-2xl">
                        <span className="text-slate-400 block text-[10px] uppercase font-black tracking-widest mb-1">Seu Lance</span>
                        <span className="text-slate-900 font-black text-lg">{formatCurrency(myBid?.amount || 0)}</span>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-2xl">
                        <span className="text-slate-400 block text-[10px] uppercase font-black tracking-widest mb-1">Localização Obra</span>
                        <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                          {isContracted ? <Unlock size={14} className="text-green-600"/> : <Lock size={14} className="text-slate-300"/>}
                          <span className={!isContracted ? 'italic text-slate-400 font-medium' : ''}>
                            {isContracted ? job.fullAddress : 'Oculto até Aprovação'}
                          </span>
                        </div>
                      </div>
                      {isContracted && (
                        <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                          <span className="text-green-600 block text-[10px] uppercase font-black tracking-widest mb-1">WhatsApp Cliente</span>
                          <div className="flex items-center gap-1.5 text-green-700 font-black text-lg">
                            <Phone size={18}/> {job.phone}
                          </div>
                        </div>
                      )}
                      {!isContracted && (
                        <div className="bg-slate-50 p-4 rounded-2xl">
                          <span className="text-slate-400 block text-[10px] uppercase font-black tracking-widest mb-1">Identidade Cliente</span>
                          <div className="flex items-center gap-1.5 text-slate-400 italic text-sm">
                            <Lock size={14} /> Somente o Marino tem acesso
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    {isContracted ? (
                      <button className="bg-green-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-green-600/20 hover:scale-105 transition-all">Iniciar Obra</button>
                    ) : (
                      <button className="border-2 border-slate-100 text-slate-400 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs cursor-not-allowed">Aguardando Marino</button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Modal de Orçamento */}
      {bidModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-10 border-b border-slate-100 bg-slate-50">
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Proposta para o Marino</h2>
              <p className="text-slate-500 font-medium mt-1">Sua proposta será revisada pessoalmente por ele.</p>
            </div>
            <form onSubmit={handleSendBid} className="p-10 space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Valor Total da Sua Mão de Obra (R$)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-300 text-xl">R$</span>
                  <input 
                    type="number" 
                    placeholder="0,00"
                    required
                    className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl py-5 pl-12 pr-6 text-2xl font-black text-slate-900 outline-none focus:border-amber-500 transition-all"
                    value={bidData.amount}
                    onChange={e => setBidData({...bidData, amount: e.target.value})}
                  />
                </div>
                <div className="mt-2 text-[10px] font-bold text-amber-600 uppercase tracking-widest">Sugestão Marino: {formatCurrency(bidModal.adminRepasse || 0)}</div>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Por que você é a melhor escolha?</label>
                <textarea 
                  rows={4}
                  placeholder="Informe prazos, garantias e diferenciais para o Marino..."
                  required
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl p-5 outline-none focus:border-amber-500 transition-all font-medium text-slate-700"
                  value={bidData.message}
                  onChange={e => setBidData({...bidData, message: e.target.value})}
                ></textarea>
              </div>
              <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex gap-4 text-amber-900">
                <ShieldCheck className="shrink-0 text-amber-500" size={24} />
                <div className="space-y-1">
                  <p className="font-black text-xs uppercase tracking-widest">Protocolo de Blindagem</p>
                  <p className="text-xs leading-relaxed font-medium">Seus dados de contato e portfólio completo só serão apresentados ao cliente pelo Marino se o seu orçamento for o selecionado.</p>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setBidModal(null)} className="flex-1 text-slate-400 font-black uppercase tracking-widest text-xs hover:text-slate-600 py-4 transition-all">Desistir</button>
                <button type="submit" className="flex-[2] bg-slate-900 text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all">Enviar ao Marino</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalDashboard;
