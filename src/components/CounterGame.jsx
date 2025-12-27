import CountViewer from "./CountViewer";
import Increase from "./Increase";
import Decrease from "./Decrease";

export default function CounterGame() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <CountViewer />
      <Increase />
      <Decrease />
    </div>
  );
}
