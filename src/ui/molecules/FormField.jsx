export function FormField({ label, htmlFor, inline = false, children }) {
    return (
        <div className={inline ? 'ui-field ui-field--inline' : 'ui-field'}>
            <label htmlFor={htmlFor}>{label}</label>
            {children}
        </div>
    );
}
