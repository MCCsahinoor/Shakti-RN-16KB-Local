import React, { createContext, useMemo, useState, useContext, useEffect } from "react"; 

interface IColorMixerQuotationDetailsContextType {
    favColorPlate: any[];
    refreshFavColorPlate: (data: any) => void;
    updateFavColorPlate: (id: string, newQuantity: number) => void;
    removeFavColorPlate: (id: string) => void;
    totalColorPlate: number;
    calculateTotalColorPlate: () => void;
    selectedColorPlate: any[];
    updateCart: (data: any) => void;
    removeCart: (data: any) => void;
    clearCart: () => void;
    updateFormulaData: (id: string, newQuantity: number) => void;
    calculateTotalFormula: (data: any) => void;
    setTotalFormula: (total: number) => void;
    totalFormula: number;
}

export const useColorMixerQuotationDetailsContext = createContext<IColorMixerQuotationDetailsContextType | null>(null);

export const FavColorPlate = ({ children }: { children: React.ReactNode }) => {
    const [favColorPlate, setFavColorPlate] = useState<any[]>([]);
    const [totalColorPlate, setTotalColorPlate] = useState<number>(0);
    const [selectedColorPlate, setSelectedColorPlate] = useState<any[]>([]);
    const [totalFormula, setTotalFormula] = useState<number>(0);

    // Store data
    const refreshFavColorPlate = (data: any) => {
        setFavColorPlate(data);
        const total = data.reduce((acc: any, item: any) => acc + (item.quantity * (item.baseMrp + item.total)), 0);
        setTotalColorPlate(total);
    };

    // Update data
    const updateFavColorPlate = (id: string, newQuantity: number) => {
        setFavColorPlate(favColorPlate.map(product => product.uniqueId === id ? {
            ...product,
            quantity: newQuantity,
            netTotal: product.finalPrice * newQuantity
        } : product));
        calculateTotalColorPlate();
    };

    const calculateTotalColorPlate = () => {
        const total = favColorPlate.reduce((acc, item) => acc + (item.quantity * (item.baseMrp + item.total)), 0);
        setTotalColorPlate(total);
    };

    // Delete data
    const removeFavColorPlate = (data: any) => {
        setFavColorPlate(favColorPlate.filter(item => item.uniqueId !== data));
    };

    // ********* FORMULA CREATION START ********* //
    const updateCart = (data: any) => {
        if (Array.isArray(data)) {
            const processedData = data.map(item => ({
                ...item,
                netTotal: (item.finalPrice || item.baseMrp) * (item.quantity || 1)
            }));
            setSelectedColorPlate(prev => [...prev, ...processedData]);
        } else {
            const processedData = {
                ...data,
                netTotal: (data.finalPrice || data.baseMrp) * (data.quantity || 1)
            };
            setSelectedColorPlate(prev => [...prev, processedData]);
        } 
    };

    const removeCart = (id: string) => {
        setSelectedColorPlate(selectedColorPlate.filter(item => item.uniqueId !== id)); 
    };

    const clearCart = () => {
        setSelectedColorPlate([]);
    };

    const updateFormulaData = (id: string, newQuantity: number) => {
        const updatedSelectedColorPlate = selectedColorPlate.map(product => product.uniqueId === id ? {
            ...product,
            quantity: newQuantity,
            netTotal: product.finalPrice * newQuantity
        } : product);
        setSelectedColorPlate(updatedSelectedColorPlate); 
    };

    useEffect(() => {
        calculateTotalFormula(selectedColorPlate);
    }, [selectedColorPlate]);

    const calculateTotalFormula = (data: any) => {
        const totalNetTotal = data.reduce((sum: any, item: any) => sum + (item.netTotal || 0), 0);
        setTotalFormula(totalNetTotal);
    };

    // ********* FORMULA CREATION END ********* //

    const useColorMixerQuotationDetailsContextValue = useMemo(() => ({
        favColorPlate,
        setFavColorPlate,
        refreshFavColorPlate,
        updateFavColorPlate,
        removeFavColorPlate,
        totalColorPlate,
        calculateTotalColorPlate,
        selectedColorPlate,
        updateCart,
        removeCart,
        clearCart,
        updateFormulaData,
        calculateTotalFormula,
        setTotalFormula,
        totalFormula
    }), [favColorPlate, selectedColorPlate, totalFormula]);

    return (
        <useColorMixerQuotationDetailsContext.Provider value={useColorMixerQuotationDetailsContextValue}>
            {children}
        </useColorMixerQuotationDetailsContext.Provider>
    );
};

export const colorMixerQuotationDetailsContext = () => {
    const context = useContext(useColorMixerQuotationDetailsContext);
    if (!context) {
        throw new Error("useScanContext must be used within a Color Mixer Quotation Details");
    }
    return context;
}; 