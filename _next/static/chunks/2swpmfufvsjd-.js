(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,43997,a=>{"use strict";var b=a.i(43476),c=a.i(71645);let d=[{home:[.06,.08],drift:[.16,.18],period:[37,31,53],radius:.46,colors:[0xa4dcc4,0xbfe3b0]},{home:[.94,.06],drift:[.18,.18],period:[41,43,59],radius:.43,colors:[0xfbdc88,0xfcd59c]},{home:[.08,.94],drift:[.18,.18],period:[47,37,61],radius:.46,colors:[0xb8d3f5,0xcacdf3]},{home:[.96,.9],drift:[.22,.18],period:[31,41,67],radius:.44,colors:[0xf4b4bd,0xf6bfb2]},{home:[.52,.5],drift:[.2,.18],period:[53,59,71],radius:.42,colors:[0xfdf9ef,0xfcf5e6]}],e=1e3/30,f=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 size;
uniform vec4 bend;
uniform vec3 spot[${d.length}];
uniform vec3 tint[${d.length}];
void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size;
  p += .085 * sin(p.yx * vec2(4.3, 3.7) + bend.xy);
  p += .05 * sin(p.yx * vec2(7.9, 6.8) + bend.zw);
  vec3 color = vec3(.98, .957, .902) * .06;
  float sum = .06;
  for (int i = 0; i < ${d.length}; i++) {
    vec2 d = (p - spot[i].xy) / spot[i].z;
    float k = exp(-dot(d, d));
    color += tint[i] * k;
    sum += k;
  }
  // Шум в пол-ступени яркости убирает полосы, которые бледный градиент даёт на 8 битах.
  float noise = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584))));
  gl_FragColor = vec4(color / sum + (noise - .5) / 255., 1.);
}`,g=(a,b)=>Math.sin(a/b*2*Math.PI),h=(a,b)=>(a>>b&255)/255;a.s(["CoverGradient",0,function(){let a=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let b,c=a.current,i=matchMedia("(prefers-reduced-motion: reduce)"),j=!1,k=!1,l=0,m=0,n=0,o=0;function p(a){l+=Math.min(Math.max(a-m,0),100)/1e3,m=a,b?.(l),c.dataset.ready="",n=window.setTimeout(()=>{o=requestAnimationFrame(p)},e-8)}function q(){let a=j&&!document.hidden&&!i.matches;a&&void 0===b&&(b=function(a){let b=a.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!b)return null;let c=b.createProgram();for(let[a,d]of[[b.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],[b.FRAGMENT_SHADER,f]]){let e=b.createShader(a);if(!e)return null;b.shaderSource(e,d),b.compileShader(e),b.attachShader(c,e)}if(b.bindAttribLocation(c,0,"a"),b.linkProgram(c),!b.getProgramParameter(c,b.LINK_STATUS))return null;b.useProgram(c),b.bindBuffer(b.ARRAY_BUFFER,b.createBuffer()),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),b.STATIC_DRAW),b.enableVertexAttribArray(0),b.vertexAttribPointer(0,2,b.FLOAT,!1,0,0);let e=b.getUniformLocation(c,"size"),i=b.getUniformLocation(c,"bend"),j=b.getUniformLocation(c,"spot"),k=b.getUniformLocation(c,"tint");return c=>{let{width:f,height:l}=a;b.viewport(0,0,f,l),b.uniform2f(e,f,l);let m=(a,b)=>(c/a%1+b)*2*Math.PI;b.uniform4f(i,m(29,0),m(-37,.3),m(-23,.6),m(31,.1)),b.uniform3fv(j,d.flatMap(({home:a,drift:b,period:d,radius:e})=>[a[0]+b[0]*g(c,d[0]),a[1]+b[1]*g(c,d[1]),e*(1+.16*g(c,d[2]))])),b.uniform3fv(k,d.flatMap(({colors:[a,b],period:d})=>{let e=.5-.5*Math.cos(c/d[2]*2*Math.PI);return[16,8,0].map(c=>h(a,c)*(1-e)+h(b,c)*e)})),b.drawArrays(b.TRIANGLES,0,3)}}(c)),(a&&=!!b)!==k&&(k=a,a?(m=performance.now(),o=requestAnimationFrame(p)):(clearTimeout(n),cancelAnimationFrame(o)))}function r(a){a.preventDefault(),b=null,delete c.dataset.ready,q()}function s(){b=void 0,q()}let t=new ResizeObserver(([{contentRect:a}])=>{let{width:d,height:e}=a;if(!d||!e)return;let f=Math.min(1,Math.sqrt(2e5/(d*e)));c.width=Math.round(d*f),c.height=Math.round(e*f),void 0!==c.dataset.ready&&b?.(l)}),u=new IntersectionObserver(a=>{j=a[a.length-1].isIntersecting,q()});return t.observe(c),u.observe(c.parentElement),document.addEventListener("visibilitychange",q),i.addEventListener("change",q),c.addEventListener("webglcontextlost",r),c.addEventListener("webglcontextrestored",s),()=>{j=!1,q(),t.disconnect(),u.disconnect(),document.removeEventListener("visibilitychange",q),i.removeEventListener("change",q),c.removeEventListener("webglcontextlost",r),c.removeEventListener("webglcontextrestored",s)}},[]),(0,b.jsx)("canvas",{ref:a,className:"cover-gradient","aria-hidden":"true"})}])}]);