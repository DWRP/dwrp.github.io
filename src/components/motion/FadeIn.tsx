type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/**
 * CSS entrance. The exported HTML stays readable: motion is a stylesheet
 * animation, not an inline opacity of 0, and reduced motion disables it.
 */
export function FadeIn({ children, className, delay = 0, y = 24 }: FadeInProps) {
  return (
    <div
      className={className ? `fade-in ${className}` : "fade-in"}
      style={{
        animationDelay: `${delay}s`,
        ["--fade-y" as string]: `${y}px`,
      }}
    >
      {children}
    </div>
  );
}
