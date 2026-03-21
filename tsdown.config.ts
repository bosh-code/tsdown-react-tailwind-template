import { defineConfig } from 'tsdown';
import { injectCssPlugin } from '@bosh-code/tsdown-plugin-inject-css';
import browserslist from 'browserslist';
import { browserslistToTargets } from 'lightningcss';
import LightningCSS from 'unplugin-lightningcss/rolldown';

export default defineConfig([
  {
    entry: ['./src/lib1/index.ts'],
    outDir: 'dist/lib1',
    external: ['react', 'react/jsx-runtime'],
    target: 'chrome120',
    platform: 'browser',
    dts: true,
    sourcemap: true,
    plugins: [
      LightningCSS({
        options: {
          cssModules: false,
          targets: browserslistToTargets(browserslist(['>0.2%', 'not dead', 'not ie <= 11', 'not op_mini all'])),
        },
      }),
      injectCssPlugin()
    ],
    tsconfig: './tsconfig.lib.json',
  },
  {
    entry: ['./src/lib2/index.ts'],
    outDir: './dist/lib2',
    external: ['react', 'react/jsx-runtime'],
    target: 'chrome120',
    platform: 'browser',
    dts: true,
    sourcemap: true,
    plugins: [
      LightningCSS({
        options: {
          cssModules: false,
          targets: browserslistToTargets(browserslist(['>0.2%', 'not dead', 'not ie <= 11', 'not op_mini all'])),
        },
      }),
      injectCssPlugin()
    ],
    tsconfig: './tsconfig.lib.json',
  }
]);
