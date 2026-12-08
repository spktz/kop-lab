export function Button({ as: Element = 'button', variant = 'primary', size = 'normal', children, ...props }) {
    return (
        <Element type={Element === 'button' ? 'button' : undefined}
            className={`ui-button ui-button--${variant} ui-button--${size}`} {...props}>
            {children}
        </Element>
    );
}
