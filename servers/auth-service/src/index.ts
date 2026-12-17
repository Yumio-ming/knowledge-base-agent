import http from 'node:http';

import './configs/env';
import { createServer } from './app';

const server = createServer();
http.createServer(server).listen(process.env.PORT, () => console.log(`Auth Server is running on ${process.env.PORT}`));