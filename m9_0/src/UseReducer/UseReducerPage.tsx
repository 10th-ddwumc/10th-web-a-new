import React, { useState, useReducer } from "react";
import type { JSX } from "react";
import type { 
  ICounterState, CounterAction, 
  ICompanyState, CompanyAction 
} from "./types";

const initialCounterState: ICounterState = { counter: 0 };

function counterReducer(state: ICounterState, action: CounterAction): ICounterState {
  switch (action.type) {
    case "INCREASE":
      return { 
        ...state, 
        counter: state.counter + (action.payload ?? 1) 
      };
    case "DECREASE":
      return { ...state, counter: state.counter - 1 };
    case "RESET_TO_ZERO":
      return { ...state, counter: 0 };
    default:
      return state;
  }
}

const initialCompanyState: ICompanyState = {
  department: "Software Developer",
  error: null,
};

function companyReducer(state: ICompanyState, action: CompanyAction): ICompanyState {
  switch (action.type) {
    case "CHANGE_DEPARTMENT": {
      const newDept = action.payload;
      const hasError = newDept !== "Card Maker";

      if (hasError) {
        return {
          ...state,
          error: "Card Maker만 입력 가능합니다. (거부권 행사)",
        };
      }

      return {
        ...state,
        department: newDept,
        error: null,
      };
    }
    case "RESET":
      return initialCompanyState;
    default:
      return state;
  }
}

export default function UseReducerPage(): JSX.Element {
  const [useStateCount, setUseStateCount] = useState<number>(0);
  const [counterState, counterDispatch] = useReducer(counterReducer, initialCounterState);

  const [inputDept, setInputDept] = useState<string>("");
  const [companyState, companyDispatch] = useReducer(companyReducer, initialCompanyState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputDept(e.target.value);
  };

  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "40px" }}>
      <div style={{ display: "flex", gap: "80px" }}>
        <div>
          <h2>1. useState 훅 사용</h2>
          <h3>카운트: {useStateCount}</h3>
          <button onClick={() => setUseStateCount(useStateCount + 1)}>Increase</button>
        </div>

        <div>
          <h2>2. useReducer 훅 사용</h2>
          <h3>카운트: {counterState.counter}</h3>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => counterDispatch({ type: "INCREASE", payload: 3 })}>
              Increase (+3)
            </button>
            <button onClick={() => counterDispatch({ type: "DECREASE" })}>
              Decrease
            </button>
            <button onClick={() => counterDispatch({ type: "RESET_TO_ZERO" })}>
              Reset
            </button>
          </div>
        </div>
      </div>

      <hr />

      <div>
        <h2>3. 복잡한 비즈니스 로직 관리 (useReducer)</h2>
        <h3>현재 직무: <span style={{ color: "blue" }}>{companyState.department}</span></h3>
        
        {companyState.error && (
          <p style={{ color: "red", fontWeight: "bold" }}>{companyState.error}</p>
        )}

        <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={inputDept}
            onChange={handleInputChange}
            placeholder="변경하고 싶은 직무를 입력해 주세요."
            style={{ width: "300px", padding: "5px" }}
          />
          <button 
            onClick={() => companyDispatch({ type: "CHANGE_DEPARTMENT", payload: inputDept })}
          >
            직무 변경하기
          </button>
        </div>
      </div>
    </div>
  );
}