const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

// A studio product shot, traced per pixel: one bottle, a curved paper backdrop and one softbox you can move.
const FRAG = `precision highp float;
uniform vec2 res;uniform vec3 light;uniform float soft;uniform vec3 eye;uniform vec3 aim;uniform float zoom;uniform float gain;uniform sampler2D label;
float rbox(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float body(vec3 p){vec2 q=vec2(length(p.xz),p.y);
 float a=rbox(q-vec2(0.,.78),vec2(.5,.78),.16);float n=rbox(q-vec2(0.,1.6),vec2(.17,.16),.03);return smin(a,n,.12);}
float cap(vec3 p){vec2 q=vec2(length(p.xz),p.y);return rbox(q-vec2(0.,1.93),vec2(.23,.24),.03);}
float set(vec3 p){return smin(p.y,p.z+2.6,1.6);}
vec2 map(vec3 p){vec2 d=vec2(set(p),0.);float b=body(p);if(b<d.x)d=vec2(b,1.);float c=cap(p);if(c<d.x)d=vec2(c,2.);return d;}
float obj(vec3 p){return min(body(p),cap(p));}
vec3 nrm(vec3 p){vec2 e=vec2(.0012,0.);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
float shadow(vec3 o,vec3 d,float m,float k){float r=1.,t=.03;for(int i=0;i<36;i++){float h=obj(o+d*t);r=min(r,.5+.5*h*k/t);if(r<0.||t>m)break;t+=clamp(h,.03,.22);}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
vec3 AX;vec3 AY;vec3 AN;
float box(vec3 o,vec3 d,float blur){float dn=dot(d,AN);if(dn>-.001)return 0.;float t=dot(light-o,AN)/dn;if(t<0.)return 0.;
 vec3 h=o+d*t-light;vec2 q=abs(vec2(dot(h,AX),dot(h,AY)));vec2 s=vec2(.55,1.25)*(.35+soft*1.35);
 vec2 e=smoothstep(s+blur,s-blur,q);return e.x*e.y*(.78+.22*exp(-dot(q,q)));}
vec3 paper(vec3 p,vec3 n){vec3 L=light-p;float r2=dot(L,L);L/=sqrt(r2);
 float sh=shadow(p+n*.01,L,sqrt(r2),mix(26.,3.2,soft));float ao=clamp(.35+.65*smoothstep(0.,.75,obj(p)),0.,1.);
 float f=max(dot(n,L),0.)*(.16+.84*smoothstep(-.35,.9,dot(-L,AN)))*13./r2;return vec3(.80,.79,.775)*(f*sh+(.10+.10*soft)*ao);}
vec3 shade(vec2 uv){
 vec3 ro=eye,ta=aim;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);
 vec3 rd=normalize(f*zoom+r*uv.x+u*uv.y);float t=.6;float m=-1.;
 for(int i=0;i<130;i++){vec2 h=map(ro+rd*t);if(h.x<.00022*t){m=h.y;break;}t+=h.x*.9;if(t>40.)break;}
 if(m<0.)return vec3(.05);
 vec3 p=ro+rd*t,n=nrm(p);if(m<.5)return paper(p,n);
 vec3 L=normalize(light-p);float nl=max(dot(n,L)*(1.-.3*soft)+.3*soft,0.)*(.2+.8*max(dot(-L,AN),0.))*10./dot(light-p,light-p);
 vec3 R=reflect(rd,n);float fr=pow(1.-max(dot(n,-rd),0.),5.);
 float ground=smoothstep(.15,-.5,R.y);vec3 gp=p+R*(p.y/max(-R.y,.12));
 vec3 env=mix(vec3(.028),vec3(.12)*(.4+1.6*nl)+.02,ground);
 float back=smoothstep(.1,.9,-R.z);env+=back*.10*vec3(1.,.98,.95);
 float a=atan(p.x,p.z);bool lab=m<1.5&&p.y>.34&&p.y<1.12&&abs(a)<.86;
 if(m>1.5){float s=box(p,R,.16);vec3 al=vec3(.86,.84,.8);return al*(s*1.9+env*1.7+nl*.10);}
 if(lab){vec3 c=pow(texture2D(label,vec2(a/1.72+.5,(p.y-.34)/.78)).rgb,vec3(2.2))*.92;return c*(nl*.95+.11)+box(p,R,.5)*.04;}
 vec3 base=vec3(.010,.017,.022);float s=box(p,R,.045);
 return base*(nl*6.+.4)+(s*1.5+env)*(.05+.95*fr)+s*.34;}
void main(){AN=normalize(vec3(0.,.95,0.)-light);AX=normalize(cross(vec3(0.,1.,0.),AN));AY=cross(AN,AX);
 vec3 c=vec3(0.);float sc=max(1./res.y,.95/res.x);
 for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 o=vec2(float(i),float(j))*.5-.25;c+=shade((gl_FragCoord.xy+o-.5*res)*2.*sc);}
 c*=.25*gain;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5);gl_FragColor=vec4(c+(g-.5)*.014,1.);}`

