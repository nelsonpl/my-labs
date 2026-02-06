export interface Viewpoint {
  id: string;
  label: string;
  position: [number, number, number];
  lookAt: [number, number, number];
}

export const VIEWPOINTS: Viewpoint[] = [
  {
    id: "entrance",
    label: "Entrada da loja",
    position: [0, 1.7, 4],
    lookAt: [0, 2, -5],
  },
  {
    id: "queue",
    label: "Cliente na fila",
    position: [1.5, 1.6, 1],
    lookAt: [0, 2.2, -5],
  },
  {
    id: "counter",
    label: "Cliente no balcao",
    position: [0.3, 1.6, -2.5],
    lookAt: [0, 2.4, -5],
  },
];
