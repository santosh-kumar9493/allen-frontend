import { useSetRecoilState } from "recoil";
import countState from "../atoms/countState";

export default function Decrease() {
  const setCount = useSetRecoilState(countState);

  return (
    <button onClick={() => setCount(c => c - 1)}>
      Decrease
    </button>
  );
}
