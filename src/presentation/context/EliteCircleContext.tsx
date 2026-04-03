import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { EliteCircleRepository } from '../../infrastructure/repositories/EliteCircle/EliteCircle.repository';
import { ECApplicableGetUseCase } from '../../domain/useCases/EliteCircle/ApplicableDataStore/ECApplicableGet.useCase';
import { ECApplicableSetUseCase } from '../../domain/useCases/EliteCircle/ApplicableDataStore/ECApplicableSet.useCase';

interface EliteCircleContextType {
    eCApplicableGoldOrNot: boolean | null;
    setECApplicableGoldOrNot: (value: boolean) => void;
    refreshECApplicableData: () => void;
}

const EliteCircleContext = createContext<EliteCircleContextType | undefined>(undefined);

const ECRepository = new EliteCircleRepository();
const ECApplicableGetData = new ECApplicableGetUseCase(ECRepository);
const ECApplicableSetData = new ECApplicableSetUseCase(ECRepository);

export const EliteCircleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [eCApplicableGoldOrNot, setECApplicableGoldOrNot] = useState<boolean | null>(null);

    const refreshECApplicableData = () => {
        const ECApplicableOrNot = ECApplicableGetData.execute();
        setECApplicableGoldOrNot(ECApplicableOrNot);
    };

    const setECApplicableGoldOrNotWithStorage = (value: boolean) => {
        ECApplicableSetData.execute(value);
        setECApplicableGoldOrNot(value);
    };

    useEffect(() => {
        refreshECApplicableData();
    }, []);

    return (
        <EliteCircleContext.Provider
            value={{
                eCApplicableGoldOrNot,
                setECApplicableGoldOrNot: setECApplicableGoldOrNotWithStorage,
                refreshECApplicableData,
            }}
        >
            {children}
        </EliteCircleContext.Provider>
    );
};

export const useEliteCircle = (): EliteCircleContextType => {
    const context = useContext(EliteCircleContext);
    if (context === undefined) {
        throw new Error('useEliteCircle must be used within an EliteCircleProvider');
    }
    return context;
}; 