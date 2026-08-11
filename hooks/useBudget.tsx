"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Budget, BudgetItem, ClientData, PartyBrief } from "@/types";
import { storageUtils } from "@/utils/storage";

const STORAGE_KEY = "budget-v2";
const emptyBrief: PartyBrief = { theme: "", celebrantName: "", age: "", festDate: "", interests: [], approximateQuantity: "", colors: "", observations: "" };
const initialBudget: Budget = { items: [], clientData: { name: "", phone: "", festDate: "", city: "", neighborhood: "", observations: "" }, partyBrief: emptyBrief };

interface BudgetContextValue {
  budget: Budget;
  hydrated: boolean;
  addItem: (item: BudgetItem) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<BudgetItem>) => void;
  updateClientData: (data: Partial<ClientData>) => void;
  updatePartyBrief: (data: Partial<PartyBrief>) => void;
  clearBudget: () => void;
  getTotalItems: () => number;
}

const BudgetContext = createContext<BudgetContextValue | null>(null);

function isBudget(value: unknown): value is Budget {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<Budget>;
  return Array.isArray(candidate.items) && typeof candidate.clientData === "object";
}

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [budget, setBudget] = useState(initialBudget);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = storageUtils.getJSON<Budget>(STORAGE_KEY);
    if (isBudget(stored)) setBudget({ ...initialBudget, ...stored, partyBrief: { ...emptyBrief, ...stored.partyBrief } });
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) storageUtils.setJSON(STORAGE_KEY, budget); }, [budget, hydrated]);

  const addItem = useCallback((item: BudgetItem) => setBudget((current) => ({ ...current, items: [...current.items, item] })), []);
  const removeItem = useCallback((id: string) => setBudget((current) => ({ ...current, items: current.items.filter((item) => item.id !== id) })), []);
  const updateItem = useCallback((id: string, updates: Partial<BudgetItem>) => setBudget((current) => ({ ...current, items: current.items.map((item) => item.id === id ? { ...item, ...updates } : item) })), []);
  const updateClientData = useCallback((data: Partial<ClientData>) => setBudget((current) => ({ ...current, clientData: { ...current.clientData, ...data } })), []);
  const updatePartyBrief = useCallback((data: Partial<PartyBrief>) => setBudget((current) => ({ ...current, partyBrief: { ...current.partyBrief, ...data }, clientData: data.festDate ? { ...current.clientData, festDate: data.festDate } : current.clientData })), []);
  const clearBudget = useCallback(() => { setBudget(initialBudget); storageUtils.removeItem(STORAGE_KEY); }, []);
  const getTotalItems = useCallback(() => budget.items.reduce((total, item) => total + item.quantity, 0), [budget.items]);

  const value = useMemo(() => ({ budget, hydrated, addItem, removeItem, updateItem, updateClientData, updatePartyBrief, clearBudget, getTotalItems }), [budget, hydrated, addItem, removeItem, updateItem, updateClientData, updatePartyBrief, clearBudget, getTotalItems]);
  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) throw new Error("useBudget deve ser usado dentro de BudgetProvider");
  return context;
}

