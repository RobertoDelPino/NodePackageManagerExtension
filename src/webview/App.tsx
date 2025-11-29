import React, { useState } from 'react';

type PackageInfo = {
  name: string;
  projectsInstalled: { project: string; version: string }[];
  projectsNotInstalled: string[];
};

interface AppProps {
  packages: PackageInfo[];
}

export const App: React.FC<AppProps> = ({ packages }) => {
  const [selected, setSelected] = useState<PackageInfo | null>(null);

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <ul style={{ width: '200px', borderRight: '1px solid #ccc' }}>
        {packages.map(pkg => (
          <li key={pkg.name} onClick={() => setSelected(pkg)} style={{ cursor: 'pointer', padding: '4px' }}>
            {pkg.name}
          </li>
        ))}
      </ul>
      <div style={{ padding: '10px', flex: 1 }}>
        {selected ? (
          <>
            <h2>{selected.name}</h2>
            <h4>Instalado en:</h4>
            <ul>
              {selected.projectsInstalled.map(p => (
                <li key={p.project}>{p.project} (v{p.version})</li>
              ))}
            </ul>
            <h4>No instalado en:</h4>
            <ul>
              {selected.projectsNotInstalled.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>Selecciona un paquete para ver detalles</p>
        )}
      </div>
    </div>
  );
};
