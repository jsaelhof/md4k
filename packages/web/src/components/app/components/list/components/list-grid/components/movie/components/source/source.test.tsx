import { render, screen } from "@testing-library/react";
import { PROVIDERS, ProviderId as SourceConstants } from "md4k-constants";
import Source from "./source";

describe("empty-list", () => {
  it("should render the correct source and logo", () => {
    render(<Source source={SourceConstants.NETFLIX} />);
    expect(screen.getByLabelText("Netflix")).toBeInTheDocument();
    expect(screen.getByLabelText("Netflix")).toHaveStyle(
      `background-image: url(${PROVIDERS[SourceConstants.NETFLIX].logo.small})`
    );
  });
});
