import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getIconByName } from '@/helpers/icons';

const lucideLoader = vi.hoisted(() => vi.fn());

vi.mock('@/assets/icons', () => ({
	SettingsIcon: () => <svg data-testid="settings-icon" />,
}));

vi.mock('lucide-react/dynamic', () => {
	lucideLoader();
	return {
		iconNames: ['truck'],
		DynamicIcon: ({ name }: { name: string }) => <svg data-testid={`lucide-${name}`} />,
	};
});

describe('getIconByName', () => {
	it('renders a local icon without loading lucide', () => {
		lucideLoader.mockClear();

		render(getIconByName('SettingsIcon', { size: 16 }));

		expect(screen.getByTestId('settings-icon')).toBeTruthy();
		expect(lucideLoader).not.toHaveBeenCalled();
	});

	it('loads only the requested lucide icon when the name is not local', async () => {
		render(getIconByName('truck', { size: 16 }));

		expect(await screen.findByTestId('lucide-truck')).toBeTruthy();
	});

	it('renders the folder fallback for an unknown name', async () => {
		render(getIconByName('not-an-icon', { size: 16 }));

		await waitFor(() => {
			expect(screen.getByTestId('icon-fallback')).toBeTruthy();
		});
		expect(screen.queryByTestId('lucide-not-an-icon')).toBeNull();
	});
});
