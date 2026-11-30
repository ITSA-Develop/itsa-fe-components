import React from 'react';
import * as Icons from '@/assets/icons';
import { FolderFallback, LucideIcon } from '@/helpers/lucideIcon';

export type IconName = keyof typeof Icons;

interface GetIconOptions {
	className?: string;
	style?: React.CSSProperties;
	/**
	 * Tamaño del icono. Acepta número (px) o cualquier valor CSS válido (por ejemplo, '1.25rem').
	 */
	size?: number | string;
}

const toLucideSize = (size?: number | string) => {
	if (typeof size === 'number') return size;
	if (typeof size === 'string' && size.endsWith('px')) {
		const parsed = Number.parseFloat(size);
		if (!Number.isNaN(parsed)) return parsed;
	}
	return 16;
};

export const getIconByName = (name: string | null | undefined, options: GetIconOptions = {}) => {
	const { className, style, size } = options;
	const iconsMap = Icons as unknown as Record<string, React.ComponentType | undefined>;
	const hasName = name !== undefined && name !== null && name.length > 0;
	const IconComponent = hasName && Object.hasOwn(iconsMap, name) ? iconsMap[name] : undefined;
	const lucideSize = toLucideSize(size);

	const normalizeSize = (value?: number | string) => {
		if (value === undefined || value === null) return undefined;
		return typeof value === 'number' ? `${value}px` : value;
	};

	const wrapperStyle: React.CSSProperties = {
		lineHeight: 1,
		display: 'inline-flex',
		alignItems: 'center',
		justifyContent: 'center',
		fontSize: normalizeSize(size),
		...style,
	};

	let content: React.ReactNode = <FolderFallback size={lucideSize} />;
	if (IconComponent !== undefined) {
		content = <IconComponent />;
	} else if (hasName) {
		content = <LucideIcon name={name} size={lucideSize} />;
	}

	return (
		<span className={className} style={wrapperStyle}>
			{content}
		</span>
	);
};

export const resolveIconComponent = (name: string | null | undefined): React.ComponentType | null => {
	const iconsMap = Icons as unknown as Record<string, React.ComponentType | undefined>;
	if (name === undefined || name === null || name.length === 0) return null;
	if (Object.hasOwn(iconsMap, name) === false) return null;
	return iconsMap[name] ?? null;
};
