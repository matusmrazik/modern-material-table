export type BaseTableData = Record<string, unknown>;

export type TableProps<TData extends BaseTableData> = {
	columns: TableColumn<TData>[];
	data: TData[];
};

export type TableColumn<TData extends BaseTableData> = {
	field: string;
	title: React.ReactNode;
	render?: (value: unknown, record: TData) => React.ReactNode;
};
