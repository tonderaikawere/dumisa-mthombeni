const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 bg-muted/30 border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted-foreground text-sm">
          © {currentYear} Dumisa Mthombeni. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs mt-2">
          Built with passion, creativity, and dedication to excellence.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
