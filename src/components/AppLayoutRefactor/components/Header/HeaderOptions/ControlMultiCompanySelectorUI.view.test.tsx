import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ITSA_ICON_SRC, VENTURE_ICON_SRC } from '@/constants';
import { useAppLayoutStore } from '../../store';
import { ControlMultiCompanySelectorUI } from './ControlMultiCompanySelectorUI.view';

const resetStore = () => {
	useAppLayoutStore.setState({
		companyOptions: [],
		companyOptionsReady: false,
		currentCompany: undefined,
		selectionIds: {},
	});
};

describe('ControlMultiCompanySelectorUI company icons', () => {
	beforeEach(resetStore);

	it('shows the ITSA icon when the company code is ITSA', () => {
		useAppLayoutStore.getState().setCompanyOptions([{ label: 'IMPORTADORA TOMEBAMBA', value: 'ITSA' }]);
		const { container } = render(<ControlMultiCompanySelectorUI loadingAppLayout={false} />);

		const icons = Array.from(container.querySelectorAll('img'));
		expect(icons.some(icon => icon.getAttribute('src') === ITSA_ICON_SRC)).toBe(true);
		expect(screen.getAllByText('IMPORTADORA TOMEBAMBA').length).toBeGreaterThan(0);
	});

	it('shows the Venture logo when the company code is VENTURE', () => {
		useAppLayoutStore.getState().setCompanyOptions([{ label: 'VENTURE', value: 'VENTURE' }]);
		const { container } = render(<ControlMultiCompanySelectorUI loadingAppLayout={false} />);

		const icons = Array.from(container.querySelectorAll('img'));
		expect(icons.some(icon => icon.getAttribute('src') === VENTURE_ICON_SRC)).toBe(true);
		expect(screen.getAllByText('VENTURE').length).toBeGreaterThan(0);
	});
});
