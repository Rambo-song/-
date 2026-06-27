import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import "./Grainient.css";

type GrainientProps = {
  color1?: string;
  color2?: string;
  color3?: string;
  timeSpeed?: number;
  colorBalance?: number;
  warpStrength?: number;
  warpFrequency?: number;
  warpSpeed?: number;
  warpAmplitude?: number;
  blendAngle?: number;
  blendSoftness?: number;
  rotationAmount?: number;
  noiseScale?: number;
  grainAmount?: number;
  grainScale?: number;
  grainAnimated?: boolean;
  contrast?: number;
  gamma?: number;
  saturation?: number;
  centerX?: number;
  centerY?: number;
  zoom?: number;
  className?: string;
};

const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [1, 1, 1];
  return [
    Number.parseInt(result[1], 16) / 255,
    Number.parseInt(result[2], 16) / 255,
    Number.parseInt(result[3], 16) / 255,
  ];
};

const vertex = `#version 300 es
in vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}
`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform float uTimeSpeed;
uniform float uColorBalance;
uniform float uWarpStrength;
uniform float uWarpFrequency;
uniform float uWarpSpeed;
uniform float uWarpAmplitude;
uniform float uBlendAngle;
uniform float uBlendSoftness;
uniform float uRotationAmount;
uniform float uNoiseScale;
uniform float uGrainAmount;
uniform float uGrainScale;
uniform float uGrainAnimated;
uniform float uContrast;
uniform float uGamma;
uniform float uSaturation;
uniform vec2 uCenterOffset;
uniform float uZoom;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
out vec4 fragColor;
#define S(a,b,t) smoothstep(a,b,t)
mat2 Rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec2 hash(vec2 p){p=vec2(dot(p,vec2(2127.1,81.17)),dot(p,vec2(1269.5,283.37)));return fract(sin(p)*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);
  float n=mix(
    mix(dot(-1.0+2.0*hash(i),f),dot(-1.0+2.0*hash(i+vec2(1.,0.)),f-vec2(1.,0.)),u.x),
    mix(dot(-1.0+2.0*hash(i+vec2(0.,1.)),f-vec2(0.,1.)),dot(-1.0+2.0*hash(i+vec2(1.)),f-vec2(1.)),u.x),
    u.y
  );
  return .5+.5*n;
}
void mainImage(out vec4 o,vec2 C){
  float t=iTime*uTimeSpeed;
  vec2 uv=C/iResolution.xy;
  float ratio=iResolution.x/iResolution.y;
  vec2 tuv=uv-.5+uCenterOffset;
  tuv/=max(uZoom,.001);
  float degree=noise(vec2(t*.1,tuv.x*tuv.y)*uNoiseScale);
  tuv.y*=1./ratio;
  tuv*=Rot(radians((degree-.5)*uRotationAmount+180.));
  tuv.y*=ratio;
  float ws=max(uWarpStrength,.001);
  float amplitude=uWarpAmplitude/ws;
  float warpTime=t*uWarpSpeed;
  tuv.x+=sin(tuv.y*uWarpFrequency+warpTime)/amplitude;
  tuv.y+=sin(tuv.x*(uWarpFrequency*1.5)+warpTime)/(amplitude*.5);
  float b=uColorBalance;
  float s=max(uBlendSoftness,0.);
  float blendX=(tuv*Rot(radians(uBlendAngle))).x;
  float edge0=-.3-b-s;
  float edge1=.2-b+s;
  vec3 layer1=mix(uColor3,uColor2,S(edge0,edge1,blendX));
  vec3 layer2=mix(uColor2,uColor1,S(edge0,edge1,blendX));
  vec3 col=mix(layer1,layer2,S(.5-b+s,-.3-b-s,tuv.y));
  vec2 grainUv=uv*max(uGrainScale,.001);
  if(uGrainAnimated>.5)grainUv+=vec2(iTime*.05);
  float grain=fract(sin(dot(grainUv,vec2(12.9898,78.233)))*43758.5453);
  col+=(grain-.5)*uGrainAmount;
  col=(col-.5)*uContrast+.5;
  float luma=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(luma),col,uSaturation);
  col=pow(max(col,0.),vec3(1./max(uGamma,.001)));
  o=vec4(clamp(col,0.,1.),1.);
}
void main(){vec4 o=vec4(0.);mainImage(o,gl_FragCoord.xy);fragColor=o;}
`;

export default function Grainient({
  color1 = "#ff453a",
  color2 = "#9f0d22",
  color3 = "#090607",
  timeSpeed = 0.15,
  colorBalance = -0.08,
  warpStrength = 0.9,
  warpFrequency = 4,
  warpSpeed = 1,
  warpAmplitude = 70,
  blendAngle = -18,
  blendSoftness = 0.12,
  rotationAmount = 260,
  noiseScale = 1.6,
  grainAmount = 0.08,
  grainScale = 2,
  grainAnimated = true,
  contrast = 1.25,
  gamma = 1.05,
  saturation = 0.92,
  centerX = 0,
  centerY = 0,
  zoom = 1.05,
  className = "",
}: GrainientProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({
      webgl: 2,
      alpha: true,
      antialias: false,
      dpr: Math.min(window.devicePixelRatio || 1, 1.5),
    });
    const gl = renderer.gl;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const geometry = new Triangle(gl);
    const uniforms = {
      iTime: { value: 0 },
      iResolution: { value: new Float32Array([1, 1]) },
      uTimeSpeed: { value: timeSpeed },
      uColorBalance: { value: colorBalance },
      uWarpStrength: { value: warpStrength },
      uWarpFrequency: { value: warpFrequency },
      uWarpSpeed: { value: warpSpeed },
      uWarpAmplitude: { value: warpAmplitude },
      uBlendAngle: { value: blendAngle },
      uBlendSoftness: { value: blendSoftness },
      uRotationAmount: { value: rotationAmount },
      uNoiseScale: { value: noiseScale },
      uGrainAmount: { value: grainAmount },
      uGrainScale: { value: grainScale },
      uGrainAnimated: { value: grainAnimated ? 1 : 0 },
      uContrast: { value: contrast },
      uGamma: { value: gamma },
      uSaturation: { value: saturation },
      uCenterOffset: { value: new Float32Array([centerX, centerY]) },
      uZoom: { value: zoom },
      uColor1: { value: new Float32Array(hexToRgb(color1)) },
      uColor2: { value: new Float32Array(hexToRgb(color2)) },
      uColor3: { value: new Float32Array(hexToRgb(color3)) },
    };
    const program = new Program(gl, { vertex, fragment, uniforms });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height));
      uniforms.iResolution.value[0] = gl.drawingBufferWidth;
      uniforms.iResolution.value[1] = gl.drawingBufferHeight;
      renderer.render({ scene: mesh });
    };

    const startedAt = performance.now();
    let raf = 0;
    let visible = true;
    let pageVisible = !document.hidden;
    const loop = (now: number) => {
      uniforms.iTime.value = (now - startedAt) * 0.001;
      renderer.render({ scene: mesh });
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (visible && pageVisible && !raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else stop();
    };

    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.remove();
    };
  }, [
    blendAngle, blendSoftness, centerX, centerY, color1, color2, color3,
    colorBalance, contrast, gamma, grainAmount, grainAnimated, grainScale,
    noiseScale, rotationAmount, saturation, timeSpeed, warpAmplitude,
    warpFrequency, warpSpeed, warpStrength, zoom,
  ]);

  return <div ref={containerRef} className={`grainient-container ${className}`.trim()} />;
}
