/*
  Personajes preset — arquetipos noir hardcodeados.

  Son plantillas, no filas de DB. Cuando el usuario elige uno,
  se crea una COPIA en su tabla `characters` con preset_id marcado.
  El usuario puede editar su copia libremente — el preset original
  nunca cambia.

  Todos los presets tienen nivel "full" (todos los campos cubiertos).
  El `archetype` es una etiqueta corta para mostrar en la tarjeta.
*/

export interface PresetCharacter {
  preset_id:   string
  archetype:   string   // etiqueta corta: "El Infiltrador"
  name:        string
  alias:       string
  style:       string
  motivation:  string
  appearance:  string
  strength:    string
  weakness:    string
  backstory:   string
}

export const PRESET_CHARACTERS: PresetCharacter[] = [
  {
    preset_id:  'la_sombra',
    archetype:  'El Infiltrador',
    name:       'Viktor Malen',
    alias:      'La Sombra',
    style:      'Silencioso. Calculado. Nunca donde se le espera.',
    motivation: 'Demostrar que ningún sistema es impenetrable.',
    appearance: 'Hombre de mediana edad, cabello gris, siempre de negro. No levanta la voz. No hace gestos innecesarios.',
    strength:   'Infiltración y evasión. Puede pasar por cualquier control sin dejar rastro.',
    weakness:   'Opera solo y rechaza el apoyo — la coordinación no es su fuerte.',
    backstory:  'Ex agente de inteligencia de Europa del Este. Desertó hace quince años. Desde entonces, trabaja para quien paga mejor y nunca para el mismo cliente dos veces.',
  },
  {
    preset_id:  'el_alquimista',
    archetype:  'El Tecnólogo',
    name:       'Dario Fermi',
    alias:      'El Alquimista',
    style:      'Metódico. Científico. Convierte el caos en fórmulas.',
    motivation: 'Cada sistema de seguridad es un problema sin resolver. Él no puede dejar problemas sin resolver.',
    appearance: 'Treinta y tantos, gafas gruesas, ropa que parece elegida por un algoritmo. Siempre con una tableta o un maletín lleno de hardware.',
    strength:   'Hacking, electrónica, desactivación de sistemas. Si tiene tiempo para prepararse, nada lo detiene.',
    weakness:   'Subestima el factor humano. Las personas son impredecibles de un modo que los sistemas no son.',
    backstory:  'Doctorado en criptografía que nunca terminó. Descubrió que hackear bancos era más lucrativo —y más interesante— que publicar papers.',
  },
  {
    preset_id:  'la_condesa',
    archetype:  'La Manipuladora',
    name:       'Isabelle Vrain',
    alias:      'La Condesa',
    style:      'Elegante. Imprevisible. Hace que los hombres abran puertas sin saber por qué.',
    motivation: 'El dinero es secundario. El poder sobre las situaciones es lo que la mueve.',
    appearance: 'Mujer de unos cuarenta, siempre impecable. Habla cinco idiomas sin acento. Puede parecer exactamente lo que necesites que sea.',
    strength:   'Ingeniería social e infiltración de alto nivel. Puede ganarse la confianza de cualquiera en menos de una hora.',
    weakness:   'La codicia a veces la hace tomar riesgos que no estaban en el plan.',
    backstory:  'Criada en familias de la aristocracia europea. Nunca tuvo que robar para sobrevivir — lo hace porque es la única situación en la que se siente viva.',
  },
  {
    preset_id:  'el_fantasma',
    archetype:  'El Soldado',
    name:       'Rémi Solano',
    alias:      'El Fantasma',
    style:      'Militar. Directo. Improvisa cuando el plan falla — y el plan siempre falla.',
    motivation: 'Una deuda impagable con personas que ya no existen.',
    appearance: 'Físico imponente, cicatriz en la mandíbula, mirada que no parpadea. Viste ropa táctica disimulada como ropa casual.',
    strength:   'Combate, planificación táctica y extracción bajo presión. Cuando hay problemas, es el primero en querer estar adentro.',
    weakness:   'El pasado lo sigue. Ciertas situaciones lo hacen actuar con el corazón en vez del cerebro.',
    backstory:  'Quince años en fuerzas especiales francesas. La última operación salió mal. Muy mal. Trabaja en el mundo criminal no por elección, sino porque ya no tiene otro mundo al que pertenecer.',
  },
  {
    preset_id:  'la_viuda',
    archetype:  'La Detonadora',
    name:       'Mara Osin',
    alias:      'La Viuda',
    style:      'Caótica. Efectiva. Resuelve los problemas haciéndolos más grandes.',
    motivation: 'La adrenalina es su droga. El plan es solo el punto de partida.',
    appearance: 'Treinta años, pelo rojo intenso, siempre masticando algo. Habla rápido y se mueve más rápido todavía.',
    strength:   'Explosivos y destrucción controlada. Cuando necesitas que algo desaparezca o que todo el mundo mire al lado equivocado, es la persona correcta.',
    weakness:   'Actúa antes de pensar. El caos que genera a veces afecta el plan tanto como lo facilita.',
    backstory:  'Nadie sabe exactamente de dónde viene. Apareció en el mundo del crimen organizado hace ocho años con un maletín de plástico y una reputación que llegó antes que ella.',
  },
  {
    preset_id:  'el_relojero',
    archetype:  'El Planificador',
    name:       'August Holt',
    alias:      'El Relojero',
    style:      'Obsesivo. Perfeccionista. El robo es una obra de arte o no es nada.',
    motivation: 'La ejecución perfecta. No el dinero — la perfección.',
    appearance: 'Cincuenta años, traje gris inmutable, reloj de bolsillo. Habla midiendo cada palabra. Nunca llega tarde. Nunca.',
    strength:   'Planificación y análisis de sistemas. Cuando tiene tiempo suficiente, puede anticipar cada variable.',
    weakness:   'La improvisación lo paraliza. Si el plan se rompe, tarda en recomponerse.',
    backstory:  'Fue director de operaciones en una empresa de seguridad privada. Diseñó los sistemas que ahora vulnera. Nadie conoce los puntos débiles mejor que quien los construyó.',
  },
]
