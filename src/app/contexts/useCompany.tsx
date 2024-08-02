import { createClient } from '@supabase/supabase-js';
import { use, useEffect, useState } from 'react';
import supabase from "../../../lib/supabaseClient";
import { Company } from '../utils/interfaces';

// Create a Supabase client instance
const useCompany = () => {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loadingCompanies, setLoadingCompanies] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCompany = async () => {
            const { data, error } = await supabase
                .from('Companies')
                .select('*')
            if (error) {
                console.log('Error fetching company', error);
                setError(error.message as any);
                setLoadingCompanies(false);
            } else {
                setCompanies(data);
                setLoadingCompanies(false);
                //console.log('Company data:', data);
                
            }
        };

        fetchCompany();
    }, []);

    return { companies, loadingCompanies, error };
};

export default useCompany;