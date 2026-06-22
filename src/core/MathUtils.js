const MathUtils = {
  distanceSq(x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1;return dx*dx+dy*dy;},
  distance(x1,y1,x2,y2){return Math.sqrt(this.distanceSq(x1,y1,x2,y2));},
  normalise(dx,dy){const len=Math.sqrt(dx*dx+dy*dy);if(len===0)return{x:0,y:0};return{x:dx/len,y:dy/len};},
  lerp(a,b,t){return a+(b-a)*t;},
  clamp(v,min,max){return Math.max(min,Math.min(max,v));},
  randFloat(min,max){return min+Math.random()*(max-min);},
  randInt(min,max){return Math.floor(Math.random()*(max-min+1))+min;},
  shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;},
};
