import React, { createContext, useMemo, useState, useContext } from "react";

interface IScanContextType {
    tokenData: string;
    setTokenData: (value: string) => void;
}

export const useScanContext = createContext<IScanContextType | null>(null);

export const ScanProvider = ({ children }: { children: React.ReactNode }) => {
    const [tokenData, setTokenData] = useState<string>("");

    const scanContextValue = useMemo(() => ({
        tokenData,
        setTokenData,
    }), [tokenData]);

    return (
        <useScanContext.Provider value={scanContextValue}>
            {children}
        </useScanContext.Provider>
    );
};

export const useTokenScanContext = () => {
    const context = useContext(useScanContext);
    if (!context) {
        throw new Error("useScanContext must be used within a ScanProvider");
    }
    return context;
}; 