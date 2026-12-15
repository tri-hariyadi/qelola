declare type Any = any;

declare interface ILooseObject {
  [p: string]: Any;
}

declare type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

declare type OmitOptional<T, K extends keyof T, L extends keyof T> = Omit<T, K | L> & Partial<Pick<T, K>>;
