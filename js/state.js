export const STORAGE_KEY="briz-artbook-draft-ru-v5";
export const palettes={
 mango:{name:"МАНГО-КЛУБ",number:"ПАЛИТРА 01",desc:"Солнечный жёлтый / сочный оранжевый / океанский контраст",colors:["#FF7626","#FFD34E","#FFF4DC","#173B3F"],ink:"#173B3F",paper:"#FFF4DC",accent:"#FF7626",soft:"#FFD34E"},
 sunset:{name:"ПОСЛЕ ЗАКАТА",number:"ПАЛИТРА 02",desc:"Коралловый закат / персиковый песок / вечерний индиго",colors:["#FF6548","#FFB45B","#FFF0DF","#292744"],ink:"#292744",paper:"#FFF0DF",accent:"#FF6548",soft:"#FFB45B"},
 citrus:{name:"ЦИТРУСОВАЯ ВОЛНА",number:"ПАЛИТРА 03",desc:"Лимонный / лаймовый / природный зелёный",colors:["#E7B92F","#B9D66B","#F8F6D9","#214B3D"],ink:"#214B3D",paper:"#F8F6D9",accent:"#E7B92F",soft:"#B9D66B"}
};
export const demoState={name:"БРИЗ",slogan:"Поймай волну. Почувствуй свободу.",audience:"Сёрферы, путешественники и любители активного отдыха, которые выбирают свободу, качество и яркие впечатления.",goal:"Создавать стильные и надёжные доски для сёрфинга, вдохновляя людей чаще выходить к океану и находить свой ритм.",character:"Смелый, солнечный, свободный, энергичный.",paletteId:"mango",fontId:"manrope",fontSize:64,previewText:"Поймай волну. Почувствуй свободу.",layoutId:"classic"};
export function cloneDemo(){return {...demoState};}
