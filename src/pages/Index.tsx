import { useState } from "react";
import GiftBox from "@/components/GiftBox";
import ResetButton from "@/components/ResetButton";
import { useConfetti } from "@/hooks/useConfetti";
import { useSound } from "@/hooks/useSound";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const { triggerConfetti } = useConfetti();
  const { playSound } = useSound();

  const handleOpenGift = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleGiftOpened = () => {
    triggerConfetti();
    playSound(isMuted);
  };

  const handleReset = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsMuted(!isMuted)}
        className="absolute top-4 right-4"
        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
      >
        {isMuted ? (
          <VolumeX className="h-5 w-5" />
        ) : (
          <Volume2 className="h-5 w-5" />
        )}
      </Button>

      <div className="text-center space-y-8">
        <div className="space-y-2 top-0 fixed mt-4">
          <h1 className="text-4xl font-bold text-foreground mb-2">Hulugift</h1>
          <p className="text-muted-foreground">
            {isOpen
              ? "Enjoy your surprise!"
              : "Click the gift box to reveal your surprise"}
          </p>
        </div>

        <GiftBox
          isOpen={isOpen}
          onClick={handleOpenGift}
          onOpen={handleGiftOpened}
          giftEmoji="💎" // you can change this to 🎉 , ❤️, 🐱, etc.
        />

        <div className="bottom-0 fixed mb-4">
          {isOpen && <ResetButton onClick={handleReset} />}
        </div>
      </div>
    </div>
  );
};

export default Index;
