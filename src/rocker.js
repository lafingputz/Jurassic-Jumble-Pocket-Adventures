export function rockerDirection(clientX,left,width){
  if(!Number.isFinite(clientX)||!Number.isFinite(left)||!Number.isFinite(width)||width<=0)return 0;
  const fraction=(clientX-left)/width;
  return fraction<.44?-1:fraction>.56?1:0;
}
