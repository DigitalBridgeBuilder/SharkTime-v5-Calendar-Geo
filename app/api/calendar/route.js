import { NextResponse } from 'next/server';

const DEFAULT_LAT = parseFloat(process.env.DEFAULT_LAT || '29.285');
const DEFAULT_LON = parseFloat(process.env.DEFAULT_LON || '-81.055');

function fmt(n){ return Number(n).toFixed(3); }

export async function GET(req){
  const { searchParams } = new URL(req.url);
  const lat = parseFloat(searchParams.get('lat') || '') || DEFAULT_LAT;
  const lon = parseFloat(searchParams.get('lon') || '') || DEFAULT_LON;

  // Replace this with your real calendar logic that uses lat/lon.
  // For now, we return simple sample windows that include the coords for verification.
  const now = new Date();
  const in2h = new Date(now.getTime() + 2*60*60*1000);
  const in6h = new Date(now.getTime() + 6*60*60*1000);
  const f = (d)=> d.toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});

  const data = [
    { id: 'win-1', title: `Best window • ${f(now)} to ${f(in2h)}`, subtitle: `Location ${fmt(lat)}, ${fmt(lon)}` },
    { id: 'win-2', title: `Next window • ${f(in6h)} to ${f(new Date(in6h.getTime()+2*60*60*1000))}`, subtitle: `Location ${fmt(lat)}, ${fmt(lon)}` }
  ];

  return NextResponse.json(data);
}
