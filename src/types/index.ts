export interface FormData {
  name: string;
  email: string;
  phone: string;
  plan: 'arcade' | 'advanced' | 'pro' | null;
  billingType: 'monthly' | 'yearly';
  addons: {
    onlineService: boolean;
    largerStorage: boolean;
    customizableProfile: boolean;
  };
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
}
