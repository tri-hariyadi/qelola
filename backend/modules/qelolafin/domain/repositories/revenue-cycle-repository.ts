import RevenueCycle from '@qelolafin/domain/entities/revenue-cycle.entity';

interface RevenueCycleRepository {
  save(revenueCycle: RevenueCycle): Promise<void>;
  find(ownerId: string): Promise<RevenueCycle | null>;
  update(revenueId: string, revenueCycle: Partial<RevenueCycle>): Promise<void>;
}

export default RevenueCycleRepository;
