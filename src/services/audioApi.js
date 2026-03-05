export default async function getAudioUrl(text){

try{

const res = await fetch(
"https://vnews-backend.onrender.com/v1/audio?text="+encodeURIComponent(text)
);

const data = await res.json();

return data?.audio || null;

}catch(e){

console.log("Audio API error",e);

return null;

}

}