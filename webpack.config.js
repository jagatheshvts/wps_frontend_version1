module.exports = {
    // other webpack configuration settings
    module: {
      rules: [
        {
          test: /\.js$/,
          loader: 'babel-loader',
          exclude: /node_modules/,
          options: {
            presets: ['@babel/preset-env'],
          },
        },
        {
          test: /pdf\.js/,
          use: 'raw-loader'
        }
      ]
    }
  };
  