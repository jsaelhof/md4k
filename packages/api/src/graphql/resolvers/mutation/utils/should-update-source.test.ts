import { ProviderId } from "md4k-constants";
import { shouldUpdateSource } from "./should-update-source.js";

describe("should-update-source", () => {
  it("should update the source to None when the current source is a streaming source and no available sources exist", () => {
    expect(shouldUpdateSource(ProviderId.NETFLIX, [])).toBe(ProviderId.NONE);
  });

  it("should not update the source when the current source is a non-streaming source and no avaialble sources exist", () => {
    expect(shouldUpdateSource(ProviderId.DVD, [])).toBeNull();
    expect(shouldUpdateSource(ProviderId.PLEX, [])).toBeNull();
  });

  it("should not update the source when the current source is none and no avaialble sources exist", () => {
    expect(shouldUpdateSource(ProviderId.NONE, [])).toBeNull();
  });

  it("should udpate the source when the current source is none and an available source exists", () => {
    expect(shouldUpdateSource(ProviderId.NONE, [ProviderId.NETFLIX])).toBe(
      ProviderId.NETFLIX
    );
  });

  it("should udpate the source to the first available source when the current source is none and multiple available sources exist", () => {
    expect(
      shouldUpdateSource(ProviderId.NONE, [
        ProviderId.NETFLIX,
        ProviderId.DISNEY_PLUS,
      ])
    ).toBe(ProviderId.NETFLIX);
  });

  it("should udpate the source to a streaming source when the current source is a non-streaming source", () => {
    expect(shouldUpdateSource(ProviderId.PLEX, [ProviderId.NETFLIX])).toBe(
      ProviderId.NETFLIX
    );

    expect(shouldUpdateSource(ProviderId.DVD, [ProviderId.NETFLIX])).toBe(
      ProviderId.NETFLIX
    );
  });

  it("should not udpate the source to a streaming source when the current source is a non-streaming source and the available source is ad-supported", () => {
    expect(
      shouldUpdateSource(ProviderId.PLEX, [ProviderId.TUBI_TV])
    ).toBeNull();
  });

  it("should not update the source when the current source is a streaming source and exists within the available sources", () => {
    // Assert that it works when the current source is in the list but not first.
    expect(
      shouldUpdateSource(ProviderId.NETFLIX, [
        ProviderId.DISNEY_PLUS,
        ProviderId.PRIME_VIDEO,
        ProviderId.NETFLIX,
      ])
    ).toBeNull();

    // Assert that it works when the first source is the same as the current source.
    expect(
      shouldUpdateSource(ProviderId.NETFLIX, [
        ProviderId.NETFLIX,
        ProviderId.DISNEY_PLUS,
        ProviderId.PRIME_VIDEO,
      ])
    ).toBeNull();
  });

  it.only("should update the source when the current streaming source is no longer valid but a different one exists.", () => {
    expect(
      shouldUpdateSource(ProviderId.NETFLIX, [ProviderId.DISNEY_PLUS])
    ).toBe(ProviderId.DISNEY_PLUS);

    expect(
      shouldUpdateSource(ProviderId.DISNEY_PLUS, [ProviderId.NETFLIX])
    ).toBe(ProviderId.NETFLIX);
  });

  it("should update the source when the current streaming source is ad supported and a flatrate service is available.", () => {
    expect(
      shouldUpdateSource(ProviderId.TUBI_TV, [
        ProviderId.DISNEY_PLUS,
        ProviderId.TUBI_TV,
      ])
    ).toBe(ProviderId.DISNEY_PLUS);
  });
});
