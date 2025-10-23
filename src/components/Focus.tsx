import { FunctionComponent, useRef } from "react";

interface FocusProps {}

const Focus: FunctionComponent<FocusProps> = () => {
  let inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    (inputRef.current as HTMLInputElement).focus();
    (inputRef.current as HTMLInputElement).value = "margol";
  };

  return (
    <>
      <input type="text" ref={inputRef} />
      <button className="btn btn-info ms-2" onClick={handleFocus}>
        Focus
      </button>
    </>
  );
};

export default Focus;
