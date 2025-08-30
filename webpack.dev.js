// webpack.dev.js

const path = require('path'); // <-- TAMBAHKAN BARIS INI
const { merge } = require('webpack-merge');
const common = require('./webpack.common');

module.exports = merge(common, {
  mode: 'development',
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'dist'), // Sebelumnya menyebabkan error di sini
    },
    watchFiles: ['src/**/*'],
    client: {
      overlay: {
        errors: true,
        warnings: false,
      },
    },
  },
});