import { Leaf } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-md">
            <Leaf className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">EcoScan</h1>
            <p className="text-sm text-muted-foreground">Plant Disease Detection</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
