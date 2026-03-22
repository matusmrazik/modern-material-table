import { render, screen } from '@testing-library/react';
import { Table } from '../src/Table';

describe('Table component tests', () => {
	test('Render table', () => {
		render(<Table columns={[]} data={[]} />);
		expect(screen.getByRole('table')).toBeDefined();
	});
});
