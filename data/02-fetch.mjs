export async function fetchJson(url){const response=await fetch(url);if(!response.ok)throw new Error('HTTP '+response.status);return response.json();}
// Data URL keeps the demonstration independent of third-party services.
console.log(await fetchJson('data:application/json,%7B%22topic%22%3A%22Fetch%22%7D'));
