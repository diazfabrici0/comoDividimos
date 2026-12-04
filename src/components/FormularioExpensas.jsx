import { useState, useEffect } from 'react';
import { PlusCircle } from 'lucide-react';

export default function FormularioExpensas ({ participantes, agregarExpensa }) {
    const [descripcion, setDescripcion] = useState('');
    const [monto, setMonto] = useState('');
    const [pagadoPor, setPagadoPor] = useState('');

    useEffect (() => {
        if (participantes.length > 0 && !participantes.includes(pagadoPor)) {
            setPagadoPor(participantes[0]);
        }
    }, [participantes, pagadoPor]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const montoNumerico = parseFloat(monto);
        if (!descripcion.trim() || isNaN(montoNumerico) || montoNumerico <= 0 || !pagadoPor) return;
        
        agregarExpensa({
            descripcion: descripcion.trim(),
            monto: montoNumerico,
            pagadoPor,
        });

        setDescripcion('');
        setMonto('');
    };

    const disabled = participantes.length < 2;

    return (
        <section className='bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4'>
            <h2 className='font-semibold text-slate-800'>
                2. Cargar un gasto
            </h2>

            {disabled ? (
                <p className='text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3'>
                    Agregá al menos dos personas para cargar gastos.
                </p>
            ) : ( 
                <form onSubmit={handleSubmit} className='grid grid-cols-1 sm:grid-cols-12 gap-3'>
                    <input
                        type='text'
                        placeholder='ej. (Carne, bebidas)'
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        className='sm:col-span-5 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    />
                    <input 
                        type="text"
                        min="1"
                        step="any"
                        placeholder='Monto ($)'
                        value={monto}
                        onChange={(e) => setMonto(e.target.value)}
                        className='sm:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    />
                    <select
                        value={pagadoPor}
                        onChange={(e) => setPagadoPor(e.target.value)}
                        className='sm:col-span-4 rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    >
                        {participantes.map((p) => (
                            <option key={p} value={p}>
                                Pagó {p}
                            </option>
                        ))}
                    </select>

                    <button
                        type='submit'
                        className='sm:col-span-12 inline-flex justify-center items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2.5 rounded-lg transition-colors cursor-pointer'
                    >
                        <PlusCircle className="w-4 h-4" />
                        Sumar gasto
                    </button>
                </form>
            )}
        </section>
    )
}