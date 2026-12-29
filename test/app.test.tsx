import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { App } from "../src/App";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const click = (name: string | RegExp) => userEvent.click(screen.getByRole("button", { name }));

async function give(stone: string) {
  await click(new RegExp(`^${stone} Stone`));
  await click(`Give the ${stone} Stone`);
  await click("Yes, evolve");
}

it("plays a perfect game", async () => {
  render(<App />);
  for (const stone of ["Water", "Fire", "Thunder", "Leaf"]) {
    await give(stone);
    await click("Next Eevee");
  }
  await give("Ice");
  expect(screen.getByRole("heading", { name: "Eevee evolved into Glaceon!" })).toBeTruthy();
  await click("See final score");

  expect(screen.getByText("Final score: 70")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("You granted 5 of 5 wishes. Your rank is Stone Master.");

  await click("Play again");
  expect(screen.getByText("Eevee 1 of 5")).toBeTruthy();
  expect(screen.getByText("Score: 0")).toBeTruthy();
});

it("asks before evolving, and lets the player pick another stone", async () => {
  render(<App />);
  await click(/^Fire Stone/);
  await click("Give the Fire Stone");
  expect(screen.getByRole("heading", { name: "Are you sure?" })).toBeTruthy();
  await click("Pick another stone");

  expect(screen.getByText("Eevee 1 of 5")).toBeTruthy();
  expect(screen.getByText("Score: 0")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Collection (0/5)" })).toBeTruthy();

  await give("Water");
  expect(screen.getByText("Wish granted! +10 points")).toBeTruthy();
});

it("explains a wrong choice", async () => {
  render(<App />);
  await give("Fire");
  expect(screen.getByRole("heading", { name: "Eevee evolved into Flareon!" })).toBeTruthy();
  expect(screen.getByRole("status").textContent).toContain("hoped for the Water Stone");
  expect(screen.getByText("Score: 0")).toBeTruthy();
});

it("keeps the collection after a reload, until it is cleared", async () => {
  const { unmount } = render(<App />);
  await give("Water");
  unmount();

  const reloaded = render(<App />);
  await click("Collection (1/5)");
  expect(screen.getByRole("heading", { name: "Vaporeon" })).toBeTruthy();
  await click("Clear collection");
  expect(screen.getByText("Your collection was cleared.")).toBeTruthy();
  expect(screen.getByText("0 of 5 evolutions discovered")).toBeTruthy();
  reloaded.unmount();

  render(<App />);
  await click("Collection (0/5)");
  expect(screen.queryByRole("heading", { name: "Vaporeon" })).toBeNull();
});

it("returns to the same Eevee after a look at the collection", async () => {
  render(<App />);
  await give("Water");
  await click("Next Eevee");
  await click("Collection (1/5)");
  await click("Play");
  expect(screen.getByText("Eevee 2 of 5")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Which stone should Eevee choose?" })).toBeTruthy();
});
