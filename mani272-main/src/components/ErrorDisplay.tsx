import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorDisplay = ({ message, onRetry }: ErrorDisplayProps) => {
  return (
    <div className="py-20 px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="glass-card rounded-2xl p-8 border border-destructive/30">
          <AlertCircle className="w-16 h-16 mx-auto text-destructive mb-4" />
          <h3 className="font-orbitron text-xl font-bold text-destructive mb-2">
            Error Occurred
          </h3>
          <p className="text-muted-foreground mb-6">{message}</p>
          {onRetry && (
            <Button variant="outline" onClick={onRetry}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
