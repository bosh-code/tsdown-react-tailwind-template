import { defineConfig } from 'tsdown';
import { injectCssPlugin } from '@bosh-code/tsdown-plugin-inject-css';
import browserslist from 'browserslist';
import { browserslistToTargets } from 'lightningcss';
import LightningCSS from 'unplugin-lightningcss/rolldown';

export default defineConfig([
  {
    entry: ['./src/index.ts'],
    external: ['react', 'react/jsx-runtime'],
    target: 'chrome120',
    platform: 'browser',
    dts: true,
    sourcemap: true,
    plugins: [
      LightningCSS({
        options: {
          cssModules: false, // tsdown is already doing cssModules, don't double-process
          targets: browserslistToTargets(browserslist(['>0.2%', 'not dead', 'not ie <= 11', 'not op_mini all'])),
        },
      }),
      injectCssPlugin()
    ],
    tsconfig: './tsconfig.lib.json',
  }
]);
