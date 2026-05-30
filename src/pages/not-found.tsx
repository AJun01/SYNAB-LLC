import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-6">
      <p className="font-mono text-primary text-sm mb-4">// ERROR 404</p>
      <h1 className="text-6xl font-bold mb-3">Route not found</h1>
      <p className="text-muted-foreground font-mono max-w-md mb-8">
        {"The requested path returned a null pointer. No handler registered."}
      </p>
      <Button asChild variant="outline">
        <Link href="/">Return_Home</Link>
      </Button>
    </main>
  );
}
