import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

interface ResetButtonProps {
  onClick: () => void;
}

const ResetButton = ({ onClick }: ResetButtonProps) => {
  return (
    <Button
      onClick={onClick}
      variant="outline"
      size="lg"
      className="mt-8 bg-red-50"
    >
      <RotateCcw className="mr-2 h-4 w-4" />
      Reset
    </Button>
  );
};

export default ResetButton;
