import {STORAGE_KEY,cloneDemo} from "./state.js";
export function loadState(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return{state:cloneDemo(),warning:""};const data=JSON.parse(raw);if(!data||typeof data!=="object")throw Error("Invalid draft");return{state:{...cloneDemo(),...data},warning:""};}catch(e){return{state:cloneDemo(),warning:"Не удалось прочитать черновик. Продолжайте без сохранения."};}}
export function saveState(state){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));return true;}catch(e){return false;}}
export function resetState(){try{localStorage.removeItem(STORAGE_KEY);return true;}catch(e){return false;}}
