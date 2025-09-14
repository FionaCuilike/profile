'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '@/utils/constants';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useScrollSpy(NAVIGATION_ITEMS.map(item => item.href.slice(1)));

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8">
        {NAVIGATION_ITEMS.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollToSection(item.href)}
            className={cn(
              'text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400',
              activeSection === item.href.slice(1)
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300'
            )}
          >
            {item.name}
          </button>
        ))}
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="w-9 h-9 p-0"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span className="sr-only">Toggle menu</span>
        </Button>

        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-lg">
            <div className="px-4 py-2 space-y-2">
              {NAVIGATION_ITEMS.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={cn(
                    'block w-full text-left px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
                    activeSection === item.href.slice(1)
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950'
                      : 'text-gray-600 dark:text-gray-300'
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
