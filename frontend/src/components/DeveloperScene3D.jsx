import React, { Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';

// Lazy load Spline component for better performance
const Spline = lazy(() => import('@splinetool/react-spline'));

const DeveloperScene3D = () => {
  return (
    <div className="relative w-full h-full min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-[#00D9FF]" />
          </div>
        }
      >
        {/* Spline 3D Scene - Replace with your custom scene URL */}
        <Spline
          scene="https://prod.spline.design/OZkmQq85u-hE9d0R/scene.splinecode"
          className="w-full h-full"
        />
      </Suspense>
    </div>
  );
};

export default DeveloperScene3D;
