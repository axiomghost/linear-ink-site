import {posts} from '../../../posts.js';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
export function getStaticPaths(){
 return posts.flatMap(({frontmatter:{slug,stages},folder})=>stages.map(({file})=>({
   params:{slug,image:file},props:{folder}
 })));
}
export async function GET({params,props}){
 const png = await readFile(resolve('src',props.folder,params.image));
 return new Response(png,{headers:{'Content-Type':'image/png'}});
}
