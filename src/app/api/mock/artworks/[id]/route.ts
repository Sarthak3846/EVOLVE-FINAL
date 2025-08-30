import { NextResponse } from 'next/server';
import { mockArtworks } from '@/data/mocks/artworks';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const artwork = mockArtworks.find(art => art.id === id);
  
  if (!artwork) {
    return NextResponse.json(
      { error: 'Artwork not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(artwork);
}
