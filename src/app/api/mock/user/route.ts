import { NextResponse } from 'next/server';
import { mockUser } from '@/data/mocks/user';

export async function GET() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return NextResponse.json(mockUser);
}
