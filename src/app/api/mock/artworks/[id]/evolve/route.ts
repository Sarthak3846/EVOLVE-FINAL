import { NextResponse } from 'next/server';
import { EvolveRequest, EvolveResponse } from '@/types';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const body: EvolveRequest = await request.json();
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate a unique job ID
  const jobId = `job-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  const response: EvolveResponse = {
    jobId
  };
  
  return NextResponse.json(response);
}
