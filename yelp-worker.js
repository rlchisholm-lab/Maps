export default {
 async fetch(request, env) {
  const origin = request.headers.get("Origin") || "*";
  const cors = {
   "Access-Control-Allow-Origin": origin,
   "Access-Control-Allow-Methods": "GET, OPTIONS",
   "Access-Control-Allow-Headers": "Content-Type",
   "Vary": "Origin"
  };
  if (request.method === "OPTIONS") return new Response(null,{headers:cors});
  const url = new URL(request.url);
  if (!env.YELP_API_KEY) return Response.json({error:"Set YELP_API_KEY as a Worker secret."},{status:500,headers:cors});
  let endpoint, params = new URLSearchParams();
  if (url.pathname.endsWith("/search")) {
   endpoint = "https://api.yelp.com/v3/businesses/search";
   for (const key of ["term","latitude","longitude","location","radius","categories","price","sort_by","limit"]) {
    const value=url.searchParams.get(key); if(value) params.set(key,value);
   }
   if (!params.has("latitude") && !params.has("location")) return Response.json({error:"Provide latitude/longitude or location."},{status:400,headers:cors});
  } else if (url.pathname.endsWith("/business")) {
   const id=url.searchParams.get("id");
   if(!id) return Response.json({error:"Missing Yelp business id."},{status:400,headers:cors});
   endpoint="https://api.yelp.com/v3/businesses/"+encodeURIComponent(id);
  } else {
   return Response.json({error:"Use /search or /business."},{status:404,headers:cors});
  }
  const response=await fetch(endpoint+(params.size?"?"+params.toString():""),{
   headers:{Authorization:"Bearer "+env.YELP_API_KEY,Accept:"application/json"}
  });
  const body=await response.text();
  return new Response(body,{status:response.status,headers:{...cors,"Content-Type":"application/json","Cache-Control":"public, max-age=120"}});
 }
};
