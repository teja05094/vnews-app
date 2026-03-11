import { API_BASE_URL } from "../config/api"

export default async function getAudioUrl(text){

try{

const r = await fetch(`${API_BASE_URL}/audio`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({ text })
})

const data = await r.json()

if(data && data.ok && data.audio){
return data.audio
}

return null

}catch(e){

console.log("AUDIO API ERROR:",e)

return null

}

}