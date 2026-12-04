import { MotionConfig } from "motion/react";
import AppRouter from "./routes/AppRouter";

export default function App() {
  // reducedMotion="user": if someone turned on "reduce motion" in their phone/OS settings,
  // all Motion animations become instant for them.
  return (
    <MotionConfig reducedMotion="user">
      <AppRouter />
    </MotionConfig>
  );
}
