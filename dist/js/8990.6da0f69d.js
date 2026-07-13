"use strict";(self["webpackChunkwiicabs_driver"]=self["webpackChunkwiicabs_driver"]||[]).push([[8990],{8990:function(e,t,n){n.r(t),n.d(t,{createSwipeBackGesture:function(){return s}});var r=n(6587),i=n(545),c=n(6515);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const s=(e,t,n,s,a)=>{const o=e.ownerDocument.defaultView;let u=(0,i.i)(e);const d=e=>{const t=50,{startX:n}=e;return u?n>=o.innerWidth-t:n<=t},h=e=>u?-e.deltaX:e.deltaX,l=e=>u?-e.velocityX:e.velocityX,w=n=>(u=(0,i.i)(e),d(n)&&t()),b=e=>{const t=h(e),n=t/o.innerWidth;s(n)},f=e=>{const t=h(e),n=o.innerWidth,i=t/n,c=l(e),s=n/2,u=c>=0&&(c>.2||t>s),d=u?1-i:i,w=d*n;let b=0;if(w>5){const e=w/Math.abs(c);b=Math.min(e,540)}a(u,i<=0?.01:(0,r.h)(0,i,.9999),b)};return(0,c.createGesture)({el:e,gestureName:"goback-swipe",gesturePriority:40,threshold:10,canStart:w,onStart:n,onMove:b,onEnd:f})}}}]);
//# sourceMappingURL=8990.6da0f69d.js.map