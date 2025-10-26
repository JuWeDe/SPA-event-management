const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const path = require('path');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map',
  devServer: {
    static: path.join(__dirname, '../public'),
    historyApiFallback: true,
    port: 3000,
    open: true,
    hot: true,
  },
  optimization: { runtimeChunk: 'single' },
});
