interface RevenueCycleProps {
  id: string;
  type: 'monthly' | 'weekly' | 'custom';
  date: string;
  userId: string;
  startDate?: string | null;
  endDate?: string | null;
}

class RevenueCycle {
  constructor(private readonly props: RevenueCycleProps) {}

  static create(props: OptionalFields<RevenueCycleProps, 'id'>): RevenueCycle {
    return new RevenueCycle({
      id: props.id ?? crypto.randomUUID(),
      type: props.type,
      date: props.date,
      userId: props.userId,
      startDate: props.startDate ?? null,
      endDate: props.endDate ?? null,
    });
  }

  get type() {
    return this.props.type;
  }

  get date() {
    return this.props.date;
  }

  get userId() {
    return this.props.userId;
  }

  get startDate() {
    return this.props.startDate;
  }

  get endDate() {
    return this.props.endDate;
  }

  update(input: Partial<Omit<RevenueCycleProps, 'userId'>>) {
    if (input.type) this.props.type = input.type;
    if (input.date) this.props.date = input.date;
    if (input.startDate) this.props.startDate = input.startDate;
    if (input.endDate) this.props.endDate = input.endDate;
  }

  toSnapshot() {
    const snapshot: OptionalFields<RevenueCycleProps, 'id'> = { ...this.props };
    delete snapshot.id;
    return snapshot;
  }

  toJson(): OmitOptional<RevenueCycleProps, 'id', 'userId'> {
    return {
      id: this.props.id,
      type: this.props.type,
      date: this.props.date,
      startDate: this.props.startDate,
      endDate: this.props.endDate,
    };
  }
}

export default RevenueCycle;
