import { BaseTableData, TableColumn } from '../types/table';
import { OmitSafe } from '../types/util';

export type TableColumnDefinitionDataKey<TData extends BaseTableData, TKey extends keyof TData> = OmitSafe<
	TableColumn<TData>,
	'field' | 'render'
> & {
	field: TKey & string;
	render?: (value: TData[TKey], record: TData) => React.ReactNode;
};

export type TableColumnDefinitionString<TData extends BaseTableData> = OmitSafe<
	TableColumn<TData>,
	'field' | 'render'
> & {
	field: string;
	render: (record: TData) => React.ReactNode;
};

export class TableColumnBuilder<TData extends BaseTableData> {
	private readonly _value: TableColumn<TData>[] = [];

	public readonly addDataKeyColumn = <TKey extends keyof TData>(
		columnDef: TableColumnDefinitionDataKey<TData, TKey>
	) => {
		const defRender = columnDef.render;
		this._value.push({
			...columnDef,
			render: defRender ? (val, rec) => defRender(val as TData[TKey], rec) : undefined,
		});
		return this;
	};

	public readonly addGeneralColumn = (columnDef: TableColumnDefinitionString<TData>) => {
		const defRender = columnDef.render;
		this._value.push({
			...columnDef,
			render: (__, rec) => defRender(rec),
		});
		return this;
	};

	public readonly value = () => {
		return this._value;
	};
}

export function tableColumnBuilder<TData extends BaseTableData>() {
	return new TableColumnBuilder<TData>();
}
