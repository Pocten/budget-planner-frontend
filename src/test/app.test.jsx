import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { App } from "../App";
import { remainingBudget, today } from "../const/money";
import { PENDING_INVITE } from "../const/session";

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

beforeEach(() => sessionStorage.clear());
afterEach(cleanup);

describe("signed out", () => {
  it("shows the sign-in form on any unknown address", () => {
    open("/dashboards");
    expect(screen.getByText("Welcome back to Budget Planner")).toBeTruthy();
  });

  it("remembers an invite link until the person signs in", () => {
    open("/invite/7/abc");
    expect(sessionStorage.getItem(PENDING_INVITE)).toBeTruthy();
  });

  it("accepts an address with a dot in it and rejects a short password", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    open("/register");
    fireEvent.change(screen.getByPlaceholderText("User Name"), { target: { value: "anna" } });
    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "anna.new+home@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Password"), { target: { value: "123" } });
    fireEvent.click(screen.getByText("Sign Up"));
    expect(screen.queryByText("Email is not valid.")).toBeNull();
    expect(screen.getByText("Password must be at least 6 characters long.")).toBeTruthy();
  });
});

describe("budget arithmetic", () => {
  const budget = { totalAmount: 500, startDate: "2027-05-01", endDate: "2027-05-31" };

  it("counts records of the first and the last day, and nothing outside", () => {
    const records = [
      { date: "2027-05-01T00:00:00", amount: 100, type: "EXPENSE" },
      { date: "2027-05-31T23:00:00", amount: 50, type: "EXPENSE" },
      { date: "2027-06-01T00:00:00", amount: 999, type: "EXPENSE" },
      { date: "2027-05-10T00:00:00", amount: 20, type: "INCOME" },
    ];
    expect(remainingBudget(budget, records)).toBe(370);
  });

  it("gives today as a date field value", () => {
    expect(today()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