export type Shot = { light: [number, number, number]; soft: number; eye: [number, number, number]; aim: [number, number, number]; zoom: number; gain?: number }

/** Where a light sits, from its angle around the product (0 is beside the camera) and its height. */
export const lightAt = (degrees: number, height: number, distance = 3): Shot['light'] => {
  const a = (degrees * Math.PI) / 180

  return [Math.sin(a) * distance, height, Math.cos(a) * distance]
}

function drawLabel() {
  const c = document.createElement('canvas')
  const x = c.getContext('2d')!
  const font = getComputedStyle(document.querySelector('.site') ?? document.body).fontFamily

  c.width = 1024
  c.height = 512

  // Stretched on the bottle to about 1.1 : 1, so draw in that space.
  x.scale(1024 / 1000, 512 / 900)
  x.fillStyle = '#f2f0ec'
  x.fillRect(0, 0, 1000, 900)
  ;['#fdbd4b', '#526fff', '#ff5c5c'].forEach((f, i) => {
    x.fillStyle = f
    x.beginPath()
    x.moveTo(118 + i * 62, 96)
    x.lineTo(156 + i * 62, 96)
    x.lineTo(118 + i * 62, 226)
    x.lineTo(80 + i * 62, 226)
    x.fill()
  })
  x.fillStyle = '#1b1a18'
  x.font = `600 132px ${font}`
  x.letterSpacing = '-6px'
  x.fillText('Studio', 74, 560)
  x.fillText('Practice', 74, 690)
  x.font = `500 58px ${font}`
  x.letterSpacing = '0px'
  x.fillText('Lesson one', 80, 806)
  x.textAlign = 'right'
  x.fillText('50 ml', 920, 806)

  return c
}

/** Sets up the canvas and returns a function that draws one frame, or null without WebGL. */
export function createStudio(el: HTMLCanvasElement) {
  const gl = el.getContext('webgl', { antialias: false })
  const prog = gl?.createProgram()

  if (!gl || !prog) return null

  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG]
  ] as const) {
    const s = gl.createShader(type)!

    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s))
    gl.attachShader(prog, s)
  }

  gl.bindAttribLocation(prog, 0, 'p')
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, drawLabel())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)

  const u = Object.fromEntries(['res', 'light', 'soft', 'eye', 'aim', 'zoom', 'gain'].map(n => [n, gl.getUniformLocation(prog, n)]))

  return (s: Shot) => {
    gl.viewport(0, 0, el.width, el.height)
    gl.uniform2f(u.res, el.width, el.height)
    gl.uniform3f(u.light, ...s.light)
    gl.uniform1f(u.soft, s.soft)
    gl.uniform3f(u.eye, ...s.eye)
    gl.uniform3f(u.aim, ...s.aim)
    gl.uniform1f(u.zoom, s.zoom)
    gl.uniform1f(u.gain, s.gain ?? 1.25)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

/** Matches the drawing size to the element, capped so phones and older laptops stay smooth. */
export function fit(el: HTMLCanvasElement, widest: number) {
  const { width, height } = el.getBoundingClientRect()
  const scale = Math.min(window.devicePixelRatio, 1.5, widest / Math.max(width, 1))

  el.width = Math.max(1, Math.round(width * scale))
  el.height = Math.max(1, Math.round(height * scale))
}
