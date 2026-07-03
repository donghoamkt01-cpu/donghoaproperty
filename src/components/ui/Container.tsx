type ContainerProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  className?: string;
};

export default function Container({ children, className = "", ...props }: ContainerProps) {
  return (
    <section className={`${className} px-4 mx-auto container`} {...props}>
      {children}
    </section>
  );
}
