async function readerAPI(ticket,op,payload={}){
 if(!self.HAIYI_PRESS)throw Error('login');const res=await fetch('/press-api',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,payload,pass:op==='login'?ticket:undefined}),cache:'no-store',signal:AbortSignal.timeout(16000)})
 const data=await res.json()
 if(!res.ok)throw Error(data.error||'login')
 return data
}
