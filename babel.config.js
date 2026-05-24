module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@assets': './src/assets',
          '@components': './src/components',
          '@contexts': './src/contexts',
          '@global': './src/global',
          '@hooks': './src/hooks',
          '@lib': './src/lib',
          '@pages': './src/pages',
          '@types': './src/types',
          '@utils': './src/utils',
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json', '.svg'],
      },
    ],
  ],
};
