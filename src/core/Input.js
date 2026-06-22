const Input = {
  _held: new Set(),
  _justPressed: new Set(),
  init() {
    window.addEventListener('keydown',(e)=>{if(!this._held.has(e.code))this._justPressed.add(e.code);this._held.add(e.code);});
    window.addEventListener('keyup',(e)=>{this._held.delete(e.code);});
  },
  isHeld(code){return this._held.has(code);},
  wasJustPressed(code){return this._justPressed.has(code);},
  clearJustPressed(){this._justPressed.clear();},
};
