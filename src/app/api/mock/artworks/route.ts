import { NextResponse } from 'next/server';
import { mockArtworks } from '@/data/mocks/artworks';
import { PaginatedResponse, Artwork } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedArtworks = mockArtworks.slice(startIndex, endIndex);
  
  const response: PaginatedResponse<Artwork> = {
    data: paginatedArtworks,
    page,
    pageSize,
    total: mockArtworks.length,
    hasNextPage: endIndex < mockArtworks.length
  };
  
  return NextResponse.json(response);
}
