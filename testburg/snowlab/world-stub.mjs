import * as T from 'three';
import {Snow} from './snow.mjs';
export const snow=new Snow(), deck=new T.Group(), snowM=new T.MeshStandardMaterial({color:0xf3f7fd,roughness:.95});
export const hAt=(x,z)=>snow.sample(x,z);
export const norm=(x,z,v=new T.Vector3())=>v.set(hAt(x-.06,z)-hAt(x+.06,z),.12,hAt(x,z-.06)-hAt(x,z+.06)).normalize();
export const puff=()=>{};
