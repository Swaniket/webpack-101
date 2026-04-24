# Webpack

### What is webpack?

- Webpack is a static module bundler for Javascript applications. It converts modules with dependencies to static assets (.js, .css, .jpg, .png)

![Webpack image](./assets/image.png)

- Webpack follows a `commonjs` syntax. So `module.exports = {}` is a valid webpack config
- Default webpack file name -> `webpack.config.js`

### Webpack keymap

| Key            | Sub-Key        | Example                                      | Description |
|----------------|----------------|----------------------------------------------|-------------|
| mode           | —              | development / production                     | Controls optimization level and build behavior |
| entry          | —              | ./src/index.js                               | Entry point(s) of the application |
| output         | path           | path.resolve(__dirname, 'dist')              | Output directory (must be absolute) |
| output         | filename       | [name].[contenthash].js                      | Name of bundled files |
| output         | clean          | true                                         | Cleans output directory before each build |
| module         | rules          | [{ test: /\.js$/, use: 'babel-loader' }]     | Defines how different file types are handled with loaders |
| module.rules   | test           | /\.js$/                                      | Regex to match file types |
| module.rules   | use            | babel-loader                                 | Loader(s) used to transform files |
| module.rules   | exclude        | /node_modules/                               | Excludes files/folders from processing |
| plugins        | —              | [new HtmlWebpackPlugin()]                    | Extends Webpack functionality |
| devServer      | port           | 3000                                         | Port for development server |
| devServer      | open           | true                                         | Opens browser automatically |
| devServer      | hot            | true                                         | Enables Hot Module Replacement (HMR) |
| devServer      | historyApiFallback | true                                     | Supports client-side routing (SPA) |
| resolve        | extensions     | ['.js', '.jsx']                              | File extensions Webpack resolves automatically |
| resolve        | alias          | { '@': path.resolve(__dirname, 'src') }      | Creates path aliases |
| optimization   | splitChunks    | { chunks: 'all' }                            | Enables code splitting |
| optimization   | runtimeChunk   | 'single'                                     | Separates runtime code |
| externals      | —              | { react: 'React' }                           | Excludes dependencies from bundle |
| performance    | hints          | false                                        | Controls performance warnings |
| devtool        | —              | source-map                                   | Controls source map generation |


### Loaders

- Loaders are transformers. They tell webpack how to handle the files that aren't plain JavaScript. Webpack only understands JavaScript & JSON by default. 
- Loaders **transforms individual files**. 
- Loaders convert `CSS, Images, TypeScript, JSX, SASS` etc into something that webpack can bundle


### Plugins

- Plugin hooks into the entire build process and can modify bundles, inject assets, optimize outputs etc.
- They can run at different stages of the Webpack lifecycle.
- Work at a global level, not per file

    #### Example **HtmlWebpackPlugin:**
    - It generates `index.html` automatically.
    - Injects the `bundled JS` into it.


### Babel

- Babel is a tool that converts mordern JS syntax into a syntax that browser understands.
- `babel-loader` lets Webpack understand and bundle modern JavaScript by converting it into compatible JavaScript.

    #### When to use it?
    - Using modern ES6 features.
    - Using React JSX
    - Supporting older browers


## Notes

- Bundle Analyzer available at `http://127.0.0.1:8888/`
- Refer to this git repo for the webpack starter template
- Following this youtube video: https://www.youtube.com/watch?v=IZGNcSuwBZs