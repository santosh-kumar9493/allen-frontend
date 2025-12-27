import { useSetRecoilState } from "recoil";
import countState from "../atoms/countState";

export default function Increase() {
  const setCount = useSetRecoilState(countState);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Increase
    </button>
  );
}
