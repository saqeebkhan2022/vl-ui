import he from 'he';
const base=(process.env.API_INTERNAL_URL||process.env.NEXT_PUBLIC_API_URL||'http://localhost:8080/api').replace(/\/$/,'');
export const site=(process.env.SITE_URL||'https://www.victoryline.ae').replace(/\/$/,'');
export async function getPublic(path){const live=path==='/webinars'||path==='/brokers';const r=await fetch(base+path,live?{cache:'no-store'}:{next:{revalidate:300}});if(r.status===404)return null;if(!r.ok)throw Error('Service temporarily unavailable');return r.json()}
export async function listPublic(path){try{const rows=await getPublic(path);if(!Array.isArray(rows))throw Error('Invalid response');return {rows,error:false}}catch{return {rows:[],error:true}}}
export function imageUrl(path){if(!path||!/^\/api\/(?:articles\/[a-z0-9-]+|brokers\/\d+)\/image$/.test(path))return null;return (process.env.NEXT_PUBLIC_API_URL||'http://localhost:8080/api').replace(/\/api\/?$/,'')+path}
export const plain=s=>he.decode(String(s||'').replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
export const safeLink=s=>/^https?:\/\//i.test(s||'')?s:null;
