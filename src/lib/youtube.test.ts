import { describe, expect, it } from "vitest";
import { buildYouTubeEmbedUrl, extractYouTubeId } from "@/lib/youtube";

describe("YouTube URL validation & embed builder", () => {
  it("extracts valid 11-char IDs from raw IDs and standard YouTube URLs", () => {
    expect(extractYouTubeId("ScMzIvxBSi4")).toBe("ScMzIvxBSi4");
    expect(
      extractYouTubeId("https://www.youtube.com/watch?v=ScMzIvxBSi4&t=12s")
    ).toBe("ScMzIvxBSi4");
    expect(extractYouTubeId("https://youtu.be/ScMzIvxBSi4")).toBe(
      "ScMzIvxBSi4"
    );
    expect(extractYouTubeId("https://www.youtube.com/shorts/ScMzIvxBSi4")).toBe(
      "ScMzIvxBSi4"
    );
  });

  it("rejects malicious or non-YouTube URLs", () => {
    expect(extractYouTubeId("javascript:alert(1)")).toBeNull();
    expect(extractYouTubeId("https://evil.example/watch?v=ScMzIvxBSi4")).toBeNull();
    expect(extractYouTubeId("too-short")).toBeNull();
    expect(buildYouTubeEmbedUrl("https://evil.example/embed/ScMzIvxBSi4")).toBeNull();
  });

  it("builds privacy-enhanced youtube-nocookie.com embed URLs", () => {
    expect(buildYouTubeEmbedUrl("https://youtu.be/ScMzIvxBSi4")).toBe(
      "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1&rel=0&modestbranding=1"
    );
  });
});
