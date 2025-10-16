import AppNavigator from "./src/navigation/AppNavigator";
import FrameView from "./src/components/FrameView";

export default function App() {
  return (
    <FrameView>
      <AppNavigator />
    </FrameView>
  );
}
