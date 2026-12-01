import { useEffect, useRef } from "react";
import { useRive } from "@rive-app/react-canvas";

export default function ThemeToggle({
  src,
  stateMachine = "State Machine 1",
  isDark,
  onThemeChange,
}) {
  const lampOnInput = useRef(null);
  const activeLampState = useRef("");
  const machineReady = useRef(false);
  const { rive, RiveComponent } = useRive({
    src,
    stateMachines: stateMachine,
    autoplay: true,
    automaticallyHandleEvents: true,
    onStateChange: (event) => {
      if (!machineReady.current) return;
      const activeStates = Array.isArray(event?.data) ? event.data : [event?.data];
      const lampState = activeStates.map((state) => String(state).toLowerCase()).find((state) => state.includes("lamp.on") || state.includes("lamp.off"));
      if (!lampState || lampState === activeLampState.current) return;
      activeLampState.current = lampState;
      if (lampState.includes("lamp.on")) {
        onThemeChange(false);
      } else {
        onThemeChange(true);
      }
    },
  });

  useEffect(() => {
    if (!rive) return;
    const input = (rive.stateMachineInputs(stateMachine) ?? []).find((stateMachineInput) => stateMachineInput.name === "lamp.on");
    if (!input) return;
    lampOnInput.current = input;
    input.value = !isDark;
    activeLampState.current = isDark ? "lamp.off" : "lamp.on";
    machineReady.current = true;
  }, [isDark, rive, stateMachine]);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    if (lampOnInput.current) lampOnInput.current.value = !nextIsDark;
    onThemeChange(nextIsDark);
  };

  return (
    <button
      type="button"
      className="theme-lamp-switch"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <RiveComponent className="theme-lamp-switch-animation" />
    </button>
  );
}
