import https from 'https';

const songs = [
  "Le donne lo sanno",
  "Tutti vogliono viaggiare in prima",
  "Eri bellissima",
  "Miss Mondo '99",
  "Si viene e si va",
  "Il mio nome è mai più",
  "Metti in circolo il tuo amore",
  "Voglio volere",
  "Niente paura",
  "Buonanotte all'Italia",
  "Il centro del mondo",
  "Un colpo all'anima",
  "Quella che non sei",
  "Ti sento",
  "Almeno credo"
];

const fetchPreview = (title) => {
  return new Promise((resolve) => {
    const query = encodeURIComponent(`Ligabue ${title}`);
    https.get(`https://itunes.apple.com/search?term=${query}&media=music&limit=1`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.results && json.results.length > 0) {
            resolve(json.results[0].previewUrl);
          } else {
            resolve(null);
          }
        } catch(e) {
          resolve(null);
        }
      });
    });
  });
};

async function main() {
  for (let title of songs) {
    const url = await fetchPreview(title);
    console.log(`{ title: "${title}", url: "${url}" },`);
  }
}
main();
