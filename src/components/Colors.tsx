import { FunctionComponent, useRef } from "react";

interface ColorsProps {}

const Colors: FunctionComponent<ColorsProps> = () => {
  const divRef = useRef<HTMLDivElement>(null);
  const changeDiv = () => {
    (divRef.current as HTMLDivElement).style.color = "blue";
    (divRef.current as HTMLDivElement).style.backgroundColor = "yellow";
  };
  return (
    <>
      <div ref={divRef} onClick={changeDiv}>
        Change style using useRef
      </div>
    </>
  );
};

export default Colors;
