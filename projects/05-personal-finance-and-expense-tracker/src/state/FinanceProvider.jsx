import { useMemo, useState } from "react";
import FinanceContext from "./FinanceContext";
import { sampleBudgets, sampleTransactions } from "../data/financeData";

const FinanceProvider = ({ children }) => {
    const [transactions, setTransactions] = useState(() => sampleTransactions.map((item) => ({ ...item })));
    const [budgets, setBudgets] = useState(() => sampleBudgets.map((item) => ({ ...item })));
    const value = useMemo(() => ({ transactions, setTransactions, budgets, setBudgets }), [budgets, transactions]);

    return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};

export default FinanceProvider;
