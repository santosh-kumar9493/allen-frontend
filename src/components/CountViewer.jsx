import { useRecoilValue } from "recoil";
import countState from "../atoms/countState";

export default function CountViewer() {
  const count = useRecoilValue(countState);
  return <div>{count}</div>;
}
