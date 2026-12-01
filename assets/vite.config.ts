import vuePlugin from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import dts from 'unplugin-dts/vite';
import { defineConfig } from 'vite';
import fs from 'fs-extra';

export default defineConfig(({ mode }) => {

  return {
    base: './',
    resolve: {
      alias: {
        '~formkit': resolve('./src'),
      },
      dedupe: ['vue']
    },
    build: {
      lib: {
        entry: [
          'src/index.ts',
          ...fs.globSync('src/fields/*.ts')
        ],
        name: 'Formkit',
        formats: ['es'],
      },
      rollupOptions: {
        // preserveEntrySignatures: 'strict',
        // input: [
        //   'src/index.ts',
        //   ...fs.globSync('src/fields/*.ts')
        // ],
        output: {
          format: 'es',
          entryFileNames: '[name].js',
          chunkFileNames(chunkInfo) {
            return 'chunks/[name].js';
          },
          assetFileNames: (info) => {
            if (info.originalFileNames[0] === 'style.css') {
              return 'formkit-edit.css';
            }

            return 'assets/[name][extname]';
          },
        },
        external: [
          '@windwalker-io/unicorn-next',
          '@lyrasoft/ts-toolkit',
          /^@lyrasoft\/ts-toolkit/,
          'node:crypto',
          '@unicorn/*',
          'bootstrap',
          'sortablejs',
          '@asika32764/vue-animate',
          'bootstrap',
          'vue',
          'vue-draggable-plus',
          'vue-multi-uploader'
        ]
      },
      outDir: 'dist',
      emptyOutDir: true,
      sourcemap: 'external',
      minify: false,
      cssCodeSplit: false,
    },
    plugins: [
      vuePlugin({
        features: {
          prodDevtools: true,
        },
        template: {
          compilerOptions: {
            preserveWhitespace: false,
            whitespace: 'preserve',
          }
        }
      }),
      // libInjectCss(),
      dts({
        // entryRoot: './src/luna.ts',
        insertTypesEntry: true,
        outDir: 'dist',
        tsconfigPath: resolve('./tsconfig.json'),
        bundleTypes: {
          invokeOptions: {
            // Prevent API Extractor from resolving TypeScript from the host project.
            typescriptCompilerFolder: resolve('./node_modules/typescript'),
          },
        },
        // rollupTypes: true
      }),
      {
        name: 'clear-files',
        generateBundle() {
          // rimraf.sync('./dist/**/*.js', { glob: true });
        }
      }
    ]
  };
});
