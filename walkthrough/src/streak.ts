const DAY=86_400_000;
const pad=(n:number)=>String(n).padStart(2,'0');
export const localDay=(date:Date)=>`${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
const ordinal=(day:string)=>Date.parse(`${day}T00:00:00Z`)/DAY;
export function validTrainingDays(value:unknown):value is string[]{
 return Array.isArray(value)&&value.length<=36600&&value.every(day=>typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(ordinal(day))&&new Date(ordinal(day)*DAY).toISOString().slice(0,10)===day);
}
export function trainingDays(ledger:unknown, progress:Readonly<Record<string,string|boolean>>):string[]{
 if(validTrainingDays(ledger)) return [...new Set(ledger)].sort();
 const days=new Set<string>();
 for(const value of Object.values(progress)) if(typeof value==='string'){
  const date=new Date(value);if(Number.isFinite(date.getTime()))days.add(localDay(date));
 }
 return [...days].sort();
}
export const recordTrainingDay=(days:readonly string[],date:Date)=>[...new Set([...days,localDay(date)])].sort();
export function currentStreak(days:readonly string[],now:Date):number{
 const marked=new Set(days.map(ordinal));let day=ordinal(localDay(now));if(!marked.has(day))day--;
 let count=0;while(marked.has(day)){count++;day--;}
 return count;
}
