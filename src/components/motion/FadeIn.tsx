type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Static wrapper. Entrance motion used to hide the first paint with opacity 0. */
export function FadeIn({ children, className }: FadeInProps) {
  return <div className={className}>{children}</div>;
}
