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
        <section className=''>
            <h2 className=''>
                2. Cargar un gasto
            </h2>

            {disabled ? (
                <p className=''>
                    Agregá al menos dos personas para cargar gastos.
                </p>
            ) : ( 
                <form onSubmit={handleSubmit} className=''>
                    <input
                        type='text'
                        placeholder='ej. (Carne, bebidas)'
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        className=''
                    />
                    <input 
                        type="text"
                        min="1"
                        step="any"
                        placeholder='Monto ($)'
                        value={monto}
                        onChange={(e) => setMonto(e.target.value)}
                        className=''
                    />
                    <select
                        value={pagadoPor}
                        onChange={(e) => setPagadoPor(e.target.value)}
                        className=''
                    >
                        {participantes.map((p) => (
                            <option key={p} value={p}>
                                Pagó {p}
                            </option>
                        ))}
                    </select>

                    <button
                        type='submit'
                        className=''
                    >
                        <PlusCircle className="" />
                        Sumar gasto
                    </button>
                </form>
            )}
        </section>
    )
}