/**
 * One thank-you page for every city. Add a city by adding three values here,
 * then run `node build-thanks.js`.
 */
const CITIES = {
  gainesville: { displayNumber: "(352) 358-2445", e164: "+13523582445" },
  tampa: { displayNumber: "(813) 378-3885", e164: "+18133783885" },
};

function thanksPage({ city, displayNumber, e164Number }) {
  return `<!DOCTYPE html>
<html lang="en" data-city="${city}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thanks | Home Reno Hotspot</title>
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="Check your texts from Home Reno Hotspot at ${displayNumber}.">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; line-height: 1.55; color: #1a1a1a; background: #f4f5f7; }
    a { color: #0066cc; }
    main { max-width: 720px; margin: 0 auto; padding: 32px 20px; background: #fff; min-height: 100vh; }
    h1 { font-size: clamp(1.8rem, 5vw, 2.4rem); line-height: 1.15; }
    .btn { display: inline-block; background: #1a1a1a; color: #fff; text-decoration: none; border-radius: 10px; padding: 14px 18px; font-weight: 650; }
  </style>
</head>
<body>
  <main>
    <h1>Thanks! Check your texts.</h1>
    <p>We just texted you from ${displayNumber}. Reply with a pic of the sticker on the side of your water heater and your zip code, and we'll take it from there.</p>
    <p>Didn't get a text? Text us at ${displayNumber}.</p>
    <p><a class="btn" href="sms:${e164Number}">Text ${displayNumber}</a></p>
  </main>
</body>
</html>
`;
}

const thanksRedirect = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thanks | Home Reno Hotspot</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="canonical" href="https://homerenohotspot.com/thanks/gainesville">
  <meta http-equiv="refresh" content="0; url=/thanks/gainesville">
  <script>location.replace("/thanks/gainesville");</script>
</head>
<body>
  <p><a href="/thanks/gainesville">Continue</a></p>
</body>
</html>
`;

module.exports = { CITIES, thanksPage, thanksRedirect };
