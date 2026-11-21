import React, { useEffect, useRef } from 'react';
import { createApp, App as VueAppInstance } from 'vue';
import VueThemeWidget from './VueThemeWidget.vue';

interface VueContainerProps {
  primaryColor: string;
  accentColor: string;
  flyingHearts: boolean;
  flyingBalloons: boolean;
  onThemeUpdate: (colors: { primaryColor: string; accentColor: string; density: number }) => void;
  onToggleHearts: (active: boolean) => void;
  onToggleBalloons: (active: boolean) => void;
  onTriggerConfetti: () => void;
}

export const VueContainer: React.FC<VueContainerProps> = ({
  primaryColor,
  accentColor,
  flyingHearts,
  flyingBalloons,
  onThemeUpdate,
  onToggleHearts,
  onToggleBalloons,
  onTriggerConfetti,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const vueAppRef = useRef<VueAppInstance | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create Vue 3 application instance
    const app = createApp(VueThemeWidget, {
      primaryColor,
      accentColor,
      flyingHearts,
      flyingBalloons,
      onUpdateTheme: onThemeUpdate,
      onToggleHearts,
      onToggleBalloons,
      onTriggerConfetti,
    });

    app.mount(containerRef.current);
    vueAppRef.current = app;

    return () => {
      if (vueAppRef.current) {
        vueAppRef.current.unmount();
        vueAppRef.current = null;
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full my-4" />;
};
