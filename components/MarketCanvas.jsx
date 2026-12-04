'use client';
import {useEffect,useRef} from 'react';
import {createMarketScene,drawMarketScene} from '../lib/marketScene';
export default function MarketCanvas(){
 const ref=useRef(null);
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas.getContext('2d'); if(!ctx)return;
  const parent=canvas.parentElement, motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let width=1,height=1,scene,frame=0,visible=true,last=0,elapsed=4;
  function paint(){drawMarketScene(ctx,width,height,elapsed,scene)}
  function resize(){const bounds=parent.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,1.5);width=Math.max(1,bounds.width);height=Math.max(1,bounds.height);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);scene=createMarketScene(width,height);paint()}
  function stop(){cancelAnimationFrame(frame);frame=0;last=0}
  function tick(now){frame=0;if(!visible||document.hidden||motion.matches)return;if(!last)last=now;const delta=now-last;if(delta>=32){elapsed+=Math.min(delta,100)/1000;last=now;paint()}frame=requestAnimationFrame(tick)}
  function sync(){stop();if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick);else if(motion.matches&&scene)paint()}
  resize();const ro=new ResizeObserver(resize);ro.observe(parent);const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});io.observe(parent);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);sync();return()=>{stop();ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync)};
 },[]);
 return <canvas ref={ref} className="marketart" aria-hidden="true"/>;
}
