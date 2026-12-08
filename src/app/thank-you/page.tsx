import type { Metadata } from 'next';
import { ThankYouClient } from '@/components/ThankYouClient';

export const metadata: Metadata = {
  title: 'Enquiry Received | Doctor of Business Administration | LearnifyOps',
  description: 'Thank you for your enquiry about doctoral study or honorary recognition with LearnifyOps.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}
