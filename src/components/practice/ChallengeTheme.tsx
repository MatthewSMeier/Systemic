"use client";

import { Challenge } from "@/types/challenge";

interface Props {
  challenge: Challenge;
  children: React.ReactNode;
}

export default function ChallengeTheme({
  challenge,
  children,
}: Props) {
  const theme = challenge.theme;

  return (
    <div
      style={
        {
          "--challenge-primary": theme.primary,
          "--challenge-primary-hover": theme.primaryHover,
          "--challenge-primary-light": theme.primaryLight,
          "--challenge-border": theme.border,
          "--challenge-text": theme.text,
        } as React.CSSProperties
      }
      className="min-h-screen"
    >
      {children}
    </div>
  );
}