import { describe, expect, it } from 'vitest';
import {
	COMPANY_CODE_ITSA,
	COMPANY_CODE_VENTURE,
	getCompanyIconSrc,
	ITSA_ICON_SRC,
	VENTURE_ICON_SRC,
} from '@/constants/companyIcons';

describe('companyIcons', () => {
	it('returns the ITSA icon for the ITSA company code', () => {
		expect(getCompanyIconSrc(COMPANY_CODE_ITSA)).toBe(ITSA_ICON_SRC);
		expect(getCompanyIconSrc('itsa')).toBe(ITSA_ICON_SRC);
	});

	it('returns the Venture logo for the VENTURE company code', () => {
		expect(getCompanyIconSrc(COMPANY_CODE_VENTURE)).toBe(VENTURE_ICON_SRC);
		expect(getCompanyIconSrc('venture')).toBe(VENTURE_ICON_SRC);
	});

	it('returns undefined for unknown company codes', () => {
		expect(getCompanyIconSrc('OTHER')).toBeUndefined();
		expect(getCompanyIconSrc()).toBeUndefined();
	});

	it('exposes PNG data URLs for parent projects', () => {
		expect(ITSA_ICON_SRC.startsWith('data:image/png;base64,')).toBe(true);
		expect(VENTURE_ICON_SRC.startsWith('data:image/png;base64,')).toBe(true);
	});
});
