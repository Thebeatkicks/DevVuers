import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/vue";
import ElevationProfile from "./ElevationProfile.vue";
import type { TourLog } from "@utpost/shared";

const log = (extra: Partial<TourLog>): TourLog => ({
  id: 1,
  tour_id: 1,
  recorded_at: "2026-06-01T10:00:00Z",
  lat: 59.3,
  lon: 18.0,
  elevation_m: 100,
  heart_rate: null,
  note: null,
  ...extra,
});

const renderProfile = (logs: TourLog[]) =>
  render(ElevationProfile, { props: { logs } });

const FALLBACK = /inte tillräckligt med höjddata/;

describe("ElevationProfile", () => {
  it("ritar en graf med min- och maxhöjd när det finns höjddata", () => {
    renderProfile([
      log({ id: 1, recorded_at: "2026-06-01T10:00:00Z", elevation_m: 120 }),
      log({ id: 2, recorded_at: "2026-06-01T10:10:00Z", elevation_m: 340 }),
      log({ id: 3, recorded_at: "2026-06-01T10:20:00Z", elevation_m: 210 }),
    ]);

    expect(
      screen.getByRole("img", {
        name: "Höjdprofil från 120 till 340 meter över havet",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("340 m")).toBeInTheDocument();
    expect(screen.getByText("120 m")).toBeInTheDocument();
    expect(screen.queryByText(FALLBACK)).toBeNull();
  });

  it("visar en förklaring i stället för en graf utan mätpunkter", () => {
    renderProfile([]);

    expect(screen.getByText(FALLBACK)).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("kan inte rita en linje av en enda punkt", () => {
    renderProfile([log({})]);

    expect(screen.getByText(FALLBACK)).toBeInTheDocument();
  });

  it("hoppar över mätpunkter som saknar höjd", () => {
    renderProfile([
      log({ id: 1, recorded_at: "2026-06-01T10:00:00Z", elevation_m: 50 }),
      log({ id: 2, recorded_at: "2026-06-01T10:05:00Z", elevation_m: null }),
      log({ id: 3, recorded_at: "2026-06-01T10:10:00Z", elevation_m: 80 }),
    ]);

    expect(
      screen.getByRole("img", {
        name: "Höjdprofil från 50 till 80 meter över havet",
      }),
    ).toBeInTheDocument();
  });

  it("visar förklaringen när för få punkter har höjd", () => {
    renderProfile([
      log({ id: 1, elevation_m: 50 }),
      log({ id: 2, elevation_m: null }),
    ]);

    expect(screen.getByText(FALLBACK)).toBeInTheDocument();
  });

  it("ritar en rak linje och ger inga NaN vid helt platt höjd", () => {
    const { container } = renderProfile([
      log({ id: 1, recorded_at: "2026-06-01T10:00:00Z", elevation_m: 200 }),
      log({ id: 2, recorded_at: "2026-06-01T10:10:00Z", elevation_m: 200 }),
    ]);

    const d = container.querySelector("path")?.getAttribute("d") ?? "";
    expect(d).not.toBe("");
    expect(d).not.toContain("NaN");
  });

  it("sorterar mätpunkterna på tid även om de kommer i fel ordning", () => {
    const { container } = renderProfile([
      log({ id: 2, recorded_at: "2026-06-01T10:10:00Z", elevation_m: 300 }),
      log({ id: 1, recorded_at: "2026-06-01T10:00:00Z", elevation_m: 100 }),
    ]);

    // Första punkten (M) ska vara den tidigaste, alltså längst ner till vänster
    const d = container.querySelector("path")?.getAttribute("d") ?? "";
    expect(d.startsWith("M24.0,176.0")).toBe(true);
  });
});
