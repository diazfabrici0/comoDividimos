import { useState, useEffect, useMemo } from 'react';
import GestorParticipantes from './components/GestorParticipantes';
import FormularioExpensas from './components/FormularioExpensas';
import ListaExpensas from './components/ListaExpensas';
import ResumenLiquidacion from './components/ResumenLiquidacion';
import { calcularDeuda } from './utils/calcularDeuda';
import logo from './assets/logo.png';

export default function App() {
  // 1. Estado de participantes: array de strings ["Juan", "Sofi"]
  const [participantes, setParticipantes] = useState(() => {
    const saved = localStorage.getItem('split_participants');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Estado de gastos: array de objetos { id, description, amount, paidBy }
  const [expensas, setExpensas] = useState(() => {
    const saved = localStorage.getItem('dividir_expensas');
    return saved ? JSON.parse(saved) : [];
  });

  // Persistencia automática
  useEffect(() => {
    localStorage.setItem('dividir_participantes', JSON.stringify(participantes));
    localStorage.setItem('dividir_expensas', JSON.stringify(expensas));
  }, [participantes, expensas]);

  // 3. Estado derivado: se recalcula solo cuando cambian gastos o personas
  const { total, porPersona, resumenes } = useMemo(
    () => calcularDeuda(participantes, expensas),
    [participantes, expensas]
  );

  // Handlers
  const agregarParticipante = (name) => {
    if (name && !participantes.includes(name)) {
      setParticipantes([...participantes, name]);
    }
  };

  const eliminarParticipante = (name) => {
    setParticipantes(participantes.filter((p) => p !== name));
    // Opcional: limpiar también los gastos asociados a esa persona
    setExpensas(expensas.filter((e) => e.pagadoPor !== name));
  };

  const agregarExpensa = (newExpense) => {
    setExpensas([{ ...newExpense, id: crypto.randomUUID() }, ...expensas]);
  };

  const eliminarExpensa = (id) => {
    setExpensas(expensas.filter((e) => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex justify-between items-center border-b border-slate-200 pb-4">
          <img src={logo} alt="Logo Cuentas Claras" className="w-10 h-10 object-contain" />
          <h1 className="text-2xl font-bold text-slate-900">Dividamos</h1>
          <button
            onClick={() => { setParticipantes([]); setExpensas([]); }}
            className="text-sm text-red-600 hover:underline"
          >
            Reiniciar todo
          </button>
        </header>

        {/* Layout de 2 columnas en escritorio, 1 en móvil */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Columna izquierda: Carga de datos (7 columnas) */}
          <div className="md:col-span-7 space-y-6">
            <GestorParticipantes
              participantes={participantes}
              agregarParticipante={agregarParticipante}
              eliminarParticipante={eliminarParticipante}
            />
            <FormularioExpensas
              participantes={participantes}
              agregarExpensa={agregarExpensa}
            />
            <ListaExpensas
              expensas={expensas}
              eliminarExpensa={eliminarExpensa}
            />
          </div>

          {/* Columna derecha: Resultados en tiempo real (5 columnas) */}
          <div className="md:col-span-5">
            <ResumenLiquidacion
              total={total}
              porPersona={porPersona}
              resumenes={resumenes}
            />
          </div>
        </div>
      </div>
    </div>
  );
}