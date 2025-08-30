
import { useQuery } from '@tanstack/react-query';
import { User } from '@/types';

const fetchUser = async (): Promise<User> => {
  const response = await fetch('/api/mock/user');
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  return response.json();
};

export const useUserQuery = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: fetchUser,
    staleTime: 60 * 1000, // 1 minute
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
};
