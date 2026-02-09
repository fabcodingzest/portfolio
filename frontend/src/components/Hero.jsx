import React, { useEffect, useState, Suspense } from 'react';
import { Github, Linkedin, Mail, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../data/mock';
import DeveloperScene3D from './DeveloperScene3D';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = portfolioData.personal.title;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20">
        {/* Floating 3D Elements */}
        <div className="floating-element absolute top-20 left-10 w-32 h-32 rounded-full bg-[#00D9FF]/20 blur-3xl"></div>
        <div className="floating-element-delayed absolute bottom-40 right-20 w-40 h-40 rounded-full bg-[#00D9FF]/20 blur-3xl"></div>
        <div className="floating-element absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-[#FF6B35]/15 blur-2xl"></div>
        <div className="floating-element-delayed absolute top-40 right-1/3 w-36 h-36 rounded-full bg-[#00D9FF]/15 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Greeting */}
            <div className="mb-4 animate-fade-in-down">
              <span className="text-[#00D9FF] text-sm sm:text-base font-medium tracking-wide">
                Hi there, I'm
              </span>
            </div>

            {/* Name */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-down animation-delay-200">
              {portfolioData.personal.name}
            </h1>

            {/* Typing Effect Title */}
            <div className="h-10 sm:h-12 mb-4 animate-fade-in-down animation-delay-400">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-muted-foreground">
                {displayedText}
                <span className="animate-pulse">|</span>
              </h2>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-muted-foreground mb-8 animate-fade-in-up animation-delay-600">
              {portfolioData.personal.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 animate-fade-in-up animation-delay-800">
              <Button
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="bg-[#00D9FF] text-black hover:bg-[#00D9FF]/90 font-medium px-8"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10 font-medium px-8"
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 justify-center lg:justify-start animate-fade-in-up animation-delay-1000">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-[#00D9FF] transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-[#00D9FF] transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-muted-foreground hover:text-[#00D9FF] transition-all hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right Side - 3D Scene */}
          <div className="order-1 lg:order-2 animate-fade-in-up animation-delay-400">
            <div className="relative w-full aspect-square lg:aspect-auto lg:h-[500px] rounded-2xl overflow-hidden border border-border/50 bg-card/30 backdrop-blur-sm">
              <Suspense
                fallback={
                  <div className="flex items-center justify-center h-full">
                    <Loader2 className="w-8 h-8 animate-spin text-[#00D9FF]" />
                  </div>
                }
              >
                <DeveloperScene3D />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
