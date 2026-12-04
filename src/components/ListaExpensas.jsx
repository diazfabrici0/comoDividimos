import  { Trash2, Receipt } from 'lucide-react';

export default function ListaExpensas ({ expensas, eliminarExpensa }) {
    if (expensas.length === 0) return null;

    return (
        <section className='bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-3'>
            <div className='flex items-center gap-2 text-slate-800 font-semibold'>
                <Receipt className="w-4 h-4 text-slate-500" />
                <h2>
                    Historial de gastos ({ expensas.length })
                </h2>
            </div>

            <ul className='divide-y divide-slate-100'>
                {expensas.map((item) => (
                    <li key={item.id} className='py-2.5 flex items-center justify-between gap-4'>
                        <div>
                            <p className='text-sm font-medium text-slate-800'>
                                {item.descripcion}
                            </p>
                            <p className='text-xs text-slate-500'>
                                Pagó {item.pagadoPor}
                            </p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='text-sm font-semibold text-slate-900 tabular-nums'>
                                ${item.monto.toLocaleString('es-AR')}
                            </span>
                            <button
                                onClick={() => eliminarExpensa(item.id)}
                                className='text-slate-400 hover:text-red-600 transition-colors cursor-pointer'
                                title='Eliminar gasto'
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}