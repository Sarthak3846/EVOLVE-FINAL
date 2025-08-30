import { NextResponse } from 'next/server';
import { Job } from '@/types';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // Simulate job completion after 5 seconds
  const jobStartTime = parseInt(id.split('-')[1]);
  const elapsed = Date.now() - jobStartTime;
  const isComplete = elapsed > 5000;
  
  let job: Job;
  
  if (isComplete) {
    job = {
      id,
      status: 'done',
      resultUrl: `/assets/evolved-${id}.jpg`,
      createdAt: new Date(jobStartTime).toISOString(),
      updatedAt: new Date().toISOString()
    };
  } else {
    job = {
      id,
      status: elapsed > 2000 ? 'processing' : 'pending',
      createdAt: new Date(jobStartTime).toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
  
  return NextResponse.json(job);
}
