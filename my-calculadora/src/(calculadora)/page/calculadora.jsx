import { useState } from 'react'
import { evaluate } from 'mathjs';

export default function Calculadora() {
    const [resultado, setResultado] = useState(' ')
    const [expressao, setExpressao] = useState('')

    function calcular() {
        try {
            const expressaoCorrigida = expressao
                .replace(/÷/g, '/')
                .replace(/×/g, '*')

            const result = evaluate(expressaoCorrigida)
            if(typeof result === 'number' || typeof result === 'string'){
                setResultado(result.toString());
            } else {
                setResultado('Entrada Inválida');
            }
        } catch (err) {
            console.error('Erro de cálculo:', err.message)
        }
    }
    function handleClick(valor) {
        setExpressao(expressao + valor)
    }
    function handleClear() {
        setExpressao('')
        setResultado(' ')
    }

    return (
        <div className="pt-15 pb-10 pl-6 pr-6 bg-gray-800 rounded-2xl shadow flex flex-col items-end justify-start">
            <div className="flex flex-col items-end justify-start">
                <div className="flex flex-col mx-6 my-7 items-end justify-start w-full">
                    {expressao === '' ? '' : <h2 className="text-3xl font-bold text-white text-right">{resultado}</h2>}
                    <h1 className="text-4xl font-bold text-gray-400 text-right">{expressao}</h1>
                </div>
            </div>
            <div className="w-full flex justify-end mt-auto pb-4">
                <div className="grid grid-cols-4 gap-3 w-72">
                    <button onClick={handleClear} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">C</button>
                    <button onClick={() => handleClick('(')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">(</button>
                    <button onClick={() => handleClick(')')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">)</button>
                    <button onClick={() => handleClick('÷')} className="py-3 bg-indigo-600 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">÷</button>

                    <button onClick={() => handleClick('7')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">7</button>
                    <button onClick={() => handleClick('8')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">8</button>
                    <button onClick={() => handleClick('9')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">9</button>
                    <button onClick={() => handleClick('×')} className="py-3 bg-indigo-600 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">×</button>

                    <button onClick={() => handleClick('4')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">4</button>
                    <button onClick={() => handleClick('5')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">5</button>
                    <button onClick={() => handleClick('6')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">6</button>
                    <button onClick={() => handleClick('-')} className="py-3 bg-indigo-600 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">-</button>

                    <button onClick={() => handleClick('1')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">1</button>
                    <button onClick={() => handleClick('2')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">2</button>
                    <button onClick={() => handleClick('3')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">3</button>
                    <button onClick={() => handleClick('+')} className="py-3 bg-indigo-600 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">+</button>

                    <button onClick={() => handleClick('0')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl col-span-2">0</button>
                    <button onClick={() => handleClick('.')} className="py-3 bg-gray-700 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">.</button>
                    <button onClick={calcular} className="py-3 bg-green-600 text-white hover:opacity-50 transition cursor-pointer font-bold rounded-xl">=</button>
                </div>
            </div>
        </div>
    )
}