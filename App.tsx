
import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Users, 
  ShieldCheck, 
  PlusCircle, 
  LayoutDashboard, 
  LogOut, 
  Hammer, 
  User as UserIcon,
  Search,
  CheckCircle2,
  Clock,
  Lock,
  Unlock
} from 'lucide-react';
import { User, Job, UserRole, JobStatus, Bid } from './types';
import ClientDashboard from './views/ClientDashboard';
import ProfessionalDashboard from './views/ProfessionalDashboard';
import AdminDashboard from './views/AdminDashboard';
import LandingPage from './views/LandingPage';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [users, setUsers] = useState<User[]>([
    { 
      id: 'admin-1', 
      name: 'Marino Andre', 
      email: 'rogermarinoandre8@gmail.com', 
      password: '35653565Rr.', 
      role: 'ADMIN' 
    }
  ]);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedJobs = localStorage.getItem('marino_jobs');
    const savedUsers = localStorage.getItem('marino_users');
    if (savedJobs) setJobs(JSON.parse(savedJobs));
    
    // Merge initial admin with saved users if they don't exist
    if (savedUsers) {
      const parsedUsers: User[] = JSON.parse(savedUsers);
      const adminExists = parsedUsers.some(u => u.email === 'rogermarinoandre8@gmail.com');
      if (!adminExists) {
        setUsers([...parsedUsers, { 
          id: 'admin-1', 
          name: 'Marino Andre', 
          email: 'rogermarinoandre8@gmail.com', 
          password: '35653565Rr.', 
          role: 'ADMIN' 
        }]);
      } else {
        setUsers(parsedUsers);
      }
    }
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('marino_jobs', JSON.stringify(jobs));
    localStorage.setItem('marino_users', JSON.stringify(users));
  }, [jobs, users]);

  const handleLogout = () => setCurrentUser(null);

  const addJob = (job: Job) => {
    setJobs(prev => [job, ...prev]);
  };

  const updateJob = (updatedJob: Job) => {
    setJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
  };

  const handleRegister = (user: User) => {
    setUsers(prev => [...prev, user]);
    setCurrentUser(user);
  };

  const handleLogin = (email: string, password?: string) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
      // For Admin, check password strictly as requested
      if (user.role === 'ADMIN') {
        if (password === user.password) {
          setCurrentUser(user);
        } else {
          alert('Senha incorreta para o administrador.');
        }
      } else {
        // For Client/Professional in this simulation, we accept login for demonstration
        // but normally we would check passwords here too.
        setCurrentUser(user);
      }
    } else {
      alert('Usuário não encontrado. Registre-se primeiro.');
    }
  };

  if (!currentUser) {
    return <LandingPage onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-20">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded-lg">
            <Hammer className="w-6 h-6 text-slate-900" />
          </div>
          <span className="font-black text-xl tracking-tighter">Marino Obras</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 px-2 opacity-50">Navegação</div>
          {currentUser.role === 'CLIENT' && (
            <>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-amber-500 text-slate-900 font-black text-sm transition-all shadow-lg shadow-amber-500/20">
                <PlusCircle size={18} /> Solicitar Obra
              </button>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white font-bold text-sm transition-all">
                <LayoutDashboard size={18} /> Painel Cliente
              </button>
            </>
          )}
          {currentUser.role === 'PROFESSIONAL' && (
            <>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-amber-500 text-slate-900 font-black text-sm transition-all shadow-lg shadow-amber-500/20">
                <Search size={18} /> Mural de Obras
              </button>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white font-bold text-sm transition-all">
                <Briefcase size={18} /> Minhas Atividades
              </button>
            </>
          )}
          {currentUser.role === 'ADMIN' && (
            <>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-amber-500 text-slate-900 font-black text-sm transition-all shadow-lg shadow-amber-500/20">
                <LayoutDashboard size={18} /> Controle Marino
              </button>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white font-bold text-sm transition-all">
                <Users size={18} /> Usuários & PROs
              </button>
            </>
          )}
        </nav>

        <div className="p-6 border-t border-slate-800 bg-slate-900/50 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-amber-500 shadow-inner">
              {currentUser.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{currentUser.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-black uppercase tracking-widest text-red-400 hover:bg-red-500/10 border border-red-500/20 rounded-xl transition-all"
          >
            <LogOut size={16} /> Encerrar Sessão
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
        {currentUser.role === 'CLIENT' && (
          <ClientDashboard 
            user={currentUser} 
            jobs={jobs.filter(j => j.clientId === currentUser.id)} 
            onAddJob={addJob} 
          />
        )}
        {currentUser.role === 'PROFESSIONAL' && (
          <ProfessionalDashboard 
            user={currentUser} 
            jobs={jobs.filter(j => j.status === 'PUBLISHED' || j.status === 'IN_NEGOTIATION' || (j.status === 'CONTRACTED' && j.acceptedBidId && j.bids.find(b => b.id === j.acceptedBidId)?.professionalId === currentUser.id))} 
            onUpdateJob={updateJob}
          />
        )}
        {currentUser.role === 'ADMIN' && (
          <AdminDashboard 
            user={currentUser} 
            jobs={jobs} 
            users={users}
            onUpdateJob={updateJob}
            onUpdateUser={(updatedUser) => setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u))}
          />
        )}
      </main>
    </div>
  );
};

export default App;
