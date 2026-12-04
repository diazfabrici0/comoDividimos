import { useState } from "react";
import { UserPlus, X } from 'lucide-react';

export default function GestorParticipantes({ participantes, agregarParticipante, eliminarParticipante }) {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = name.trim();
        if(!trimmed) return;
        agregarParticipante(trimmed);
        setName('');
    };

    return (
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
            <h2 className="font-semibold text-slate-800">
                1. Quiénes participan?
            </h2>
            <form onSubmit={handleSubmit} className="flex gap-2"> 
                <input 
                    type="text"
                    placeholder="Nombre (ej. Juan)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                    <UserPlus className="w-4 h-4" />
                    Agregar
                </button>
            </form>

            {participantes.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {participantes.map((persona) => (
                        <span 
                            key={persona}
                            className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1 rounded-full text-sm font-medium"
                        >
                            {persona}
                            <button 
                                onClick={() => eliminarParticipante=(persona)}
                                className="text-indigo-400 hover:text-indigo-800 cursor-pointer"
                                title={`Quitar a ${persona}`}
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </span>
                    ))}
                </div>
            ) : (
                <p className="text-xs text-slate-400">
                    Todavia no agregaste a nadie.
                </p>
            )}
        </section>
    );
}