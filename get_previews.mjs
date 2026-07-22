import https from 'https';

const songs = [
  "Certe notti",
  "Urlando contro il cielo",
  "Piccola stella senza cielo",
  "Ho messo via",
  "Una vita da mediano",
  "Questa è la mia vita",
  "Tra palco e realtà",
  "Il giorno di dolore che uno ha",
  "Balliamo sul mondo",
  "Non è tempo per noi",
  "Leggero",
  "L'odore del sesso",
  "Gli ostacoli del cuore",
  "Happy Hour",
  "A modo tuo"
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
