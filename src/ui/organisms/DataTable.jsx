import { useState } from 'react';
import { Button } from '../atoms/Button';

function sortedRows(rows, sort) {
    if (!sort.key) return rows;
    return [...rows].sort((a, b) => {
        const first = a[sort.key] ?? 0;
        const second = b[sort.key] ?? 0;
        const difference = typeof first === 'string'
            ? first.localeCompare(String(second))
            : first - second;
        return sort.ascending ? difference : -difference;
    });
}

export function DataTable({ label, columns, rows, initialSortKey, onRowClick, rowKey = 'id' }) {
    const [sort, setSort] = useState({ key: initialSortKey, ascending: false });

    function sortBy(key) {
        setSort(previous => ({ key, ascending: previous.key === key && !previous.ascending }));
    }

    function renderHeader(column) {
        if (!column.sortable) return <th scope="col" key={column.key}>{column.label}</th>;
        const active = column.key === sort.key;
        const direction = sort.ascending ? 'ascending' : 'descending';
        return (
            <th scope="col" key={column.key} aria-sort={active ? direction : undefined}>
                <Button variant="link" onClick={() => sortBy(column.key)}>
                    {column.label} <span aria-hidden="true">{active ? (sort.ascending ? '↑' : '↓') : '↕'}</span>
                </Button>
            </th>
        );
    }

    return (
        <div className="ui-scroll">
            <table className="ui-table" aria-label={label}>
                <thead><tr>{columns.map(renderHeader)}</tr></thead>
                <tbody>
                    {sortedRows(rows, sort).map(row => (
                        <tr key={row[rowKey]} data-interactive={onRowClick ? '' : undefined}
                            onClick={event => {
                                if (!event.target.closest('button, a, input, select')) onRowClick?.(row);
                            }}>
                            {columns.map(column => (
                                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
