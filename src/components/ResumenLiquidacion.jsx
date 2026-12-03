import { useState } from "react";
import { ArrowRight, Copy, Check } from 'lucide-react';

export default function ResumenLiquidacion({ total, porPersona, resumenes }) {
    const [copiado, setCopiado] = useState(false);

    const handleCopy = () => {
        const lines = [
            `Resumen de gastos`,
            `Total: $${total.toLocaleString('es-AR')} ($${Math.round(porPersona).toLocaleString('es-AR')} c/u)`,
            ``,
            ...resumenes.map((s) => `* ${s.from} -> ${s.to}: $${s.monto.toLocaleString('es-AR')}`),

        ];

        navigator.clipboard.writeText(lines.join('\n'));
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    };

    return (
        <aside className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-5 md:sticky md:top-6">
            <h2 className="font-semibold text-slate-800">3. Liquidación final</h2>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500">Total gastado</p>
                    <p className="text-lg font-bold text-slate-900 tabular-nums">
                        ${total.toLocaleString('es-AR')}
                    </p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500">Por cabeza</p>
                    <p className="text-lg font-bold text-indigo-600 tabular-nums">
                        ${Math.round(porPersona).toLocaleString('es-AR')}
                    </p>
                </div>
            </div>

            {resumenes.length > 0 ? (
                <div className="space-y-3">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Transferencias sugeridas
                    </p>
                    <ul className="space-y-2">
                        {resumenes.map((s, idx) => (
                            <li
                                key={idx}
                                className="flex items-center justify-between bg-emerald-50/70 border border-emerald-200/80 rounded-lg px-3 py-2.5 text-sm"
                            >
                                <div className="flex items-center gap-1.5 font-medium text-slate-800">
                                    <span>{s.from}</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>{s.to}</span>
                                </div>
                                <span className="font-bold text-emerald-700 tabular-nums">
                                    ${s.monto.toLocaleString('es-AR')}
                                </span>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={handleCopy}
                        className="w-full inline-flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                        {copiado ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copiado ? '¡Resumen copiado!' : 'Copiar para WhatsApp'}
                    </button>
                </div>
            ) : (
                <p className="text-sm text-slate-400 text-center py-6">
                    Cargá personas y gastos para ver quién le transfiere a quién.
                </p>
            )}
        </aside>
    );
}