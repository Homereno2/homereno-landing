const fs = require("fs");
const path = require("path");
const { CITIES, thanksPage, thanksRedirect } = require("./thanks-page");

const roots = [__dirname, path.join(__dirname, "public")];

for (const root of roots) {
  fs.mkdirSync(path.join(root, "thanks"), { recursive: true });
  fs.writeFileSync(path.join(root, "thanks", "index.html"), thanksRedirect);
  for (const [city, config] of Object.entries(CITIES)) {
    const dir = path.join(root, "thanks", city);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, "index.html"),
      thanksPage({
        city,
        displayNumber: config.displayNumber,
        e164Number: config.e164,
      })
    );
  }
}
