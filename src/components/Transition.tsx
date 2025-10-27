import { FunctionComponent, useState, useTransition } from "react";

interface TransitionProps {}

const Transition: FunctionComponent<TransitionProps> = () => {
  const [isPending, startTransition] = useTransition();
  const [count, setCount] = useState<number>(0);

  const incCounter = () => {
    startTransition(() => {
      setCount(count + 1);
    });
  };
  return (
    <>
      {isPending && <div>Loading...</div>}
      <button className="btn btn-danger" onClick={incCounter}>
        {count}
      </button>
    </>
  );
};

export default Transition;
