/**
 * Constructs a direct URL that launches Google's 5-star review dialog for a given Google Place ID.
 */
export function getGoogleReviewUrl(placeId: string): string {
    if (!placeId) return '';
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
}