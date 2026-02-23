const express = require('express');
const mqtt = require('mqtt');
const app = express();
const port = 3000;

// Middleware para procesar JSON
app.use(express.json());

// Configuración de HiveMQ
const mqttUrl = 'mqtts://a3e508d559ca4457b5975767da9c5cae.s1.eu.hivemq.cloud:8883';
const topic = 'htk33/setFc';

// Opciones de conexión (Añade tu usuario y contraseña de HiveMQ aquí)
const mqttOptions = {
    username: 'Webserver', 
        password: '12345678aA',
        };

        // Ruta POST para recibir el ritmo cardíaco
        app.post('/heartrate', (req, res) => {
            const { heartrate } = req.body;

                if (typeof heartrate !== 'number') {
                        return res.status(400).send('Error: heartrate debe ser un número entero.');
                            }

                                console.log(`Recibido: ${heartrate} BPM. Conectando a HiveMQ...`);

                                    // Crear cliente MQTT
                                        const client = mqtt.connect(mqttUrl, mqttOptions);

                                            client.on('connect', () => {
                                                    // Publicar el valor como string (MQTT maneja mejor strings/buffers)
                                                            client.publish(topic, heartrate.toString(), { qos: 1 }, (err) => {
                                                                        if (!err) {
                                                                                        console.log(`Publicado con éxito en ${topic}`);
                                                                                                        res.status(200).send('Dato enviado a MQTT');
                                                                                                                    } else {
                                                                                                                                    console.error('Error al publicar:', err);
                                                                                                                                                    res.status(500).send('Error al publicar en MQTT');
                                                                                                                                                                }
                                                                                                                                                                            client.end(); // Cerrar conexión después de enviar
                                                                                                                                                                                    });
                                                                                                                                                                                        });

                                                                                                                                                                                            client.on('error', (err) => {
                                                                                                                                                                                                    console.error('Error de conexión MQTT:', err);
                                                                                                                                                                                                            res.status(500).send('Error de conexión con el broker');
                                                                                                                                                                                                                    client.end();
                                                                                                                                                                                                                        });
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                        app.listen(port, () => {
                                                                                                                                                                                                                            console.log(`Servidor web escuchando en http://localhost:${port}`);
                                                                                                                                                                                                                            });