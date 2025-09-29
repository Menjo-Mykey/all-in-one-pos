import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Business, BusinessType } from '@/types';

interface BusinessContextType {
  selectedBusiness: Business | null;
  setSelectedBusiness: (business: Business | null) => void;
  businesses: Business[];
  setBusinesses: (businesses: Business[]) => void;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const useBusinessContext = () => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusinessContext must be used within a BusinessProvider');
  }
  return context;
};

interface BusinessProviderProps {
  children: ReactNode;
}

export const BusinessProvider: React.FC<BusinessProviderProps> = ({ children }) => {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [businesses, setBusinesses] = useState<Business[]>([
    {
      id: '1',
      name: 'TrippleK Barbershop',
      type: 'triplek',
      description: 'Professional barbershop services',
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Swan Water Distribution',
      type: 'swan',
      description: 'Water distribution and delivery services',
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ]);

  return (
    <BusinessContext.Provider
      value={{
        selectedBusiness,
        setSelectedBusiness,
        businesses,
        setBusinesses,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};