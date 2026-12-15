export interface RevenueCycleInput {
  type: 'monthly' | 'weekly' | 'custom';
  date: string;
  startDate?: string;
  endDate?: string;
}

export interface UpdateRevenueCycleInput extends Partial<RevenueCycleInput> {
  id: string;
}
