import { clsx } from 'clsx';

export interface PromoBannerProps {
  message: string;
  className?: string;
}

export const PromoBanner = ({ message, className }: PromoBannerProps) => (
  <div className={clsx('bg-indigo-600 py-2', className)} data-testid="promo-banner">
    <div className="container mx-auto px-4">
      <p className="text-white text-center text-sm">{message}</p>
    </div>
  </div>
);

export default PromoBanner;
