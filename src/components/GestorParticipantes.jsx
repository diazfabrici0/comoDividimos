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
        <section className="">
            <h2 className="">
                1. Quiénes participan?
            </h2>
            <form onSubmit={handleSubmit} className=""> 
                <input 
                    type="text"
                    placeholder="Nombre (ej. Juan)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className=""
                />
                <button
                    type="submit"
                    className=""
                >
                    <UserPlus className="" />
                    Agregar
                </button>
            </form>

            {participantes.length > 0 ? (
                <div className="">
                    {participantes.map((persona) => (
                        <span 
                            key={persona}
                            className=""
                        >
                            {persona}
                            <button 
                                onClick={() => eliminarParticipante=(persona)}
                                className=""
                                title={`Quitar a ${persona}`}
                            >
                                <X className="" />
                            </button>
                        </span>
                    ))}
                </div>
            ) : (
                <p className="">
                    Todavia no agregaste a nadie.
                </p>
            )}
        </section>
    );
}