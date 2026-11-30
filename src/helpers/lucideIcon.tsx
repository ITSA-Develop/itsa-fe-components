import { useEffect, useState } from 'react';
import type { IconName } from 'lucide-react/dynamic';
import { isLucideIconName, loadLucideDynamic } from '@/helpers/lucideCatalog';

type LucideDynamicModule = typeof import('lucide-react/dynamic');

export const FolderFallback = ({ size = 16 }: { size?: number }) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.75}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		data-testid="icon-fallback"
	>
		<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
	</svg>
);

export const LucideIcon = ({ name, size = 16 }: { name: string; size?: number }) => {
	const [mod, setMod] = useState<LucideDynamicModule | null>(null);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		let active = true;
		setFailed(false);
		setMod(null);

		loadLucideDynamic()
			.then(loaded => {
				if (active === false) return;
				if (isLucideIconName(loaded.iconNames, name) === false) {
					setFailed(true);
					return;
				}
				setMod(loaded);
			})
			.catch(() => {
				if (active) setFailed(true);
			});

		return () => {
			active = false;
		};
	}, [name]);

	if (failed === true || mod === null) {
		return <FolderFallback size={size} />;
	}

	const DynamicIcon = mod.DynamicIcon;

	return (
		<DynamicIcon
			name={name as IconName}
			size={size}
			strokeWidth={1.75}
			fallback={() => <FolderFallback size={size} />}
		/>
	);
};
