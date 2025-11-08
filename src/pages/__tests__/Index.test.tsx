import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Index from "../Index";

// mocks for hooks
const mockTriggerConfetti = jest.fn();
const mockPlaySound = jest.fn();

jest.mock("@/hooks/useConfetti", () => ({
  useConfetti: () => ({ triggerConfetti: mockTriggerConfetti }),
}));

jest.mock("@/hooks/useSound", () => ({
  useSound: () => ({ playSound: mockPlaySound }),
}));

// mock GiftBox to be a simple button that calls onClick and onOpen immediately
jest.mock("@/components/GiftBox", () => ({
  __esModule: true,
  default: (props: any) => (
    <button
      aria-label="Open gift box"
      onClick={() => {
        props.onClick?.();
        props.onOpen?.();
      }}
    >
      {props.giftEmoji ?? "💎"}
    </button>
  ),
}));

// mock ResetButton to a simple button with text "Reset"
jest.mock("@/components/ResetButton", () => ({
  __esModule: true,
  default: (props: any) => <button onClick={props.onClick}>Reset</button>,
}));

describe("Index page (Hulugift)", () => {
  beforeEach(() => {
    mockTriggerConfetti.mockClear();
    mockPlaySound.mockClear();
  });

  test("renders title and initial prompt", () => {
    render(<Index />);

    expect(screen.getByText(/Hulugift/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Click the gift box to reveal your surprise/i)
    ).toBeInTheDocument();
  });

  test("opens gift: triggers confetti and plays sound", async () => {
    render(<Index />);

    const openBtn = screen.getByRole("button", { name: /open gift box/i });
    fireEvent.click(openBtn);

    await waitFor(() => {
      expect(mockTriggerConfetti).toHaveBeenCalledTimes(1);
      expect(mockPlaySound).toHaveBeenCalledWith(false); // initial isMuted = false
    });

    // Reset button (mock) should appear after opening
    expect(screen.getByText("Reset")).toBeInTheDocument();

    // Header text updates when open
    expect(screen.getByText(/Enjoy your surprise!/i)).toBeInTheDocument();
  });

  test("mute toggle toggles aria-label", () => {
    render(<Index />);

    const muteBtn = screen.getByRole("button", { name: /mute sound/i });
    expect(muteBtn).toBeInTheDocument();

    fireEvent.click(muteBtn);

    // after click, label changes to Unmute sound
    expect(
      screen.getByRole("button", { name: /unmute sound/i })
    ).toBeInTheDocument();
  });
});
