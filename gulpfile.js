const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

// Caminhos de origem e destino
const paths = {
    styles: { src: './src/styles/**/*.scss', dest: './dist/css' },
    scripts: { src: './src/scripts/**/*.js', dest: './dist/js' },
    images: { src: './src/images/**/*', dest: './dist/images' },
    html: { src: './*.html' }
};

// 1. Compilação do SASS
function compilaSass() {
    return gulp.src('./src/styles/style.scss')
        .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
        .pipe(gulp.dest(paths.styles.dest))
        .pipe(browserSync.stream()); // Injeta o CSS sem recarregar a página toda
}

// 2. Compressão de JS
function comprimeJs() {
    return gulp.src(paths.scripts.src)
        .pipe(uglify())
        .pipe(gulp.dest(paths.scripts.dest))
        .pipe(browserSync.stream());
}

// 3. Otimização de Imagens
function otimizaImagens() {
    return gulp.src(paths.images.src)
        .pipe(imagemin())
        .pipe(gulp.dest(paths.images.dest));
}

// 4. Servidor Local e Observador (Watch)
function watchFiles() {
    browserSync.init({
        server: {
            baseDir: "./" // Servidor rodando na raiz do projeto
        }
    });

    // Observa mudanças e executa as tarefas
    gulp.watch(paths.styles.src, compilaSass);
    gulp.watch(paths.scripts.src, comprimeJs);
    gulp.watch(paths.images.src, otimizaImagens);
    gulp.watch(paths.html.src).on('change', browserSync.reload); // Recarrega se o HTML mudar
}

// Exportação das Tarefas
exports.sass = compilaSass;
exports.js = comprimeJs;
exports.images = otimizaImagens;
exports.watch = watchFiles;

// Tarefa padrão: executa tudo e abre o navegador
exports.default = gulp.series(
    gulp.parallel(compilaSass, comprimeJs, otimizaImagens),
    watchFiles
);

const ghPages = require('gulp-gh-pages');

// Tarefa de Deploy
function deploy() {
    return gulp.src('./dist/**/*') // Envia tudo o que está na pasta dist
        .pipe(ghPages());
}

exports.deploy = deploy;