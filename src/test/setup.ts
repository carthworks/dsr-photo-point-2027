import "@testing-library/jest-dom/vitest";
import React from "react";
import { vi } from "vitest";

// Mock next/image cleanly for jsdom component tests
vi.mock("next/image", () => {
  const resolveSrc = (src: unknown) =>
    typeof src === "string"
      ? src
      : typeof src === "object" && src !== null && "src" in src
        ? String((src as { src: string }).src)
        : "/images/mock.jpg";

  return {
    default: (props: Record<string, unknown>) => {
      const {
        src,
        alt,
        fill: _fill,
        priority: _priority,
        placeholder: _placeholder,
        blurDataURL: _blurDataURL,
        ...rest
      } = props;
      void _fill;
      void _priority;
      void _placeholder;
      void _blurDataURL;
      return React.createElement("img", {
        src: resolveSrc(src),
        alt: String(alt ?? ""),
        ...rest,
      });
    },
    getImageProps: (props: Record<string, unknown>) => {
      const { src, alt, width, height, sizes, loading, decoding, fetchPriority } =
        props;
      return {
        props: {
          src: resolveSrc(src),
          alt: String(alt ?? ""),
          width,
          height,
          sizes,
          loading,
          decoding,
          fetchPriority,
        },
      };
    },
  };
});

// Mock matchMedia for Motion reduced-motion checks
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock IntersectionObserver
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: ReadonlyArray<number> = [];
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn(() => []);
}

global.IntersectionObserver = MockIntersectionObserver;

if (!HTMLElement.prototype.scrollIntoView) {
  HTMLElement.prototype.scrollIntoView = vi.fn();
}
