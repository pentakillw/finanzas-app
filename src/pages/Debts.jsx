import React from 'react';
import { CreditCard } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function Debts() {
  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-bold text-slate-800">Deudas y Obligaciones</h2>
       
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-purple-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-lg">Préstamo Automotriz</h3>
              <p className="text-slate-500 text-sm">Banco Nacional</p>
            </div>
            <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">Activo</div>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progreso de Pago</span>
              <span className="font-bold">45%</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full w-[45%]"></div>
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Pagado: $4,500</span>
              <span>Restante: $5,500</span>
            </div>
          </div>
          <Button variant="secondary" className="w-full justify-center text-sm">Registrar Abono</Button>
        </Card>
      </div>
    </div>
  );
}