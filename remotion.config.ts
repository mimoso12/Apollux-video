import {existsSync} from 'node:fs';
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setCrf(17);
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709');
Config.setAudioBitrate('256k');
Config.setOverwriteOutput(true);

// Opcional: usa um Chrome já instalado em vez de baixar o do Remotion.
const chrome = process.env.REMOTION_CHROME;
if (chrome && existsSync(chrome)) Config.setBrowserExecutable(chrome);
