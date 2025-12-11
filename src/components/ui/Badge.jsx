import React from 'react';

export const Badge = ({ children, type }) => {
  const styles = {
    ingreso: "bg-emerald-100 text-emerald-700",
    gasto: "bg-red-100 text-red-700",
    transferencia: "bg-blue-100 text-blue-700",
    deuda: "bg-amber-100 text-amber-700",
    pago_tarjeta: "bg-purple-100 text-purple-700"
  };
  
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${styles[type] || "bg-gray-100 text-gray-700"}`}>
      {children}
    </span>
  );
};