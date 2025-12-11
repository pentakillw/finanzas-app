import React from 'react';
import { Wallet, ArrowUpCircle, ArrowDownCircle, TrendingUp, PieChart } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { Card } from '../components/ui/Card';

export default function Dashboard() {
  const { stats } = useFinance();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold text-slate-800">Resumen Financiero</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white border-none relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
            <Wallet size={100} />
          </div>
          <div className="relative z-10">
            <p className="text-blue-100 text-sm font-medium">Balance Total</p>
            <h2 className="text-4xl font-bold mt-2">${stats.balance.toFixed(2)}</h2>
          </div>
        </Card>

        <Card>
          <p className="text-slate-500 text-sm font-medium">Ingresos Totales</p>
          <div className="flex items-center gap-2 mt-1">
            <ArrowUpCircle className="w-6 h-6 text-emerald-500" />
            <h2 className="text-2xl font-bold text-emerald-600">+${stats.income.toFixed(2)}</h2>
          </div>
        </Card>

        <Card>
          <p className="text-slate-500 text-sm font-medium">Gastos Totales</p>
          <div className="flex items-center gap-2 mt-1">
            <ArrowDownCircle className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-bold text-red-600">-${stats.expenses.toFixed(2)}</h2>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Flujo de Caja
            </h3>
          </div>
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg text-slate-400 text-sm">
             Gráfico de Ingresos vs Gastos
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-purple-600" />
            Desglose de Gastos
          </h3>
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg text-slate-400 text-sm">
             Gráfico de Categorías
          </div>
        </Card>
      </div>
    </div>
  );
}