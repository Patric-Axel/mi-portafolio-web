import '@testing-library/jest-dom';

declare module 'vitest' {
  interface Assertion {
    toBeInTheDocument(): this;
    toBeDisabled(): this;
    toHaveClass(...classNames: string[]): this;
    toBeEnabled(): this;
    toBeEmptyDOMElement(): this;
    toBeVisible(): this;
    toContainElement(element: HTMLElement | null): this;
    toContainHTML(htmlText: string): this;
    toHaveAttribute(attr: string, value?: string): this;
    toHaveTextContent(text: string | RegExp): this;
    toHaveValue(value: string | string[] | number): this;
    toHaveDisplayValue(value: string | RegExp | (string | RegExp)[]): this;
    toBeChecked(): this;
    toBePartiallyChecked(): this;
    toHaveErrorMessage(text: string | RegExp): this;
  }
}
