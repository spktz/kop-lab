import { DataTable } from './DataTable';

export default {
    title: 'Organisms/DataTable',
    component: DataTable,
    parameters: { docs: { description: { component: 'Приймає rows та columns з key і label. sortable вмикає сортування, render(row) змінює вигляд комірки, onRowClick(row) обробляє вибір.' } } },
    args: { label: 'Приклад таблиці', columns: [{ key: 'name', label: 'Назва', sortable: true }, { key: 'value', label: 'Кількість', sortable: true }], rows: [{ id: 1, name: 'Група А', value: 12 }, { id: 2, name: 'Група Б', value: 35 }] },
};

export const Default = {};
export const Sorted = { args: { initialSortKey: 'value' } };
export const Empty = { args: { rows: [] } };
