export function Text({ as: Element = 'p', variant = 'body', children }) {
    return <Element className={`ui-text ui-text--${variant}`}>{children}</Element>;
}
