import { useEffect, useState } from 'react';
import type { IconName } from 'lucide-react/dynamic';

type LucideDynamicModule = typeof import('lucide-react/dynamic');

let lucideModulePromise: Promise<LucideDynamicModule> | null = null;

export const loadLucideDynamic = (): Promise<LucideDynamicModule> => {
	if (lucideModulePromise === null) {
		lucideModulePromise = import('lucide-react/dynamic').catch((error: unknown) => {
			lucideModulePromise = null;
			throw error;
		});
	}

	return lucideModulePromise;
};

export const isLucideIconName = (names: readonly string[], name: string): name is IconName => names.includes(name);

export const useLucideIconNames = (): readonly string[] | null => {
	const [names, setNames] = useState<readonly string[] | null>(null);

	useEffect(() => {
		let active = true;

		loadLucideDynamic()
			.then(loaded => {
				if (active) setNames(loaded.iconNames);
			})
			.catch(() => {
				if (active) setNames([]);
			});

		return () => {
			active = false;
		};
	}, []);

	return names;
};
