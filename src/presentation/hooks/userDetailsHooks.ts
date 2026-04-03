import { useState, useCallback } from 'react';
import { GetUserDetailsUseCase } from '../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../infrastructure/repositories/AuthRepository/AuthRepository';
import { CommonToastModel } from '../utils/ToastMessageModel';

export const useUserDetails = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [userDetails, setUserDetails] = useState<any | null>(null);

    const fetchUserDetails = useCallback(async () => {
        const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());

        try {
            setIsLoading(true);
            const details = await getUserDetailsUseCase.execute();
            if (details) {
                setUserDetails(details);
                return details;
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        isLoading,
        userDetails,
        fetchUserDetails,
    };
};