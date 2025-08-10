const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // Point d'entrée de votre application
  entry: './src/index.js',
  
  // Sortie des fichiers compilés
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  
  // Configuration des modules et des règles
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  
  // Plugins utilisés pour améliorer la configuration
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html', // Chemin vers votre fichier HTML source
      filename: 'index.html'       // Nom du fichier HTML de sortie
    })
  ],
  
  // Configuration du mode (développement ou production)
  mode: 'development' // Utilisez 'production' pour les builds optimisés
};
