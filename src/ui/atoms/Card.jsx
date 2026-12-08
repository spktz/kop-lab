export function Card({ as: Element = 'section', variant = 'standard', children, ...props }) {
    return <Element className={`ui-card ui-card--${variant}`} {...props}>{children}</Element>;
}
