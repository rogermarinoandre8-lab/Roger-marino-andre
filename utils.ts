
export const validateCPF = (cpf: string) => {
  const cleanCPF = cpf.replace(/[^\d]+/g, '');
  if (cleanCPF.length !== 11 || !!cleanCPF.match(/(\d)\1{10}/)) return false;
  
  const calculateDigit = (s: string) => {
    let sum = 0;
    for (let i = 0, p = s.length + 1; i < s.length; i++, p--) {
      sum += parseInt(s[i]) * p;
    }
    const rem = sum % 11;
    return rem < 2 ? 0 : 11 - rem;
  };

  const d1 = calculateDigit(cleanCPF.substring(0, 9));
  const d2 = calculateDigit(cleanCPF.substring(0, 10));
  
  return d1 === parseInt(cleanCPF[9]) && d2 === parseInt(cleanCPF[10]);
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const maskCPF = (cpf: string) => {
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
};
