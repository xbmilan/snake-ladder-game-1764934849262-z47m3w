export interface Player {
  id: number;
  name: string;
  position: number;
  color: string;
}

export interface Snake {
  start: number;
  end: number;
}

export interface Ladder {
  start: number;
  end: number;
}