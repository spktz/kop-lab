export function Select({ options, ...props }) {
    return (
        <select className="ui-control" {...props}>
            {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
    );
}
