import { createContext, useContext, useState, useMemo } from "react";

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  // Datos iniciales (Mock) - Luego aquí conectarás tu API con useEffect
  const [transactions, setTransactions] = useState([
    { id: 1, description: "Salario Mensual", amount: 3500, type: "ingreso", category: "Nómina", date: "2023-10-01" },
    { id: 2, description: "Compra Supermercado", amount: 150, type: "gasto", category: "Alimentación", date: "2023-10-02" },
    { id: 3, description: "Pago Tarjeta Crédito", amount: 400, type: "pago_tarjeta", category: "Financiero", date: "2023-10-03" },
    { id: 4, description: "Transferencia a Ahorros", amount: 500, type: "transferencia", category: "Ahorro", date: "2023-10-05" },
  ]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const removeTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Cálculos memorizados para rendimiento
  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'ingreso')
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    const expenses = transactions
      .filter(t => ['gasto', 'pago_tarjeta'].includes(t.type))
      .reduce((acc, curr) => acc + curr.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses
    };
  }, [transactions]);

  return (
    <FinanceContext.Provider value={{ 
      transactions, 
      addTransaction, 
      removeTransaction,
      stats 
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFinance = () => useContext(FinanceContext);