const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

http.createServer((req, res) => {
  // /admin yoki / — index.html ga yo'naltirish
  let filePath = './petcare.html';
  
  if (req.url !== '/' && req.url !== '/admin' && req.url !== '/admin/') {
    // Boshqa fayllar (CSS, JS, rasm)
    filePath = '.' + req.url.split('?')[0];
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Topilmasa, index.html qaytarish (SPA uchun)
      fs.readFile('./petcare.html', (err2, data2) => {
        if (err2) { res.writeHead(404); res.end('404 Not Found'); return; }
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        res.end(data2);
      });
      return;
    }
    const ext = path.extname(filePath);
    const types = {'.html':'text/html','.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg'};
    res.writeHead(200, {'Content-Type': (types[ext]||'text/plain')+'; charset=utf-8'});
    res.end(data);
  });
}).listen(PORT, () => {
  console.log('✅ Server ishga tushdi:');
  console.log('   Sayt:  http://localhost:' + PORT);
  console.log('   Admin: http://localhost:' + PORT + '/admin');
}); 