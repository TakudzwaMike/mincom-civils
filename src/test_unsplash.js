const https = require('https'); 
const qs = ['mining earthworks', 'infrastructure highway construction', 'motor grader road', 'massive dump truck open pit']; 
qs.forEach(q => { 
  https.get('https://unsplash.com/napi/search/photos?query=' + encodeURIComponent(q) + '&per_page=1&orientation=landscape', {headers: {'User-Agent': 'Mozilla/5.0'}}, (res) => { 
    let rawData = ''; 
    res.on('data', (chunk) => { rawData += chunk; }); 
    res.on('end', () => { 
      try { 
        const parsedData = JSON.parse(rawData);
        if(parsedData.results && parsedData.results.length > 0) {
            console.log(parsedData.results[0].urls.raw.split('?')[0]); 
        } else {
            console.log("No results for " + q);
        }
      } catch (e) { 
        console.error(e.message); 
      } 
    }); 
  }); 
});
