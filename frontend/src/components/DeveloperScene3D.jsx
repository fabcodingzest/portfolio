import React from 'react';
import { Monitor, Code2, Coffee } from 'lucide-react';

const DeveloperScene3D = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      {/* Illustration of developer workspace */}
      <div className="relative w-full max-w-md">
        {/* Desk/Monitor */}
        <div className="relative transform hover:scale-105 transition-transform duration-300">
          {/* Monitor */}
          <div className="relative bg-gradient-to-br from-muted to-muted/50 rounded-lg p-4 border-2 border-[#00D9FF]/30 shadow-2xl">
            {/* Monitor Screen */}
            <div className="bg-background rounded-md p-4 aspect-video flex flex-col justify-between">
              {/* Code Editor Header */}
              <div className="flex gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              
              {/* VS Code Content */}
              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">const</span>
                  <span className="text-blue-400">developer</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-green-400">"Fabeha"</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">const</span>
                  <span className="text-blue-400">passion</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-orange-400">["React", "Mobile"]</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-400">buildAmazingThings</span>
                  <span className="text-yellow-400">(</span>
                  <span className="text-muted-foreground">)</span>
                </div>
              </div>
              
              {/* Terminal */}
              <div className="bg-black/50 rounded px-2 py-1 text-xs font-mono">
                <span className="text-green-400">➜</span>
                <span className="text-blue-400 ml-2">portfolio</span>
                <span className="text-muted-foreground ml-2">git:(main) ✓</span>
              </div>
            </div>
          </div>
          
          {/* Monitor Stand */}
          <div className="mx-auto w-24 h-3 bg-muted rounded-b-lg border-x-2 border-b-2 border-[#00D9FF]/30"></div>
          <div className="mx-auto w-32 h-2 bg-muted/50 rounded-full"></div>
        </div>
        
        {/* Floating Icons */}
        <div className="absolute -top-4 -left-4 animate-bounce">
          <div className="bg-[#00D9FF]/20 p-3 rounded-full backdrop-blur-sm border border-[#00D9FF]/50">
            <Code2 className="w-6 h-6 text-[#00D9FF]" />
          </div>
        </div>
        
        <div className="absolute -bottom-4 -right-4 animate-bounce animation-delay-400">
          <div className="bg-[#FF6B35]/20 p-3 rounded-full backdrop-blur-sm border border-[#FF6B35]/50">
            <Coffee className="w-6 h-6 text-[#FF6B35]" />
          </div>
        </div>
        
        <div className="absolute top-1/2 -right-8 animate-pulse">
          <div className="bg-purple-500/20 p-3 rounded-full backdrop-blur-sm border border-purple-500/50">
            <Monitor className="w-6 h-6 text-purple-400" />
          </div>
        </div>
      </div>
      
      {/* Note for custom 3D model */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-muted-foreground text-center px-4">
        <p className="opacity-50">Custom 3D scene placeholder</p>
      </div>
    </div>
  );
};

export default DeveloperScene3D;
