export function Layout({ as: Element = 'div', variant = 'stack', children, ...props }) {
    return <Element className={`ui-layout ui-layout--${variant}`} {...props}>{children}</Element>;
}
