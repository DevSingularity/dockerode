import express from 'express';
import Docker from 'dockerode';
import { findIfImageExists } from './utils.js';

const docker = new Docker();

const BASE_DOMAIN = process.env.BASE_DOMAIN || 'localhost';

function pullImage(image, tag) {
    return new Promise((resolve, reject) => {
        docker.pull(`${image}:${tag}`, (err, stream) => {
            if (err) return reject(err);
            
            // Track progress and resolve only when the stream ends
            docker.modem.followProgress(stream, onFinished, onProgress);

            function onFinished(err, output) {
                if (err) return reject(err);
                resolve(output);
            }

            function onProgress(event) {
                console.log(event.status);
            }
        });
    });
}

const managementApp = express();

managementApp.get('/', (req, res) => {
    return res.status(200).send('Management server is running');
});

managementApp.use(express.json());

managementApp.post('/container', async (req, res) => {
    const { image, tag } = req.body;
    const systemImages = await docker.listImages();
    const imageExists = await findIfImageExists(systemImages, image, tag);

    if (!imageExists) {
        console.log(`Image ${image}:${tag} does not exist. Pulling image...`);
        await pullImage(image, tag);
        console.log(`Image ${image}:${tag} pulled successfully.`);
    }

    const container = await docker.createContainer({
        Image: `${image}:${tag}`,
        // Cmd: ['sleep', '300'],  for testing purposes for alipne:latest
        HostConfig: {
            AutoRemove: true,
        },
    });

    //TODO: connect this container to the network same as which the server is running on

    const networkName = docker.getNetwork('deploy-engine-network');
    
    await container.start();
    const containerInfo = await container.inspect();
    networkName.connect({ Container: containerInfo.Id });

    console.log(`Container started with ID: ${container.id} and Name: ${containerInfo.Name}`);
    return res.status(201).json({
        status: 'success',
        data: {
            containerId: container.id,
            containerName: containerInfo.Name.replace(/^\//, ''),
            domain: `${containerInfo.Name.replace(/^\//, '')}.${BASE_DOMAIN}`,
        }
    });
});

managementApp.get('/health', (req, res) => {
  res.status(200).send('OK');
});


export { managementApp };