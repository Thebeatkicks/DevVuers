import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/vue";
import userEvent from "@testing-library/user-event";
import { createPinia, setActivePinia } from "pinia";
import RegisterView from "./RegisterView.vue";
import { post } from "../api";
import { getToken } from "../lib/token";
import { useAuthStore } from "../stores/auth";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("../api", () => ({ post: vi.fn() }));
vi.mock("@/router", () => ({ default: { push } }));
const mockedPost = vi.mocked(post);

const renderView = () =>
  render(RegisterView, {
    global: { stubs: { RouterLink: { template: "<a><slot /></a>" } } },
  });

const fillAndSubmit = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText("Visningsnamn"), "  Anna  ");
  await user.type(screen.getByLabelText("E-post"), "  anna@example.com  ");
  await user.type(screen.getByLabelText("Lösenord"), "hemligt123");
  await user.click(screen.getByRole("button", { name: "Skapa konto" }));
};

describe("RegisterView", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    useAuthStore().logout();
    mockedPost.mockReset();
    push.mockClear();
  });

  it("visar API-fel som alert och sparar ingen token vid misslyckad registrering", async () => {
    mockedPost.mockResolvedValue({ error: "e-posten finns redan" });
    const user = userEvent.setup();
    renderView();
    await fillAndSubmit(user);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "e-posten finns redan",
    );
    expect(getToken()).toBeNull();
    expect(push).not.toHaveBeenCalled();
  });

  it("trimmar indata, sparar token i minnet och skickar användaren till profilsidan", async () => {
    mockedPost.mockResolvedValue({
      token: "jwt-ny-anvandare",
      user: {
        id: 2,
        email: "anna@example.com",
        display_name: "Anna",
        role: "member",
        created_at: "",
      },
    });
    const user = userEvent.setup();
    renderView();
    await fillAndSubmit(user);

    expect(mockedPost).toHaveBeenCalledWith("/auth/register", {
      email: "anna@example.com",
      displayName: "Anna",
      password: "hemligt123",
    });
    expect(getToken()).toBe("jwt-ny-anvandare");
    expect(useAuthStore().user?.display_name).toBe("Anna");
    expect(localStorage.length).toBe(0);
    expect(push).toHaveBeenCalledWith("/profile");
  });
});
