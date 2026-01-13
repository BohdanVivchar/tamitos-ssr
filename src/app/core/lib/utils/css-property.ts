export function getCssPropertyValue(propertyName: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(`--${propertyName}`);
}
