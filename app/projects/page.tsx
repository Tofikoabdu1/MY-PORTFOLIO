import { Suspense } from 'react';
import { ProjectDetailClient } from '@/components/ProjectDetailClient';

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface text-subtle flex items-center justify-center font-label text-[12px]">
          Loading project stage...
        </div>
      }
    >
      <ProjectDetailClient />
    </Suspense>
  );
}
