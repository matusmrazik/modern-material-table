import {
	Table as MuiTable,
	TableBody as MuiTableBody,
	TableCell as MuiTableCell,
	TableHead as MuiTableHead,
	TableRow as MuiTableRow,
} from '@mui/material';
import { BaseTableData, TableProps } from './types/table';

export function Table<TData extends BaseTableData>(props: TableProps<TData>) {
	return (
		<MuiTable>
			<MuiTableHead>
				<MuiTableRow>
					{props.columns.map((c) => (
						<MuiTableCell key={c.field}>{c.title}</MuiTableCell>
					))}
				</MuiTableRow>
			</MuiTableHead>
			<MuiTableBody>
				{props.data.map((item) => (
					<MuiTableRow key=''>
						{props.columns.map((c) => (
							<MuiTableCell key={c.field}>{c.render?.(getFieldValue(item, c.field), item)}</MuiTableCell>
						))}
					</MuiTableRow>
				))}
			</MuiTableBody>
		</MuiTable>
	);
}

function getFieldValue<TData extends BaseTableData>(data: TData, field: string) {
	if (field in data) return data[field];
	return undefined;
}
