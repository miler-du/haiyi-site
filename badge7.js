const tierFrames={free:"<defs><linearGradient id=\"fx\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"#00C7E6\"/><stop offset=\"1\" stop-color=\"#A23BFF\"/></linearGradient><linearGradient id=\"well\" x2=\"0\" y2=\"1\"><stop stop-color=\"#14203d\"/><stop offset=\"1\" stop-color=\"#0a1024\"/></linearGradient></defs><path d=\"M 128.00 25.00 L 217.20 179.50 L 38.80 179.50 Z M 128.00 54.00 L 192.09 165.00 L 63.91 165.00 Z\" fill=\"url(#well)\" fill-rule=\"evenodd\"/><path d=\"M 128.00 25.00 L 217.20 179.50 L 38.80 179.50 Z\" fill=\"none\" stroke=\"#344469\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M 128.00 25.00 L 217.20 179.50 L 38.80 179.50 Z\" fill=\"none\" stroke=\"url(#fx)\" stroke-width=\"9\" stroke-linejoin=\"round\"/><path d=\"M 59 188 h 45 l 10 -10 h 19\" fill=\"none\" stroke=\"#00C7E6\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"133\" cy=\"178\" r=\"4\" fill=\"#d5f8ff\"/>"};let tierFrameId=0;
function tierAv(name,tier){
  const frame=tierFrames[tier]||tierFrames.free;
  const id='tierFrame'+(++tierFrameId);
  const primary='#22d3ee';
  const highlight=({'1':'#ffc48a','2':'#edf4ff','3':'#fff09b','4':'#c6fff0','5':'#eadbff'})[tier]||primary;
  const colored=frame.replace(/#00c7e6/gi,primary).replace(/#a23bff/gi,highlight);
  const artwork=colored.replace(/\b(fx|well)(?=["\)])/g,(_,key)=>id+key);
  const ini=esc(String(name).replace(/^[^#]*#/,'').slice(0,2));
  return `<svg viewBox="0 0 256 256" class="tav" aria-hidden="true" data-noi18n="">${artwork}<text x="128" y="${tier==='free'?163:148}" text-anchor="middle" font-size="${tier==='free'?61:71}" font-weight="800" fill="#eef7ff" font-family="system-ui,sans-serif">${ini}</text></svg>`;
}