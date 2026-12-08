export function Input({ type = 'text', ...props }) {
    return <input type={type} className="ui-control" {...props} />;
}
