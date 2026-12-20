import { render, screen } from "@testing-library/react";
import { SkipLink } from "@/components/layout/skip-link";
import { UI_LABELS } from "@/lib/content/ui-labels";
import { MAIN_CONTENT_ID } from "@/lib/section-ids";

describe("SkipLink", () => {
  it("points at the main landmark with the skip label", () => {
    render(<SkipLink />);

    const link = screen.getByRole("link", { name: UI_LABELS.a11y.skipToContent });
    expect(link).toHaveAttribute("href", `#${MAIN_CONTENT_ID}`);
  });
});
