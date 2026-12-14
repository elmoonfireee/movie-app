
import { describe, test, expect } from "vitest";
import { isAllowedPosterUrl } from "./MoviePoster";

describe("isAllowedPosterUrl", () => {
    test.each([
        ["https://m.media-amazon.com/images/batman.jpg", true],
        ["https://m.media-amazon.com/images/posters/batman.jpg", true],
        ["https://m.media-amazon.com:443/images/batman.jpg", true],

        ["https://example.com/images/batman.jpg", false],
        ["http://m.media-amazon.com/images/batman.jpg", false],
        ["https://m.media-amazon.com:8443/images/batman.jpg", false],
        ["https://m.media-amazon.com/other/batman.jpg", false],
        ["https://m.media-amazon.com/images/batman.jpg?v=1", false],
        ["N/A", false],
        ["", false],
        ["invalid-url", false],
    ])("validates URL %s as %s", (poster, expected) => {
        expect(isAllowedPosterUrl(poster)).toBe(expected);
    });
});
