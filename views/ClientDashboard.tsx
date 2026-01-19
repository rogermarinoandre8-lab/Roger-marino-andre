
import React, { useState } from 'react';
import { PlusCircle, Clock, CheckCircle2, MapPin, Phone, AlertCircle, ShieldCheck, UserCheck, Lock } from 'lucide-react';
import { User, Job } from '../types';
import { formatCurrency } from '../utils';

interface ClientDashboardProps {
  user: User;
  jobs: Job[];
  onAddJob: (job: Job) => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ user, jobs, onAddJob }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Construção Geral',
    description: '',
    budget: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob: Job = {
      id: Math.random().toString(36).substr(2, 9),
      clientId: user.id,
      clientName: user.name,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      clientBudget: Number(formData.budget),
      status: 'PENDING_REVIEW',
      fullAddress: user.address || '',
      phone: '(11) 99999-9999',
      createdAt: new Date().toISOString(),
      bids: []
    };
    onAddJob(newJob);
    setShowModal(false);
    setFormData({ title: '', category: 'Construção Geral', description: '', budget: '' });
  };

  const getStatusBadge = (status: Job['status']) => {
    switch (status) {
      case 'PENDING_REVIEW': return <span className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><Clock size={14}/> Com Marino</span>;
      case 'PUBLISHED': return <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><PlusCircle size={14}/> No Mural</span>;
      case 'IN_NEGOTIATION': return <span className="bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><AlertCircle size={14}/> Marino Analisando</span>;
      case 'CONTRACTED': return <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5"><CheckCircle2 size={14}/> Obra em Início</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Meus Pedidos</h1>
          <p className="text-slate-500 font-medium">Acompanhe a curadoria do Marino sobre suas obras.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-black px-8 py-4 rounded-2xl flex items-center gap-2 shadow-xl shadow-amber-500/20 transition-all hover:scale-105"
        >
          <PlusCircle size={20} /> Solicitar Nova Obra
        </button>
      </header>

      {jobs.length === 0 ? (
        <div className="bg-white border-4 border-dashed border-slate-100 rounded-[3rem] p-24 text-center">
          <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShieldCheck size={48} className="text-slate-200" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Tudo pronto para começar?</h3>
          <p className="text-slate-400 mb-10 max-w-sm mx-auto font-medium">Seus projetos serão analisados e precificados pelo Marino antes de irem para os profissionais.</p>
          <button 
            onClick={() => setShowModal(true)}
            className="text-amber-600 font-black uppercase tracking-widest text-xs hover:underline"
          >
            Fazer primeira solicitação &rarr;
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {jobs.map(job => {
            const acceptedBid = job.bids.find(b => b.id === job.acceptedBidId);
            
            return (
              <div key={job.id} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-50 p-10 transition-all hover:shadow-xl group">
                <div className="flex justify-between items-start mb-8">
                  <div className="bg-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-widest">
                    {job.category}
                  </div>
                  {getStatusBadge(job.status)}
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-amber-600 transition-colors">{job.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-2 mb-8 leading-relaxed font-medium italic">"{job.description}"</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Investimento</span>
                    <span className="text-xl font-black text-slate-900">{formatCurrency(job.clientBudget)}</span>
                  </div>
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Localização</span>
                    <div className="flex items-center gap-1 text-slate-700 font-bold text-sm">
                      <MapPin size={14} className="text-amber-500" /> {job.fullAddress.split(',')[0]}
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-50">
                  {job.status === 'CONTRACTED' && acceptedBid ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
                          <UserCheck size={24} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Profissional Alocado</p>
                          <p className="font-black text-slate-900">{acceptedBid.professionalName}</p>
                        </div>
                      </div>
                      <button className="bg-slate-900 text-white p-3 rounded-xl hover:bg-slate-800 transition-all">
                        <Phone size={20} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-amber-50/50 p-4 rounded-2xl border border-amber-100/50">
                      <div className="flex items-center gap-3">
                        <Lock size={18} className="text-amber-600 opacity-50" />
                        <div>
                          <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Curadoria Ativa</p>
                          <p className="text-xs font-bold text-amber-900">
                            {job.bids.length > 0 
                              ? `Marino está analisando ${job.bids.length} propostas` 
                              : "Aguardando candidatos qualificados..."}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black text-amber-600/50 uppercase tracking-widest">Apenas Admin</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Nova Obra */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-10 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Nova Obra</h2>
                <p className="text-slate-500 font-medium">Fale diretamente com a central do Marino.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 text-3xl font-light">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Título do seu Projeto</label>
                <input 
                  type="text" 
                  placeholder="Ex: Reforma da Cozinha, Pintura de Fachada..."
                  required
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl p-5 outline-none focus:border-amber-500 transition-all font-bold text-slate-700 placeholder:text-slate-300"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Categoria</label>
                  <select 
                    className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl p-5 outline-none focus:border-amber-500 transition-all font-bold text-slate-700"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                  >
                    <option>Construção Geral</option>
                    <option>Reforma</option>
                    <option>Elétrica</option>
                    <option>Hidráulica</option>
                    <option>Pintura</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Seu Orçamento Máximo (R$)</label>
                  <input 
                    type="number" 
                    placeholder="Ex: 5000"
                    required
                    className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl p-5 outline-none focus:border-amber-500 transition-all font-bold text-slate-700"
                    value={formData.budget}
                    onChange={e => setFormData({...formData, budget: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Detalhes para o Marino</label>
                <textarea 
                  rows={4}
                  placeholder="Descreva o que precisa, prazos e se já tem materiais..."
                  required
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl p-5 outline-none focus:border-amber-500 transition-all font-medium text-slate-700"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>
              <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex gap-4 text-amber-900">
                <AlertCircle className="shrink-0 text-amber-500" size={24} />
                <p className="text-xs leading-relaxed font-bold">O Marino revisará sua solicitação em até 24h. Ele entrará em contato se precisar de fotos ou mais detalhes antes de liberar para o mural de profissionais.</p>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all">
                Enviar à Central do Marino
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
