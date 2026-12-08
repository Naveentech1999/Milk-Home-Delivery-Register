export const money = (n: number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n || 0);
export const monthKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
export const monthLabel = (key: string) => new Date(`${key}-01T00:00:00`).toLocaleDateString('en-IN',{month:'long',year:'numeric'});
export const daysInMonth = (key: string) => { const [y,m]=key.split('-').map(Number); return new Date(y,m,0).getDate(); };