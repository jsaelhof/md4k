import { render, screen, within } from "@testing-library/react";
import SourceSelect, { type SourceSelectProps } from "./source-select";
import { RankedProviders, ProviderId } from "md4k-constants";
import { beforeEach, describe, expect, it, vi } from "vitest";

interface LocalTestContext {
  props: SourceSelectProps;
}

describe("list-select", () => {
  beforeEach<LocalTestContext>((context) => {
    context.props = {
      value: ProviderId.NETFLIX,
      onChange: vi.fn(),
    };

    vi.mock(
      "../../../../../../../../../context/app-context",
      async (importActual) => {
        return {
          ...(await importActual<any>()),
          useAppContext: vi.fn().mockReturnValue({
            providersById: {
              [ProviderId.NONE]: {
                imageId: "none",
              },
              [ProviderId.NETFLIX]: {
                imageId: "netlfix",
              },
              [ProviderId.PRIME_VIDEO]: {
                imageId: "primevideo",
              },
              [ProviderId.APPLE_TV]: {
                imageId: "appletv+",
              },
              [ProviderId.PLEX]: {
                imageId: "plex",
              },
              [ProviderId.DVD]: {
                imageId: "dvd",
              },
              [ProviderId.DISNEY_PLUS]: {
                imageId: "disney+",
              },
              [ProviderId.TUBI_TV]: {
                imageId: "tubitv",
              },
              [ProviderId.PARAMOUNT_PLUS]: {
                imageId: "paramount+",
              },
              [ProviderId.YOU_TUBE]: {
                imageId: "youtube",
              },
            },
          }),
        };
      }
    );
  });

  it<LocalTestContext>("should open the select and display the options", async ({
    props,
    user,
    t,
  }) => {
    render(<SourceSelect {...props} />);

    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(
      within(screen.getByRole("combobox")).getByText(t("common:sources.1"))
    ).toBeInTheDocument();

    await user.click(screen.getByRole("combobox"));

    RankedProviders.forEach((source) => {
      expect(
        screen.getByRole("option", { name: t(`common:sources.${source}`) })
      ).toBeInTheDocument();
      expect(
        within(
          screen.getByRole("option", { name: t(`common:sources.${source}`) })
        ).getByRole("img")
      ).toHaveAttribute("src", "");
    });

    await user.click(
      screen.getByRole("option", { name: t("common:sources.6") })
    );

    expect(props.onChange).toHaveBeenCalledWith(ProviderId.DISNEY_PLUS);
  });
});
