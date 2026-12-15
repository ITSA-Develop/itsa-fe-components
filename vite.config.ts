import react from '@vitejs/plugin-react';
import { build as buildWithEsbuild } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { AliasOptions, defineConfig, type Plugin } from 'vite';
import dts from 'vite-plugin-dts';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import viteSvgr from 'vite-plugin-svgr';
import viteTsconfigPaths from 'vite-tsconfig-paths';

const root = path.resolve(__dirname, 'src');

const lucideDynamic = 'lucide-react/dynamic';
const bundledLucideDynamic = '\0lucide-catalog.js';
const requireFromConfig = createRequire(import.meta.url);

const bundleLucideCatalog = (): Plugin => ({
	name: 'itsa-bundle-lucide-catalog',
	apply: 'build',
	enforce: 'pre',
	resolveId(id) {
		if (id === lucideDynamic) return bundledLucideDynamic;
	},
	async load(id) {
		if (id !== bundledLucideDynamic) return;

		// Bundle Lucide's import map once so apps don't emit a chunk for every icon.
		const lucideDir = path.dirname(requireFromConfig.resolve('lucide-react/package.json'));
		const license = await readFile(path.join(lucideDir, 'LICENSE'), 'utf8');
		const { outputFiles } = await buildWithEsbuild({
			stdin: {
				contents: `export { DynamicIcon, iconNames } from '${lucideDynamic}';`,
				resolveDir: root,
			},
			bundle: true,
			format: 'esm',
			external: ['react'],
			minify: true,
			legalComments: 'inline',
			banner: { js: `/*!\n${license}\n*/` },
			write: false,
		});
		const output = outputFiles[0];
		if (output === undefined) throw new Error('Failed to bundle the Lucide catalog');
		return output.text;
	},
});

export default defineConfig({
	plugins: [
		react({ jsxRuntime: 'automatic' }),
		viteSvgr(),
		viteTsconfigPaths(),
		bundleLucideCatalog(),
		cssInjectedByJsPlugin(),
		dts({ insertTypesEntry: true, exclude: ['src/storybook/**/*.stories.{ts,tsx}', 'src/test/**/*.test.{ts,tsx}'] }),
	],
	resolve: {
		alias: {
			'@': root,
		} as AliasOptions,
	},
	build: {
		lib: {
			entry: './src/index.ts',
			name: 'itsa-fe-components',
			fileName: format => `itsa-fe-components.${format}.js`,
			formats: ['es', 'cjs', 'umd'],
		},
		rollupOptions: {
			external: (id: string) =>
				id === 'react' ||
				id === 'react-dom' ||
				id === 'lucide-react' ||
				(id !== lucideDynamic && id.startsWith('lucide-react/')),
			output: {
				globals: (id: string) => {
					if (id === 'react') return 'React';
					if (id === 'react-dom') return 'ReactDOM';
					if (id === 'lucide-react' || id.startsWith('lucide-react/')) return 'LucideReact';
					return id;
				},
			},
		},
	},
});
