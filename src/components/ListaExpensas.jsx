import  { Trash2, Receipt } from 'lucide-react';

export default function ListaExpensas ({ expensas, onRemove }) {
    if (expensas.length === 0) return null;

    return (
        <section className=''>
            <div className=''>
                <Receipt className />
                <h2 className=''>
                    Historial de gastos ({ expensas.length })
                </h2>
            </div>

            <ul className=''>
                {expensas.map((item) => (
                    <li key={item.id} className=''>
                        <div>
                            <p className=''>
                                {item.descripcion}
                            </p>
                            <p className=''>
                                Pagó {item.pagadoPor}
                            </p>
                        </div>
                        <div className=''>
                            <span className=''>
                                ${item.monto.toLocaleString('es-AR')}
                            </span>
                            <button
                                onClick={() => onRemove(item.id)}
                                className=''
                                title='Eliminar gasto'
                            >
                                <Trash2 className="" />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}