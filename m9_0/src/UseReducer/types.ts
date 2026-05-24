export interface ICounterState {
  counter: number;
}

export type CounterAction =
  | { type: "INCREASE"; payload?: number }
  | { type: "DECREASE" }
  | { type: "RESET_TO_ZERO" };

export interface ICompanyState {
  department: string;
  error: string | null;
}

export type CompanyAction =
  | { type: "CHANGE_DEPARTMENT"; payload: string }
  | { type: "RESET" };