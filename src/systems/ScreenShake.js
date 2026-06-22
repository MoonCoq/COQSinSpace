const ScreenShake = {
  intensity: 0,
  duration:  0,
  timer:     0,
  offsetX:   0,
  offsetY:   0,
  trigger(intensity, duration) { this.intensity=intensity; this.duration=duration; this.timer=duration; },
  update(dt) {
    if(this.timer<=0){this.offsetX=0;this.offsetY=0;return;}
    this.timer-=dt;
    const t=this.timer/this.duration;
    const mag=this.intensity*t;
    this.offsetX=(Math.random()*2-1)*mag;
    this.offsetY=(Math.random()*2-1)*mag;
  },
  reset() { this.intensity=0;this.duration=0;this.timer=0;this.offsetX=0;this.offsetY=0; },
};
