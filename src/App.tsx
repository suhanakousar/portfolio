import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import { useEffect } from "react";
import { useCursor } from "./lib/cursor";
import { useTheme } from "./lib/theme";
import CustomCursor from "./components/custom-cursor";
// Import sound system components
import { SoundProvider } from "./components/sound-manager";
import SoundToggle from "./components/sound-manager";

function Router() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { cursorEnabled, cursorPosition, cursorVariant } = useCursor();
  const { theme } = useTheme();
  
  useEffect(() => {
    document.body.className = theme === 'dark' ? '' : 'light';
  }, [theme]);
  
  return (
    <QueryClientProvider client={queryClient}>
      {/* Wrap the entire app with the SoundProvider */}
      <SoundProvider>
        <div>
          {cursorEnabled && <CustomCursor position={cursorPosition} variant={cursorVariant} />}
          <Router />
          <Toaster />
          <SoundToggle />
        </div>
      </SoundProvider>
    </QueryClientProvider>
  );
}

export default App;
