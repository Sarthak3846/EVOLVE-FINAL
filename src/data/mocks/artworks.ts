import { Artwork, Evolution } from '@/types';

export const mockArtworks: Artwork[] = [
  {
    id: 'artwork-1',
    ownerId: 'user-1',
    title: 'Galactic Dreamscape',
    baseImageUrl: '/assets/artwork-1.jpg',
    coverImageUrl: '/assets/artwork-1-cover.jpg',
    public: true,
    evolutions: [
      {
        id: 'evol-1-1',
        step: 1,
        prompt: 'A cosmic landscape with swirling nebulas and distant stars',
        imageUrl: '/assets/artwork-1-evol-1.jpg',
        createdAt: '2024-01-15T10:30:00Z',
        params: { steps: 50, guidanceScale: 7.5, strength: 0.8, seed: 42 }
      }
    ]
  },
  {
    id: 'artwork-2',
    ownerId: 'user-1',
    title: 'Neon City Nights',
    baseImageUrl: '/assets/artwork-2.jpg',
    coverImageUrl: '/assets/artwork-2-cover.jpg',
    public: true,
    evolutions: [
      {
        id: 'evol-2-1',
        step: 1,
        prompt: 'Cyberpunk cityscape with neon lights and rain',
        imageUrl: '/assets/artwork-2-evol-1.jpg',
        createdAt: '2024-01-14T15:45:00Z',
        params: { steps: 50, guidanceScale: 7.5, strength: 0.8, seed: 123 }
      }
    ]
  },
  {
    id: 'artwork-3',
    ownerId: 'user-2',
    title: 'Mystical Forest',
    baseImageUrl: '/assets/artwork-3.jpg',
    coverImageUrl: '/assets/artwork-3-cover.jpg',
    public: true,
    evolutions: [
      {
        id: 'evol-3-1',
        step: 1,
        prompt: 'Enchanted forest with glowing mushrooms and fairy lights',
        imageUrl: '/assets/artwork-3-evol-1.jpg',
        createdAt: '2024-01-13T09:20:00Z',
        params: { steps: 50, guidanceScale: 7.5, strength: 0.8, seed: 456 }
      }
    ]
  },
  {
    id: 'artwork-4',
    ownerId: 'user-3',
    title: 'Ocean Depths',
    baseImageUrl: '/assets/artwork-4.jpg',
    coverImageUrl: '/assets/artwork-4-cover.jpg',
    public: true,
    evolutions: [
      {
        id: 'evol-4-1',
        step: 1,
        prompt: 'Deep ocean scene with bioluminescent creatures',
        imageUrl: '/assets/artwork-4-evol-1.jpg',
        createdAt: '2024-01-12T14:15:00Z',
        params: { steps: 50, guidanceScale: 7.5, strength: 0.8, seed: 789 }
      }
    ]
  },
  {
    id: 'artwork-5',
    ownerId: 'user-1',
    title: 'Desert Mirage',
    baseImageUrl: '/assets/artwork-5.jpg',
    coverImageUrl: '/assets/artwork-5-cover.jpg',
    public: true,
    evolutions: [
      {
        id: 'evol-5-1',
        step: 1,
        prompt: 'Desert landscape with heat waves and distant mountains',
        imageUrl: '/assets/artwork-5-evol-1.jpg',
        createdAt: '2024-01-11T11:00:00Z',
        params: { steps: 50, guidanceScale: 7.5, strength: 0.8, seed: 321 }
      }
    ]
  },
  {
    id: 'artwork-6',
    ownerId: 'user-2',
    title: 'Steampunk Workshop',
    baseImageUrl: '/assets/artwork-6.jpg',
    coverImageUrl: '/assets/artwork-6-cover.jpg',
    public: true,
    evolutions: [
      {
        id: 'evol-6-1',
        step: 1,
        prompt: 'Victorian-era workshop with brass gears and steam pipes',
        imageUrl: '/assets/artwork-6-evol-1.jpg',
        createdAt: '2024-01-10T16:30:00Z',
        params: { steps: 50, guidanceScale: 7.5, strength: 0.8, seed: 654 }
      }
    ]
  }
];

// Gallery card sizes for masonry layout
export const cardSizes = {
  small: { width: 1, height: 1 },
  medium: { width: 2, height: 1 },
  large: { width: 2, height: 2 }
};

// Assign sizes to artworks for demo
export const artworkSizes: Record<string, 'small' | 'medium' | 'large'> = {
  'artwork-1': 'large',
  'artwork-2': 'medium',
  'artwork-3': 'small',
  'artwork-4': 'medium',
  'artwork-5': 'small',
  'artwork-6': 'large'
};
