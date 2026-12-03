var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(function(req, res, next) {
    console.log('The common middleware called');
    next();
});

app.get('/esimerkki', function(req, res) {
    res.send('olen esimerkki');
});

app.get('/example/:name', function(req, res) {
    res.send('Hello ' + req.params.name);
});

app.get('/example2/:firstName/:lastName', function(req, res) {
    res.send('Hello ' + req.params.firstName + ' ' + req.params.lastName);
});

app.post('/', function(req, res){
    res.send(req.body);
    console.log(req.body);
});

app.use('/', indexRouter);
app.use('/users', usersRouter);

module.exports = app;
