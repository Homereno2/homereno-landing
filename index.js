const express = require('express');
const path = require('path');
const { CITIES, thanksPage } = require('./thanks-page');

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'public');

app.get(['/privacy', '/privacy/'], (_req, res) => {
  res.redirect(301, '/privacy-policy');
});

app.get(['/terms', '/terms/'], (_req, res) => {
  res.redirect(301, '/terms-of-service');
});

app.get(['/thanks', '/thanks/'], (_req, res) => {
  res.redirect(301, '/thanks/gainesville');
});

app.get(['/thanks/:city', '/thanks/:city/'], (req, res, next) => {
  const config = CITIES[req.params.city];
  if (!config) return next();
  res.set('X-Robots-Tag', 'noindex, nofollow');
  res.type('html').send(thanksPage({
    city: req.params.city,
    displayNumber: config.displayNumber,
    e164Number: config.e164,
  }));
});

app.use(express.static(publicDir));

app.get('/', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.get('/terms-of-service', (_req, res) => {
  res.sendFile(path.join(publicDir, 'terms-of-service.html'));
});

app.get('/privacy-policy', (_req, res) => {
  res.sendFile(path.join(publicDir, 'privacy-policy.html'));
});

app.get(['/partners', '/partners/'], (_req, res) => {
  res.sendFile(path.join(publicDir, 'partners/index.html'));
});

app.get('/partners/job/:id', (req, res) => {
  const sample = path.join(publicDir, 'partners/job', req.params.id, 'index.html');
  res.sendFile(sample, (error) => {
    if (error) {
      res
        .status(200)
        .type('html')
        .send('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Partner job</title></head><body><h1>Job details are available to the assigned partner</h1></body></html>');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Home Reno Hotspot serving on port ${PORT}`);
});
