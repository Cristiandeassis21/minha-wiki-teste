import React, { useState } from 'react';

export default function CalculadoraProporcional() {
  const [valorMensal, setValorMensal] = useState(0);
  const [diasUsados, setDiasUsados] = useState(0);
  const [diasMes, setDiasMes] = useState(30);

  // A lógica do cálculo: (Valor / Dias do Mês) * Dias de Uso
  const resultado = (valorMensal / diasMes) * diasUsados;

  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #308cf0', 
      borderRadius: '10px', 
      backgroundColor: '#f9f9f9',
      color: '#333',
      margin: '20px 0' 
    }}>
      <h3 style={{ marginTop: 0 }}>🧮 Calculadora de Proporcional</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Valor do Plano (R$):</label>
        <input 
          type="number" 
          value={valorMensal} 
          onChange={(e) => setValorMensal(e.target.value)} 
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Dias de uso do cliente:</label>
        <input 
          type="number" 
          value={diasUsados} 
          onChange={(e) => setDiasUsados(e.target.value)} 
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Total de dias no mês (28, 30 ou 31):</label>
        <input 
          type="number" 
          value={diasMes} 
          onChange={(e) => setDiasMes(e.target.value)} 
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ 
        marginTop: '15px', 
        padding: '10px', 
        backgroundColor: '#e6f3ff', 
        borderRadius: '5px',
        textAlign: 'center' 
      }}>
        <span style={{ fontSize: '1.2em' }}>Valor a cobrar: <strong>R$ {resultado.toFixed(2)}</strong></span>
      </div>
    </div>
  );
}