import { FunctionComponent, useEffect, useRef, useState } from "react";

interface HomeProps {}

const Home: FunctionComponent<HomeProps> = () => {
  const [name, setName] = useState<string>("Mor Ashkenazi");
  const counter = useRef<number>(0);

  useEffect(() => {
    // counter++
    counter.current++;
  });

  return (
    <>
      <p>Home rendered {counter.current} times</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </>
  );
};

export default Home;
