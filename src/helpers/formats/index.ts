import { TInputOptions } from '@/types';
import { IEntitySchema, TFieldDisplayType } from '@/types/schema';
import { EDateMaskFormat } from '@/enums';
import dayjs, { Dayjs } from 'dayjs';

export const getDropdownFormattedOptions = (optionValues: Record<any, string>) => {
	return Object.entries(optionValues).map(([key, value]) => ({
		value: key,
		label: value,
	}));
};

export const getFormattedAddress = ({
	principalStreet,
	streetNumber,
	parish,
	canton,
	province,
}: {
	principalStreet: string;
	streetNumber: string;
	parish?: string;
	canton: string;
	province: string;
}): string => {
	const parts = [`${principalStreet} ${streetNumber}`, parish, canton, province];
	return parts.filter(Boolean).join(', ');
};

const formatters: Partial<Record<TFieldDisplayType, (value: any, populateValue?: any) => string>> = {
	text: value => value,
	dropdown: (value, populateValue) => populateValue ? (populateValue.find((populate: any) => populate.value === value)?.label ?? '') : '',
	radio: value => value?.label ?? '',
	currency: value => value,
	checkbox: value => (value ? 'Sí' : 'No'),
};

export const getFormattedFieldValue = (key: TFieldDisplayType, value: any, populateValue: any): string => {
	const formatter = formatters[key];
	return formatter ? formatter(value, populateValue) : String(value);
};

export const getFormattedSchemaValues = (
	elem: Record<string, any>,
	schema: IEntitySchema,
	populate?: Record<string, TInputOptions[]>,
): Record<string, string> => {
	return Object.entries(elem).reduce(
		(acc, [field, value]) => {
			const fieldSchema = schema.fields[field as keyof typeof schema.fields];

			if (fieldSchema) {
				const options = populate?.[field as keyof typeof populate] ?? null;

				acc[field] = getFormattedFieldValue(fieldSchema.type as TFieldDisplayType, value, options);
			}

			return acc;
		},
		{} as Record<string, string>,
	);
};

export const getSchemaColumns = (schema: IEntitySchema): string[] => {
	return Object.values(schema.fields)
		.filter(config => config?.excludeFromColumns !== true)
		.map(config => config.label)
		.filter((label): label is string => typeof label === 'string')
		.concat('actions');
};

export const getSchemaFields = (schema: IEntitySchema): string[] => {
	return Object.entries(schema.fields)
		.filter(([, config]) => config?.excludeFromFields !== true)
		.map(([key]) => key)
		.concat('actions');
};

export const getLabelFromValue = (value: number | string, options: TInputOptions[]): string => {
	const match = options?.find(opt => opt?.value === value);
	return match?.label ?? '';
};


// export function getNumberFromStorage(key: string, defaultValue = 0): number {
// 	try {
// 		const raw = sessionStorage.getItem(key);
// 		if (!raw) return defaultValue;

// 		const num = Number(raw);
// 		return Number.isNaN(num) ? defaultValue : num;
// 	} catch {
// 		return defaultValue;
// 	}
// }

export function getStringFromStorage(key: string, defaultValue = ''): string {
	try {
		const raw = sessionStorage.getItem(key);
		return raw ?? defaultValue;
	} catch {
		return defaultValue;
	}
}

export function parseValidDateITSA(
	date: Date | string | number | Dayjs | null | undefined,
	maskFormat: EDateMaskFormat = EDateMaskFormat.YYYYMMDD,
): string {
	if (!date) {
		return '';
	}

	try {
		const normalizeDateString = (raw: string): string | null => {
			const trimmed = raw.trim();
			const match = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/.exec(trimmed);
			if (!match) return null;
			const day = match[1];
			const month = match[2];
			const year = match[3];
			if (!day || !month || !year) return null;
			return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
		};

		const parsedDate = (() => {
			if (typeof date === 'string') {
				const normalized = normalizeDateString(date);
				return normalized ? dayjs(normalized) : dayjs(date);
			}
			return dayjs(date);
		})();

		if (!parsedDate.isValid()) {
			return '';
		}

		return parsedDate.format(maskFormat);
	} catch {
		return '';
	}
}

