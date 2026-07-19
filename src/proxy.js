import httpProxy from 'http-proxy';
import express from 'express';

const proxyApp = express();

const proxy = httpProxy.createProxyServer({ changeOrigin: true });

proxyApp.use((req, res) => {
    const containerName = req.headers.host.split('.')[0];
    proxy.web(req, res, { target: `http://${containerName}:80` });
});

proxy.on('error', (err, req, res) => {
    console.error(`Proxy error for ${req.headers.host}:`, err.message);
    res.status(502).json({ error: 'Container not found or unreachable' });
});

export { proxyApp };