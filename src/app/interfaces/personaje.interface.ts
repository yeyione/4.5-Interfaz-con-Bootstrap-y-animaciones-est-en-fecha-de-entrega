export interface Lugar {
  name: string;
  url: string;
}

export interface Personaje {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  // Campos extra que se usan en la página de detalle
  type: string;
  gender: string;
  origin: Lugar;
  location: Lugar;
  episode: string[];
}

export interface InfoPaginacion {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface RespuestaApi {
  info: InfoPaginacion;
  results: Personaje[];
}

// Extra: formulario POST a JSONPlaceholder
export interface Post {
  id?: number;
  title: string;
  body: string;
  userId: number;
}
