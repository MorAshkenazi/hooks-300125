import { FunctionComponent, useReducer } from "react";

interface CounterProps {}

// הסטייט הראשוני, ברירת מחדל
const initialState: number = 0;

// בורר המצבים/פעולות שנרצה לבצע על הסטייט
const reducer = (state: number, action: string) => {
  switch (action) {
    case "inc":
      return state + 1;
    case "dec":
      return state - 1;
    case "reset":
      return initialState;
    default:
      return state;
  }
};

const Counter: FunctionComponent<CounterProps> = () => {
  const [count, changeCount] = useReducer(reducer, initialState);
  return (
    <>
      <div>Count is {count}</div>
      <button className="btn btn-success" onClick={() => changeCount("inc")}>
        inc
      </button>
      <button className="btn btn-danger" onClick={() => changeCount("dec")}>
        dec
      </button>
      <button
        className="btn btn-secondary"
        onClick={() => changeCount("reset")}
      >
        reset
      </button>
    </>
  );
};

export default Counter;
