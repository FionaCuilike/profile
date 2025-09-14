import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  children: React.ReactNode;
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, id, children, ...props }, ref) => (
    <section
      ref={ref}
      id={id}
      className={cn('py-24 px-4', className)}
      {...props}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  )
);
Section.displayName = 'Section';

export { Section };
