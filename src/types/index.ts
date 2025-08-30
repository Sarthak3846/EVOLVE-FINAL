export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Evolution {
  id: string;
  step: number;
  prompt: string;
  imageUrl: string;
  createdAt: string;
  params?: {
    steps?: number;
    guidanceScale?: number;
    strength?: number;
    seed?: number;
  };
}

export interface Artwork {
  id: string;
  ownerId: string;
  title: string;
  baseImageUrl: string;
  coverImageUrl: string;
  public: boolean;
  evolutions: Evolution[];
  createdAt?: string;
}

export interface Job {
  id: string;
  status: 'pending' | 'processing' | 'done' | 'failed';
  resultUrl?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  hasNextPage: boolean;
}

export interface EvolveRequest {
  artworkId: string;
  prompt: string;
  params?: {
    steps?: number;
    guidanceScale?: number;
    strength?: number;
    seed?: number;
  };
}

export interface EvolveResponse {
  jobId: string;
}
