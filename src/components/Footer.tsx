const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary px-6 py-10">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-display text-lg font-semibold text-foreground">Uttrarnas värld</p>
        <p className="mt-2 text-sm text-muted-foreground">
          En hemsida tillägnad våra mest charmiga vattendjur 🦦
        </p>
        <p className="mt-4 text-xs text-muted-foreground/70">
          © {new Date().getFullYear()} Uttrarnas värld
        </p>
      </div>
    </footer>
  );
};

export default Footer;
