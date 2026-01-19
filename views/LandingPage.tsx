
import React, { useState } from 'react';
import { Hammer, User, Briefcase, ShieldCheck, Mail, Lock, FileText, MapPin, ChevronRight, Crown } from 'lucide-react';
import { UserRole, User as UserType } from '../types';
import { validateCPF } from '../utils';

interface LandingPageProps {
  onLogin: (email: string, password?: string) => void;
  onRegister: (user: UserType) => void;
}

type AuthMode = 'SELECT_PATH' | 'LOGIN' | 'REGISTER';

const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onRegister }) => {
  const [authMode, setAuthMode] = useState<AuthMode>('SELECT_PATH');
  const [selectedRole, setSelectedRole] = useState<UserRole>('CLIENT');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    cpf: '',
    address: '',
    specialties: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'REGISTER') {
      if (selectedRole === 'CLIENT' && !validateCPF(formData.cpf)) {
        alert('CPF Inválido!');
        return;
      }
      
      const newUser: UserType = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: selectedRole,
        cpf: formData.cpf,
        address: formData.address,
        specialties: formData.specialties ? formData.specialties.split(',') : undefined
      };
      onRegister(newUser);
    } else {
      onLogin(formData.email, formData.password);
    }
  };

  const startAuth = (role: UserRole, mode: AuthMode) => {
    setSelectedRole(role);
    setAuthMode(mode);
    // Limpar senha ao trocar de modo
    setFormData(prev => ({ ...prev, password: '' }));
  };

  const renderPathSelection = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h3 className="text-3xl font-black text-slate-900 mb-2">Bem-vindo</h3>
        <p className="text-slate-500">Como você deseja acessar a plataforma hoje?</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Client Path */}
        <button 
          onClick={() => startAuth('CLIENT', 'LOGIN')}
          className="group flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-amber-500 hover:shadow-xl transition-all text-left"
        >
          <div className="flex items-center gap-5">
            <div className="p-4 bg-amber-50 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <User size={28} />
            </div>
            <div>
              <span className="block font-black text-slate-900 text-lg">Sou Cliente</span>
              <span className="text-sm text-slate-500">Quero solicitar uma obra ou reforma</span>
            </div>
          </div>
          <ChevronRight className="text-slate-300 group-hover:text-amber-500 transition-colors" />
        </button>

        {/* Professional Path */}
        <button 
          onClick={() => startAuth('PROFESSIONAL', 'LOGIN')}
          className="group flex items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl hover:border-slate-900 hover:shadow-xl transition-all text-left"
        >
          <div className="flex items-center gap-5">
            <div className="p-4 bg-slate-50 rounded-xl group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Briefcase size={28} />
            </div>
            <div>
              <span className="block font-black text-slate-900 text-lg">Sou Profissional</span>
              <span className="text-sm text-slate-500">Quero encontrar serviços aprovados</span>
            </div>
          </div>
          <ChevronRight className="text-slate-300 group-hover:text-slate-900 transition-colors" />
        </button>

        {/* Admin Path */}
        <button 
          onClick={() => startAuth('ADMIN', 'LOGIN')}
          className="group flex items-center justify-between p-4 bg-slate-50 border-2 border-transparent rounded-xl hover:bg-slate-100 transition-all text-left opacity-80 hover:opacity-100"
        >
          <div className="flex items-center gap-4">
            <div className="p-2 bg-slate-200 rounded-lg">
              <Crown size={20} className="text-slate-600" />
            </div>
            <div>
              <span className="block font-bold text-slate-700 text-sm">Gestão Marino</span>
              <span className="text-xs text-slate-500">Acesso exclusivo do proprietário</span>
            </div>
          </div>
          <Lock size={16} className="text-slate-400" />
        </button>
      </div>

      <div className="pt-6 text-center">
        <p className="text-slate-400 text-sm flex items-center justify-center gap-2">
          <ShieldCheck size={16} /> Plataforma segura e monitorada
        </p>
      </div>
    </div>
  );

  const renderAuthForm = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <button 
        onClick={() => setAuthMode('SELECT_PATH')}
        className="text-slate-400 hover:text-slate-900 text-sm font-bold flex items-center gap-1 mb-8"
      >
        &larr; Voltar para seleção
      </button>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
            selectedRole === 'CLIENT' ? 'bg-amber-100 text-amber-600' : 
            selectedRole === 'PROFESSIONAL' ? 'bg-slate-900 text-white' : 'bg-red-100 text-red-600'
          }`}>
            {selectedRole === 'CLIENT' ? 'Área do Cliente' : selectedRole === 'PROFESSIONAL' ? 'Área do Profissional' : 'Área do Proprietário'}
          </span>
        </div>
        <h3 className="text-3xl font-black text-slate-900">
          {authMode === 'LOGIN' ? 'Acesse sua conta' : 'Crie sua conta'}
        </h3>
        <p className="text-slate-500">Entre com seus dados para continuar.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {authMode === 'REGISTER' && (
          <div className="relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Nome Completo"
              required
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
        )}

        <div className="relative">
          <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input 
            type="email" 
            placeholder="Seu E-mail"
            required
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>

        {authMode === 'REGISTER' && selectedRole === 'CLIENT' && (
          <>
            <div className="relative">
              <FileText className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="CPF (apenas números)"
                required
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                value={formData.cpf}
                onChange={e => setFormData({...formData, cpf: e.target.value})}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Endereço de Cobrança/Obra"
                required
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </>
        )}

        {authMode === 'REGISTER' && selectedRole === 'PROFESSIONAL' && (
          <div className="relative">
            <Briefcase className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Especialidades (ex: Pedreiro, Pintor)"
              required
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
              value={formData.specialties}
              onChange={e => setFormData({...formData, specialties: e.target.value})}
            />
          </div>
        )}

        <div className="relative">
          <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input 
            type="password" 
            placeholder="Senha"
            required
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
            value={formData.password}
            onChange={e => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <button className="w-full bg-slate-900 text-white font-black py-4 rounded-xl shadow-lg hover:bg-slate-800 transition-all uppercase tracking-widest text-sm">
          {authMode === 'LOGIN' ? 'Entrar Agora' : 'Finalizar Cadastro'}
        </button>
      </form>

      {selectedRole !== 'ADMIN' && (
        <div className="mt-8 text-center">
          {authMode === 'LOGIN' ? (
            <p className="text-slate-500 text-sm">
              Não tem uma conta? <button onClick={() => setAuthMode('REGISTER')} className="text-amber-600 font-black hover:underline">Cadastre-se como {selectedRole === 'CLIENT' ? 'Cliente' : 'Profissional'}</button>
            </p>
          ) : (
            <p className="text-slate-500 text-sm">
              Já possui conta? <button onClick={() => setAuthMode('LOGIN')} className="text-amber-600 font-black hover:underline">Faça login aqui</button>
            </p>
          )}
        </div>
      )}

      {selectedRole === 'ADMIN' && (
        <div className="mt-8 p-4 bg-red-50 rounded-xl border border-red-100 flex gap-3 text-red-800 text-xs items-center">
          <ShieldCheck size={20} className="shrink-0" />
          <p>Esta é uma área restrita. Tentativas de acesso não autorizado serão registradas pelo sistema de segurança do Marino.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Brand Side */}
      <div className="md:w-1/2 bg-slate-900 text-white p-12 lg:p-24 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 opacity-10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 opacity-5 rounded-full -ml-48 -mb-48 blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-amber-500 p-3 rounded-2xl shadow-xl shadow-amber-500/20">
              <Hammer className="w-8 h-8 text-slate-900" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter">Marino Obras</h1>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter">
              A Obra <br/>
              <span className="text-amber-500">Inteligente</span> <br/>
              Começa Aqui.
            </h2>
            <p className="text-slate-400 text-xl max-w-md leading-relaxed">
              Curadoria de profissionais, blindagem de dados e a garantia que seu projeto será entregue no prazo.
            </p>
          </div>
        </div>
        
        <div className="relative z-10 pt-12 flex flex-wrap gap-12">
          <div className="space-y-1">
            <div className="text-3xl font-black text-amber-500">100%</div>
            <div className="text-xs text-slate-500 uppercase font-black tracking-widest">Garantia de Entrega</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-black text-amber-500">R$ 0</div>
            <div className="text-xs text-slate-500 uppercase font-black tracking-widest">Taxa de Adesão</div>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="md:w-1/2 flex items-center justify-center p-6 lg:p-24 bg-slate-100">
        <div className="w-full max-w-lg bg-white p-10 lg:p-14 rounded-[2.5rem] shadow-2xl border border-white relative">
          {authMode === 'SELECT_PATH' ? renderPathSelection() : renderAuthForm()}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
