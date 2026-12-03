import { StrictMode } from "react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "../app/App";

afterEach(() => vi.useRealTimers());

function renderApp() { return render(<StrictMode><App /></StrictMode>); }
function next(count = 1) { for (let i = 0; i < count; i++) fireEvent.click(screen.getByRole("button", { name: "Next" })); }

describe("shared interactive shell", () => {
  it("opens the exception paused, with pending checks and accessible tabs", () => {
    renderApp();
    expect(screen.getByRole("tab", { name: /Transfer exceptions/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("heading", { name: "Registration differs" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getAllByText("Pending")).toHaveLength(3);
    expect(screen.getByText("Simulated demonstration · Synthetic data · Human review required")).toBeInTheDocument();
  });

  it("supports keyboard tab selection and resets to the default exception", async () => {
    const user = userEvent.setup();
    renderApp();
    const firstTab = screen.getByRole("tab", { name: /Transfer exceptions/ });
    firstTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /AI-release evidence/ })).toHaveFocus();
    expect(screen.getByRole("heading", { name: "Privacy evidence absent" })).toBeInTheDocument();
    await user.keyboard("{End}");
    expect(screen.getByRole("heading", { name: "Topic support missing" })).toBeInTheDocument();
    await user.keyboard("{Home}");
    expect(screen.getByRole("heading", { name: "Registration differs" })).toBeInTheDocument();
  });

  it("reveals calculated outcomes and reverses draft, evidence and check stages", () => {
    renderApp();
    next(4);
    expect(screen.getByText("Proposed next action · local draft only")).toBeInTheDocument();
    expect(screen.getByText(/For TR-102, propose clarification/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.queryByText("Proposed next action · local draft only")).not.toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Case workspace" })).getByRole("button", { name: "TR-102-E01" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.queryByRole("button", { name: "TR-102-E01" })).not.toBeInTheDocument();
    expect(screen.getByText("Failed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.queryByText("Failed")).not.toBeInTheDocument();
    expect(screen.getAllByText("Pending")).toHaveLength(3);
  });

  it("opens local evidence, highlights the source and returns to the summary", () => {
    renderApp();
    next(3);
    const findings = screen.getByRole("region", { name: "Checks & findings" });
    fireEvent.click(within(findings).getByRole("button", { name: "TR-102-E02" }));
    expect(screen.getByRole("heading", { name: "Receiving registration" })).toHaveFocus();
    expect(screen.getByRole("button", { name: /Receiving registration TR-102-E02/ })).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("SYNTHETIC HOLDER A TRUST")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("4 of 6");
    fireEvent.click(screen.getByRole("button", { name: "Case summary" }));
    expect(screen.getByRole("heading", { name: "Registration differs" })).toBeInTheDocument();
  });

  it("links findings to fictional rules and renders absent evidence without buttons", () => {
    renderApp();
    fireEvent.click(screen.getByRole("tab", { name: /AI-release evidence/ }));
    next(3);
    expect(screen.queryByRole("button", { name: /AI-202-E03/ })).not.toBeInTheDocument();
    expect(screen.getByText("Missing requirement · no artifact")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "View rule AI-RULES-01.privacy" }));
    expect(screen.getByRole("heading", { name: "Release evidence checklist" })).toBeInTheDocument();
    expect(screen.getByText("Privacy review must be present.")).toBeInTheDocument();
  });

  it("changes case, resets current case and leaves complete cases for human review", () => {
    renderApp();
    next(2);
    fireEvent.click(screen.getByRole("button", { name: /TR-101.*Complete packet/ }));
    expect(screen.getByRole("status")).toHaveTextContent("1 of 6");
    next(5);
    expect(screen.getByText("Ready for discussion")).toBeInTheDocument();
    expect(screen.getByText("Operations review required")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Replay" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("heading", { name: "Complete packet" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 6");
  });

  it.each(["Let’s discuss", "Sources & assumptions"])("pauses for %s and restores exact state and focus", async triggerName => {
    const user = userEvent.setup();
    renderApp();
    next(3);
    fireEvent.click(screen.getByRole("button", { name: /Transfer instruction TR-102-E01/ }));
    const trigger = screen.getByRole("button", { name: triggerName });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Return to demo" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole("heading", { name: "Transfer instruction" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("4 of 6");
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
  });

  it("dismisses discovery on native cancel (Escape)", () => {
    renderApp();
    fireEvent.click(screen.getByRole("button", { name: "Let’s discuss" }));
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { bubbles: false, cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Strict Mode timers", () => {
  it("advances once per 1.8 seconds, pauses immediately and stops at review", () => {
    vi.useFakeTimers();
    const view = renderApp();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => vi.advanceTimersByTime(1799));
    expect(screen.getByRole("status")).toHaveTextContent("1 of 6");
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("status")).toHaveTextContent("2 of 6");
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(vi.getTimerCount()).toBe(0);
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByRole("status")).toHaveTextContent("2 of 6");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    for (let i = 0; i < 4; i++) act(() => vi.advanceTimersByTime(1800));
    expect(screen.getByRole("status")).toHaveTextContent("6 of 6");
    expect(vi.getTimerCount()).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Replay" }));
    expect(screen.getByRole("status")).toHaveTextContent("1 of 6");
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each(["overlay", "evidence", "manual", "case", "workflow"] as const)("cancels the timer on %s interaction", interaction => {
    vi.useFakeTimers();
    renderApp();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => vi.advanceTimersByTime(1800));
    if (interaction === "overlay") {
      fireEvent.click(screen.getByRole("button", { name: "Let’s discuss" }));
      fireEvent.click(screen.getByRole("button", { name: "Return to demo" }));
    } else if (interaction === "evidence") {
      fireEvent.click(screen.getByRole("button", { name: /Transfer instruction TR-102-E01/ }));
    } else if (interaction === "manual") {
      next();
    } else if (interaction === "case") {
      fireEvent.click(screen.getByRole("button", { name: /TR-103.*Missing required items/ }));
    } else {
      fireEvent.click(screen.getByRole("tab", { name: /Research handoff/ }));
    }
    const priorStep = screen.getByRole("status").textContent;
    act(() => vi.advanceTimersByTime(7200));
    expect(screen.getByRole("status")).toHaveTextContent(priorStep!);
    expect(vi.getTimerCount()).toBe(0);
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
  });
});
