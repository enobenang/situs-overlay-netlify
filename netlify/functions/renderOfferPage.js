exports.handler = async (event) => {

    // 1. Periksa apakah ada parameter URL 'dari=promo'
    const source = event.queryStringParameters.dari;
    const isFromPromo = (source === 'promo');

    // 2. Siapkan script untuk menampilkan overlay (hanya jika isFromPromo true)
    let dynamicScript = ''; // Kosong secara default

    if (isFromPromo) {
        // Jika dari promo, isi variabel script dengan kode JavaScript
        // yang akan menampilkan overlay dan mengatur sumber iframe.
        dynamicScript = `
            <script>
                // Jalankan setelah halaman selesai dimuat
                window.addEventListener('load', () => {
                    const overlay = document.getElementById('website-overlay');
                    const iframe = document.getElementById('embedded-website');
                    
                    // Setel sumber iframe ke website target
                    iframe.src = "https://zerogpu-aoti-wan2-2-fp8da-aoti-faster.hf.space"; // Ganti dengan URL target Anda
                    
                    // Tampilkan overlay
                    overlay.style.display = 'flex';
                });
            </script>
        `;
    }

    // 3. Susun seluruh halaman HTML
    // Perhatikan bagaimana kita menyisipkan CSS dan struktur overlay langsung di sini.
    const htmlPage = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Penawaran Spesial Kami</title>
        
        <style>
            body { font-family: sans-serif; margin: 0; padding: 2rem; }
            h1, p { text-align: center; }
            #website-overlay {
                position: fixed; top: 0; left: 0;
                width: 100%; height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                z-index: 1000;
                display: none; /* PENTING: Sembunyi secara default */
                justify-content: center; align-items: center;
            }
            #website-overlay iframe { width: 90%; height: 90%; border: none; background: white; }
            #close-btn {
                position: absolute; top: 15px; right: 25px;
                font-size: 2.5rem; color: white; background: none;
                border: none; cursor: pointer;
            }
        </style>
        
        <link rel="canonical" href="${event.headers['x-forwarded-proto']}://${event.headers['host']}${event.path}" />
    </head>
    <body>
        <h1>🎁 Selamat Datang di Penawaran Spesial!</h1>
        <p>Terima kasih telah mengunjungi halaman kami.</p>

        <div id="website-overlay">
            <button id="close-btn" onclick="this.parentElement.style.display='none'">&times;</button>
            <iframe id="embedded-website" src="about:blank"></iframe>
        </div>

        ${dynamicScript}
    </body>
    </html>
    `;

    // 4. Kembalikan HTML lengkap sebagai respons
    return {
        statusCode: 200,
        headers: { 'Content-Type': 'text/html' },
        body: htmlPage,
    };
};