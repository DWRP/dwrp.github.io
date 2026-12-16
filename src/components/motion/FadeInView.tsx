type FadeInViewProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Static wrapper so section content is in the exported HTML. */
export function FadeInView({ children, className }: FadeInViewProps) {
  return <div className={className}>{children}</div>;
}
