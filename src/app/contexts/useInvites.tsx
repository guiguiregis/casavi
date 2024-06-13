import supabase from "../../../lib/supabaseClient";
import { use, useEffect, useState } from 'react';

const useInvites = () => {
  const [invites, setInvites] = useState<any[]>([]);
  const [loadingInvites, setLoading] = useState(true);
  const [errorInvites, setError] = useState<unknown>(null);

  useEffect(() => {
    const fetchInvites = async () => {
      try {
        const { data, error } = await supabase
          .from('invites')
          .select('*');

        if (error) {
          throw error;
        }

        setInvites(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchInvites();
  }, []);

  return { invites, loadingInvites, errorInvites };
};

export default useInvites;