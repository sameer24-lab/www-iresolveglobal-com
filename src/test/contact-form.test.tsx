import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import ContactSection from "@/components/ContactSection";

const fetchMock = vi.fn();

const fill = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const fillRequired = () => {
  fill(/full name/i, "Emma Test");
  fill(/email address/i, "emma@example.com");
  fill(/automate or improve/i, "Please call me");
};
const send = () => fireEvent.click(document.querySelector('button[type="submit"]')!);

describe("contact form", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    render(<ContactSection />);
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("sends the details and thanks the visitor", async () => {
    fetchMock.mockResolvedValue({ ok: true });
    fillRequired();
    send();
    expect(await screen.findByText("Message Sent")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      name: "Emma Test",
      email: "emma@example.com",
      message: "Please call me",
      source: "unknown",
    });
  });

  it("does not send when required details are missing", () => {
    send();
    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ["the service refuses", () => fetchMock.mockResolvedValue({ ok: false })],
    ["the connection fails", () => fetchMock.mockRejectedValue(new Error("offline"))],
  ])("keeps the message and says so when %s", async (_name, setup) => {
    setup();
    fillRequired();
    send();
    expect(await screen.findByRole("alert")).toHaveTextContent("Your message was not sent");
    expect(screen.getByLabelText(/automate or improve/i)).toHaveValue("Please call me");
  });
});
