const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin

module.exports = {
    mode: 'development',
    entry: {
        bundle: path.resolve(__dirname, 'src/index.js'),
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name][contenthash].js', // The [name] variable will replaced by whatever entry point key is there, for this case it's "bundle"
        // [contenthash] creates a hash key which is unique to a file. It helps with cache
        clean: true, // Deletes the older build files and create new onces
        assetModuleFilename: '[name][ext]' // This will maintain the original name for the assets in the dist folder
    },
    devtool: 'source-map', // This will enable source map 
    devServer: { // Contains the config for the development server
        static: {
            directory: path.resolve(__dirname, 'dist') // Webpack serves bundles from memory first, and static files from dist only when explicitly requested
        },
        port: 5000, // Custom port, default is 8080
        open: true, // Opens the brower window automatically
        hot: true, // Hot reloading
        compress: true, // Enable Gzip compression
        historyApiFallback: true // Client side routing
    },
    module: { // Here we configure the loaders
        rules: [
            {
                test: /\.scss$/, // Regex to match the file type or extension
                use: [ // List down the loaders
                    'style-loader',
                    'css-loader',
                    'sass-loader'
                ]
            },
            {
                test: /\.js$/, // Babel adds compatibility for older brower
                exclude: /node_modules/, // Won't do anything for node_modules
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            },
            { // Asset resource loader
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource'

            }
        ]
    },
    plugins: [ // This is how to configure plugins
        new HtmlWebpackPlugin({
            title: "Webpack App",
            filename: "index.html",
            template: "src/template.html" // W/O template, the changes in the HTML file won't be presisted after the build
        }),
        new BundleAnalyzerPlugin()
    ]
}