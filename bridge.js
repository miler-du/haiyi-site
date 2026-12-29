// Only product modules hosted on this server participate in the main navigation.
const localScreens={'/tour/index.html':'tour','/tour/en.html':'english','/learn/learn.html':'learn','/learn/index.html':'starter','/members/app.html':'invite'}
function openLocalModule(href){
 const url=new URL(href,location.href)
 if(url.origin!==location.origin||!Object.hasOwn(localScreens,url.pathname))return
 const name=localScreens[url.pathname]
 let route='showcase/'+name
 if(name==='starter'||name==='learn'){
  const suffix=url.search+url.hash
  if(suffix)route+='/'+encodeURIComponent(suffix)
 }
 if(parent===window)location.replace('/#'+route)
 else parent.postMessage({moduleRoute:route},location.origin)
}
if(window===parent)openLocalModule(location.href)
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]')
 if(!a||e.defaultPrevented)return
 if(a.dataset.site&&window!==parent){e.preventDefault();parent.postMessage({moduleRoute:a.dataset.site},location.origin);return}
 const u=new URL(a.href,location.href)
 if(u.origin===location.origin&&Object.hasOwn(localScreens,u.pathname)&&u.pathname!==location.pathname){
  e.preventDefault();openLocalModule(u)
 }
},true)

