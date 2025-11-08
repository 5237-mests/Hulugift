import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFound from "../NotFound";

describe("NotFound page", () => {
  test("renders 404 UI and return link", () => {
    render(
      <MemoryRouter initialEntries={["/some/missing"]}>
        <NotFound />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
    expect(screen.getByText(/Oops! Page not found/i)).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /Return to Home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });

  test("logs console.error with attempted pathname", () => {
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});
    const attempted = "/does-not-exist";

    render(
      <MemoryRouter initialEntries={[attempted]}>
        <NotFound />
      </MemoryRouter>
    );

    expect(spy).toHaveBeenCalledWith(
      expect.stringContaining(
        "404 Error: User attempted to access non-existent route:"
      ),
      attempted
    );

    spy.mockRestore();
  });
});
