import { AUDIO_API } from "../config/api";

export default async function getAudioUrl(text){

try{

const res = await fetch(
`${AUDIO_API}?text=${encodeURIComponent(text)}`
);

const data = await res.json();

return data.audio;

}catch{

return null;

}

}