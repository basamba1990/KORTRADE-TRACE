'use client';
import { FormEvent, useEffect, useState } from 'react';
type Organization = { id: string; name: string; countryCode: string; createdAt: string };
export default function Home() {
  const [items, setItems] = useState<Organization[]>([]); const [name, setName] = useState(''); const [countryCode, setCountryCode] = useState('SN'); const [error, setError] = useState(''); const [loading, setLoading] = useState(true);
  async function load() { setLoading(true); const r = await fetch('/api/organizations'); const body = await r.json(); if (!r.ok) setError(body.error); else setItems(body.data); setLoading(false); }
  useEffect(() => {
    let active = true;
    void fetch('/api/organizations').then(async (r) => {
      const body = await r.json();
      if (!active) return;
      if (!r.ok) setError(body.error); else setItems(body.data);
      setLoading(false);
    }).catch(() => { if (active) { setError('Service indisponible'); setLoading(false); } });
    return () => { active = false; };
  }, []);
  async function submit(e: FormEvent) { e.preventDefault(); setError(''); const r = await fetch('/api/organizations', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({name, countryCode}) }); const body = await r.json(); if (!r.ok) { setError(body.error ?? 'Erreur'); return; } setName(''); await load(); }
  return <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100"><div className="mx-auto max-w-5xl"><p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">KORTRADE-TRACE</p><h1 className="mt-4 text-4xl font-bold tracking-tight">Registre des organisations</h1><p className="mt-3 max-w-2xl text-slate-400">Premier socle connecté à PostgreSQL pour établir des dossiers commerciaux vérifiables.</p><section className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr]"><form onSubmit={submit} className="rounded-2xl border border-slate-800 bg-slate-900 p-6"><h2 className="text-xl font-semibold">Ajouter une organisation</h2><label className="mt-6 block text-sm text-slate-300">Nom<input required minLength={2} maxLength={200} value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" /></label><label className="mt-4 block text-sm text-slate-300">Pays (ISO 3166-1)<input required maxLength={2} value={countryCode} onChange={e=>setCountryCode(e.target.value.toUpperCase())} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 uppercase" /></label><button className="mt-6 w-full rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950">Enregistrer</button>{error&&<p className="mt-4 text-sm text-rose-300">{error}</p>}</form><div className="rounded-2xl border border-slate-800 bg-slate-900 p-6"><div className="flex items-center justify-between"><h2 className="text-xl font-semibold">Organisations enregistrées</h2><button onClick={()=>void load()} className="text-sm text-cyan-300">Actualiser</button></div>{loading?<p className="mt-8 text-slate-400">Chargement…</p>:items.length===0?<p className="mt-8 text-slate-400">Aucune organisation enregistrée.</p>:<ul className="mt-6 divide-y divide-slate-800">{items.map(i=><li key={i.id} className="flex items-center justify-between py-4"><div><p className="font-medium">{i.name}</p><p className="text-sm text-slate-400">{i.countryCode}</p></div><span className="text-xs text-slate-500">{new Date(i.createdAt).toLocaleDateString('fr-FR')}</span></li>)}</ul>}</div></section></div></main>;
}
