import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export default function Transactions() {
  const { transactions, addTransaction, removeTransaction } = useFinance();
  const [showModal, setShowModal] = useState(false);
  
  // Estado inicial del formulario
  const initialFormState = {
    description: "", 
    amount: "", 
    type: "gasto", 
    category: "General", 
    date: new Date().toISOString().split('T')[0]
  };
  
  const [newTx, setNewTx] = useState(initialFormState);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTx.description || !newTx.amount) return;
    
    addTransaction({ 
      id: Date.now(), 
      ...newTx, 
      amount: parseFloat(newTx.amount) 
    });
    
    setShowModal(false);
    setNewTx(initialFormState);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Transacciones</h2>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={18}/> Nueva Transacción
        </Button>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-semibold">
              <tr>
                <th className="p-4">Tipo</th>
                <th className="p-4">Descripción</th>
                <th className="p-4">Categoría</th>
                <th className="p-4">Fecha</th>
                <th className="p-4 text-right">Monto</th>
                <th className="p-4 text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4"><Badge type={tx.type}>{tx.type.replace('_', ' ')}</Badge></td>
                  <td className="p-4 font-medium text-slate-800">{tx.description}</td>
                  <td className="p-4 text-slate-500">{tx.category}</td>
                  <td className="p-4 text-slate-500">{tx.date}</td>
                  <td className={`p-4 text-right font-bold ${tx.type === 'ingreso' ? 'text-emerald-600' : 'text-slate-700'}`}>
                    {tx.type === 'ingreso' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </td>
                  <td className="p-4 text-center">
                    <button onClick={() => removeTransaction(tx.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {transactions.length === 0 && (
            <div className="p-8 text-center text-slate-400">No hay movimientos registrados.</div>
          )}
        </div>
      </Card>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg">Nueva Transacción</h3>
              <button onClick={() => setShowModal(false)}><X size={20} className="text-slate-400"/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Selector de Tipo */}
              <div className="grid grid-cols-2 gap-2">
                {['ingreso', 'gasto'].map(t => (
                  <button type="button" key={t} onClick={() => setNewTx({...newTx, type: t})}
                    className={`py-2 rounded-lg capitalize font-medium border ${newTx.type === t ? (t === 'ingreso' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-red-50 border-red-500 text-red-700') : 'border-slate-200 text-slate-500'}`}>
                    {t}
                  </button>
                ))}
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Monto</label>
                <input type="number" step="0.01" className="w-full border border-slate-200 rounded-lg p-2 outline-blue-500" 
                  value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} required placeholder="0.00"/>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Descripción</label>
                <input type="text" className="w-full border border-slate-200 rounded-lg p-2 outline-blue-500" 
                  value={newTx.description} onChange={e => setNewTx({...newTx, description: e.target.value})} required/>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Categoría</label>
                  <select className="w-full border border-slate-200 rounded-lg p-2 bg-white outline-blue-500" 
                    value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})}>
                    <option>General</option><option>Vivienda</option><option>Transporte</option><option>Alimentación</option><option>Ocio</option>
                  </select>
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Fecha</label>
                   <input type="date" className="w-full border border-slate-200 rounded-lg p-2 outline-blue-500"
                    value={newTx.date} onChange={e => setNewTx({...newTx, date: e.target.value})}/>
                </div>
              </div>
              
              <Button type="submit" className="w-full justify-center mt-4">Guardar Movimiento</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}