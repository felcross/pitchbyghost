export interface Slide {
  id: string;
  imagem: string;
  /** duração em segundos que o slide fica em tela */
  duracao: number;
}

export interface Deck {
  slug: string;
  titulo: string;
  subtitulo?: string;
  /** música ambiente, toca em loop durante toda a apresentação */
  musica: string;
  slides: Slide[];
}
