var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Dog APIから犬の画像を取得する
app.get('/api/dog', async (req, res) => {
  try {
    const response = await fetch(
      'https://dog.ceo/api/breeds/image/random'
    );

    const data = await response.json();
    res.json(data);

  } catch (error) {
    res.status(500).json({
      message: '画像の取得に失敗しました'
    });
  }
});

app.use('/', indexRouter);
app.use('/users', usersRouter);

// ★★★ 以下が追加箇所 ★★★
// 犬の画像を取得するAPI
app.get('/api/dog', async function(req, res, next) {
  try {
    const response = await fetch(
      'https://dog.ceo/api/breeds/image/random'
    );

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({
    message:'画像の取得に失敗しました'
    });
  }
});
// ★★★ 追加箇所ここまで ★★★

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
