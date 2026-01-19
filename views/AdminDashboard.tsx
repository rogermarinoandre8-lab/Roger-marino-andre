
import React, { useState } from 'react';
import { 
  Users, 
  BarChart3, 
  AlertCircle, 
  CheckCircle2, 
  Settings, 
  Eye, 
  DollarSign, 
  ShieldAlert, 
  Trash2,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { User, Job, Bid } from '../types';
import { formatCurrency, maskCPF } from '../utils';

interface AdminDashboardProps {
  user: User;
  jobs: Job[];
  users: User[];
  onUpdateJob: (job: Job) => void;
  onUpdateUser: (user: User) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, jobs, users, onUpdateJob, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState<'WORKFLOW' | 'USERS' | 'STATS'>('WORKFLOW');
  const [reviewModal, setReviewModal] = useState<Job | null>(null);
  const [pricingData, setPricingData] = useState({ margin: '20', repasse: '' });
  const [negotiationModal, setNegotiationModal] = useState<Job | null>(null);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewModal) return;

    const updatedJob: Job = {
      ...reviewModal,
      adminMargin: Number(pricingData.margin),
      adminRepasse: Number(pricingData.repasse),
      status: 'PUBLISHED'
    };

    onUpdateJob(updatedJob);
    setReviewModal(null);
    setPricingData({ margin: '20', repasse: '' });
  };

  const handleApproveContract = (job: Job, bid: Bid) => {
    const updatedJob: Job = {
      ...job,
      status: 'CONTRACTED',
      acceptedBidId: bid.id,
      bids: job.bids.map(b => ({
        ...b,
        status: b.id === bid.id ? 'ACCEPTED' : 'REJECTED'
      })) as Bid[]
    };
    onUpdateJob(updatedJob);
    setNegotiationModal(null);
  };

  const pendingJobs = jobs.filter(j => j.status === 'PENDING_REVIEW');
  const negotiationJobs = jobs.filter(j => j.status === 'IN_NEGOTIATION');

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Painel do Marino</h1>
          <p className="text-slate-500 font-medium">Comando central de operações e curadoria.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
          {[
            { id: 'WORKFLOW', icon: TrendingUp, label: 'Gestão de Obras' },
            { id: 'USERS', icon: Users, label: 'Base de Usuários' },
            { id: 'STATS', icon: BarChart3, label: 'Resultados' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'WORKFLOW' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Coluna: Triagem (Fase 2) */}
          <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-600"><AlertCircle size={24}/></div>
                <h2 className="text-xl font-black text-slate-900">Novas Solicitações <span className="text-sm font-normal text-slate-400 ml-2">({pendingJobs.length})</span></h2>
              </div>
            </div>

            <div className="space-y-4">
              {pendingJobs.length === 0 ? (
                <p className="text-slate-400 text-center py-12 italic">Nenhuma obra pendente de revisão.</p>
              ) : (
                pendingJobs.map(job => (
                  <div key={job.id} className="group border border-slate-100 hover:border-amber-200 p-5 rounded-2xl transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{job.title}</h4>
                        <p className="text-xs text-slate-400">Por: {job.clientName}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-slate-900 block">{formatCurrency(job.clientBudget)}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-black">Orçamento Cliente</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 mb-4 line-clamp-1 italic">"{job.description}"</p>
                    <button 
                      onClick={() => {
                        setReviewModal(job);
                        setPricingData({ margin: '20', repasse: (job.clientBudget * 0.8).toString() });
                      }}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-amber-500 hover:text-slate-900 text-slate-900 rounded-xl font-bold text-sm transition-all"
                    >
                      Revisar e Precificar <ArrowRight size={16}/>
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Coluna: Fechamento (Fase 3) */}
          <section className="bg-slate-900 rounded-3xl p-8 shadow-2xl text-white">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><DollarSign size={24}/></div>
                <h2 className="text-xl font-black">Em Negociação <span className="text-sm font-normal text-slate-500 ml-2">({negotiationJobs.length})</span></h2>
              </div>
            </div>

            <div className="space-y-4">
              {negotiationJobs.length === 0 ? (
                <p className="text-slate-500 text-center py-12 italic">Nenhuma negociação ativa agora.</p>
              ) : (
                negotiationJobs.map(job => (
                  <div key={job.id} className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl hover:bg-slate-800 transition-all">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h4 className="font-bold">{job.title}</h4>
                        <p className="text-xs text-slate-500">{job.bids.length} orçamento(s) recebido(s)</p>
                      </div>
                      <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-[10px] font-black tracking-widest uppercase">Mural Ativo</span>
                    </div>
                    <button 
                      onClick={() => setNegotiationModal(job)}
                      className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-600/20 transition-all"
                    >
                      Analisar Propostas
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'USERS' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black text-slate-900">Base de Dados <span className="font-normal text-slate-400 ml-2">({users.length} usuários)</span></h2>
            <div className="flex gap-2">
              <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><Settings size={20} className="text-slate-400"/></button>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold">Exportar CSV</button>
            </div>
          </div>
          
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-50 text-left">
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Nome / E-mail</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Tipo</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Documento / Info</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4">
                    <div className="font-bold text-slate-900">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.email}</div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      u.role === 'ADMIN' ? 'bg-red-100 text-red-600' : 
                      u.role === 'CLIENT' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-4">
                    {u.role === 'CLIENT' ? (
                      <div className="text-xs font-medium text-slate-600">{u.cpf ? maskCPF(u.cpf) : '---'}</div>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {u.specialties?.map(s => <span key={s} className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded">{s}</span>)}
                      </div>
                    )}
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg text-slate-400 hover:text-slate-600 transition-all"><Eye size={18}/></button>
                      <button className="p-2 hover:bg-white border border-transparent hover:border-red-100 rounded-lg text-slate-300 hover:text-red-500 transition-all"><Trash2 size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal: Revisão Marino (Fase 2) */}
      {reviewModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-slate-900">Ajuste de Fluxo</h2>
                <p className="text-slate-500 font-medium">Defina as margens para publicação no mural.</p>
              </div>
              <button onClick={() => setReviewModal(null)} className="text-slate-400 hover:text-slate-600 text-2xl">&times;</button>
            </div>
            
            <form onSubmit={handlePublish} className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Proposta Cliente</div>
                  <div className="text-3xl font-black text-slate-900">{formatCurrency(reviewModal.clientBudget)}</div>
                </div>
                <div className="bg-amber-50 p-4 rounded-2xl">
                  <div className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Taxa Marino</div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      className="w-16 bg-transparent text-2xl font-black text-amber-700 outline-none"
                      value={pricingData.margin}
                      onChange={e => {
                        const m = Number(e.target.value);
                        setPricingData({ 
                          margin: e.target.value, 
                          repasse: (reviewModal.clientBudget * (1 - m/100)).toString() 
                        });
                      }}
                    />
                    <span className="text-2xl font-black text-amber-700">%</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-widest">Valor de Repasse ao Profissional (R$)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                  <input 
                    type="number" 
                    required
                    className="w-full bg-slate-50 border-2 border-slate-100 focus:border-amber-500 rounded-2xl py-5 pl-12 pr-6 text-2xl font-black text-slate-900 outline-none transition-all"
                    value={pricingData.repasse}
                    onChange={e => setPricingData({...pricingData, repasse: e.target.value})}
                  />
                </div>
                <p className="mt-3 text-xs text-slate-400 italic flex items-center gap-1"><ShieldAlert size={12}/> Marino, certifique-se que o valor de repasse é condizente com o mercado.</p>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setReviewModal(null)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-slate-200 transition-all">Cancelar</button>
                <button type="submit" className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-slate-800 shadow-xl shadow-slate-900/20 transition-all">Publicar no Mural</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Análise de Propostas (Fase 3) */}
      {negotiationModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-8 border-b border-slate-100 bg-slate-50">
              <h2 className="text-2xl font-black text-slate-900">Fechamento de Obra</h2>
              <p className="text-slate-500 font-medium">{negotiationModal.title} • {negotiationModal.clientName}</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-4">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Orçamentos Recebidos</div>
              {negotiationModal.bids.map(bid => (
                <div key={bid.id} className="border-2 border-slate-100 hover:border-blue-500 p-6 rounded-2xl transition-all flex justify-between items-center group">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-black text-slate-900">{bid.professionalName}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold">PRO</span>
                    </div>
                    <p className="text-sm text-slate-500 italic mb-2">"{bid.message}"</p>
                    <div className="text-xl font-black text-blue-600">{formatCurrency(bid.amount)}</div>
                  </div>
                  <button 
                    onClick={() => handleApproveContract(negotiationModal, bid)}
                    className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg opacity-0 group-hover:opacity-100 transition-all"
                  >
                    Aprovar Contrato
                  </button>
                </div>
              ))}
            </div>
            
            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <div className="bg-amber-100/50 p-4 rounded-2xl flex gap-3 text-amber-800 text-xs">
                <ShieldAlert className="shrink-0" size={18} />
                <p><strong>Aviso de Blindagem:</strong> Ao clicar em "Aprovar Contrato", os dados de contato (WhatsApp) e o endereço completo serão liberados automaticamente para o profissional escolhido.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
