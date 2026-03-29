require('dotenv').config();
const express = require('express');
const multer = require('multer');
const axios = require('axios');
const path = require('path');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const port = process.env.PORT || 3000;
const baseUrl = process.env.BASE_URL || `http://localhost:${port}`;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/docs', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'docs.html'));
});

const uploadLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 20,
    message: { status: false, error: 'Rate limit exceeded.' }
});

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }
});

const sendTelegram = async (n, s, u) => {
    if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return;
    const text = `🚀 *New Upload*\n\n📁 *Name:* \`${n}\`\n⚖️ *Size:* \`${s}\`\n🔗 *Link:* [Open File](${u})`;
    try { 
        await axios.post(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            chat_id: process.env.TELEGRAM_CHAT_ID, text, parse_mode: 'Markdown'
        }); 
    } catch (e) {}
};

app.get('/files/:filename', async (req, res) => {
    try {
        const meta = await axios.get(`https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/${req.params.filename}`, {
            headers: { 'Authorization': `token ${process.env.GITHUB_TOKEN}` }
        });

        const fileResponse = await axios({
            method: 'get',
            url: meta.data.download_url,
            responseType: 'stream'
        });

        res.setHeader('Content-Type', fileResponse.headers['content-type'] || 'image/jpeg');
        fileResponse.data.pipe(res);

    } catch (e) { 
        res.status(404).send('File Tidak Ada'); 
    }
});

app.post('/api/upload', uploadLimiter, upload.single('file'), async (req, res) => {
    try {
        let fileBuffer, originalName, mimeType, fileSizeMB;

        if (req.file) {
            fileBuffer = req.file.buffer;
            originalName = req.file.originalname;
            mimeType = req.file.mimetype;
            fileSizeMB = req.file.size / (1024 * 1024);
        } 
        else if (req.body.url) {
            const response = await axios.get(req.body.url, { responseType: 'arraybuffer', maxContentLength: 5 * 1024 * 1024 });
            fileBuffer = Buffer.from(response.data);
            const urlPath = new URL(req.body.url).pathname;
            originalName = path.basename(urlPath) || `file_${Date.now()}.bin`;
            mimeType = response.headers['content-type'] || 'application/octet-stream';
            fileSizeMB = fileBuffer.length / (1024 * 1024);
        } 
        else {
            return res.status(400).json({ status: false, error: 'Provide a file or URL' });
        }

        if (fileSizeMB > 5) return res.status(400).json({ status: false, error: 'File exceeds 5MB' });

        const fileName = `${Date.now()}_${originalName.replace(/\s+/g, '_')}`;
        const finalSizeStr = `${fileSizeMB.toFixed(2)} MB`;

        await axios.put(`https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/${fileName}`, {
            message: `upload ${fileName}`,
            content: fileBuffer.toString('base64')
        }, { headers: { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } });

        const finalUrl = `${baseUrl}/files/${fileName}`;
        await sendTelegram(fileName, finalSizeStr, finalUrl);

        res.status(200).json({ 
            status: true, 
            result: {
                name: fileName,
                url: finalUrl,
                mime: mimeType,
                size: finalSizeStr,
                isNew: true
            }
        });
    } catch (e) { 
        res.status(500).json({ status: false, error: 'Upload Failed. Valid Link?' }); 
    }
});

module.exports = app;

if (require.main === module) {
    app.listen(port, () => console.log(`Server: ${baseUrl}`));
}