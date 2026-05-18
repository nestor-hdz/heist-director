-- ═══════════════════════════════════════════════════════════
-- SEED — Pool inicial de misiones
-- Ejecutar después de las migraciones 001, 002 y 003.
-- Las pistas están ordenadas de más útil (índice 0) a menos útil.
-- El filtrado por dificultad toma las primeras N:
--   Fácil=5 | Medio=3 | Difícil=1 | Legendario=0
-- ═══════════════════════════════════════════════════════════

INSERT INTO missions (type, title, location, objective, clues, difficulty_modifiers) VALUES

-- ──────────────────────────────────────────────────────────
-- 01 — EL BANCO CANTORAL
-- ──────────────────────────────────────────────────────────
(
  'bank',
  'El Banco Cantoral',
  'Distrito financiero histórico, planta baja y sótano B2',
  'La caja de seguridad número 412 contiene documentos que comprometen a tres ministros. El cliente quiere los documentos, no las copias.',
  '[
    {"id":"bc_c1","category":"security","text":"El sistema de alarma principal se reinicia cada noche a las 2:47 AM. Durante 90 segundos, los sensores de movimiento del sótano quedan ciegos."},
    {"id":"bc_c2","category":"layout","text":"La caja fuerte 412 está en el archivo de seguridad del sótano B2. Acceso desde el corredor este, tercera puerta a la izquierda."},
    {"id":"bc_c3","category":"personnel","text":"El guardia nocturno de turno, Héctor, hace una pausa de 12 minutos en el baño entre las 3:15 y las 3:30 AM. Es puntual como un reloj."},
    {"id":"bc_c4","category":"timing","text":"Los viernes, la camioneta blindada recoge excedentes a las 4 AM. El personal llega tarde ese día — la zona de entrada permanece sin supervisión hasta las 9."},
    {"id":"bc_c5","category":"escape","text":"El callejón lateral del edificio conecta con el aparcamiento subterráneo del edificio adyacente. Sin cámaras, salida a calle secundaria."},
    {"id":"bc_c6","category":"security","text":"El sistema de cámaras en B2 tiene un punto ciego de 1,2 metros en el ángulo noreste. La caja 412 queda justo en ese ángulo."},
    {"id":"bc_c7","category":"personnel","text":"La directora de seguridad, Marcela Voss, trabaja hasta las 11 PM los miércoles. Ese día el personal de apoyo es mínimo."},
    {"id":"bc_c8","category":"layout","text":"El conducto de ventilación del ala sur tiene 60 cm de diámetro y conecta directamente con el cuarto de archivos del sótano B2."}
  ]',
  '{
    "easy":      {"guards":"2 guardias, rotación de 45 minutos. Patrullaje predecible.","cameras":"Sistema analógico básico. Ángulos muertos documentados en planos de 1987.","time_window":"60 minutos durante el cambio de turno nocturno (2:30–3:30 AM).","security_level":"Seguridad bancaria de barrio. Estándar mínimo."},
    "medium":    {"guards":"4 guardias con radio. Rondas cada 20 minutos, rutas variables.","cameras":"Sistema digital con grabación en nube. Sin ángulos muertos conocidos.","time_window":"30 minutos. El sistema de alarma se reinicia solo una vez por noche.","security_level":"Seguridad reforzada tras el robo frustrado del año pasado."},
    "hard":      {"guards":"6 guardias armados. Patrullaje aleatorio, comunicación encriptada. Uno permanece fijo en B2.","cameras":"Cámaras de última generación con detección de movimiento por IA. Cobertura total.","time_window":"12 minutos. Ventana de prueba del sistema a las 3:10 AM, no confirmada.","security_level":"Alto valor. El banco sabe que los documentos son un objetivo."},
    "legendary": {"guards":"8 guardias de élite con equipamiento táctico. Dos fijos en B2, seis en rotación. Respuesta en 90 segundos.","cameras":"Sistema biométrico facial integrado con IA. Respaldo satelital. Sin interrupciones documentadas.","time_window":"6 minutos. Única ventana es el cambio de turno del guardia de B2, horario desconocido.","security_level":"Protocolo de máxima seguridad. Los documentos valen más que el contenido de las cajas."}
  }'
),

-- ──────────────────────────────────────────────────────────
-- 02 — EL MUSEO NARVÁEZ
-- ──────────────────────────────────────────────────────────
(
  'museum',
  'El Museo Narváez',
  'Barrio antiguo de galerías, edificio histórico de cinco plantas',
  'El cuadro "Mujer con Máscara" (1891, Escuela Flamenca) fue robado en 1943. Ahora cuelga como "donación anónima" en la sala 7. El verdadero dueño quiere recuperarlo en silencio.',
  '[
    {"id":"mn_c1","category":"security","text":"El sensor de vibración que protege el cuadro lleva seis meses inactivo por falta de presupuesto. Nadie lo ha reparado ni lo sabe oficialmente."},
    {"id":"mn_c2","category":"timing","text":"Los miércoles de 18h a 20h el museo cierra al público para eventos privados. El personal de seguridad se reduce a dos personas durante ese intervalo."},
    {"id":"mn_c3","category":"layout","text":"La puerta de servicio del ala este no está conectada al sistema de alarma principal. Se abre con una llave maestra de tipo antiguo."},
    {"id":"mn_c4","category":"personnel","text":"Augusto, el guardia de la sala 7, padece hipoacusia severa en el oído derecho. Suele poner música en el auricular izquierdo durante las rondas nocturnas."},
    {"id":"mn_c5","category":"security","text":"Las cámaras del perímetro norte no han grabado nada funcional en seis meses. El informe técnico lleva sin procesarse desde marzo."},
    {"id":"mn_c6","category":"escape","text":"El callejón de carga detrás del ala trasera tiene acceso directo a una calle secundaria sin cámaras municipales."},
    {"id":"mn_c7","category":"personnel","text":"La restauradora jefe, Dña. Irene Mas, trabaja sola en su taller adyacente a la sala 7 hasta las 23h algunos martes. Tiene llave de emergencia."},
    {"id":"mn_c8","category":"layout","text":"El panel secundario de electricidad en el sótano permite cortar el suministro del ala este de forma independiente sin afectar el sistema central."}
  ]',
  '{
    "easy":      {"guards":"2 guardias para todo el edificio. Rondas cada hora, ruta fija conocida.","cameras":"Cámaras internas funcionales solo en 3 de las 5 plantas. Plano disponible.","time_window":"2 horas durante el evento privado del miércoles (18h–20h).","security_level":"Museo con presupuesto recortado. Seguridad simbólica."},
    "medium":    {"guards":"4 guardias. Dos fijos en plantas principales, dos en ronda. Radio operativo.","cameras":"Sistema renovado parcialmente. Planta baja y sala 7 con cobertura completa.","time_window":"45 minutos. Ventana entre evento y ronda nocturna.","security_level":"Revisión de seguridad en curso tras auditoría externa."},
    "hard":      {"guards":"6 guardias. Rondas irregulares, comunicación constante. Uno fijo frente a sala 7.","cameras":"Sistema integrado con alarma silenciosa directa a comisaría. Respuesta en 4 minutos.","time_window":"20 minutos durante el cambio de turno de las 22h.","security_level":"El museo recibió una amenaza anónima el mes pasado. Protocolo reforzado."},
    "legendary": {"guards":"8 guardias con perros. Rondas cada 10 minutos en patrones aleatorios. Guardia armado en sala 7.","cameras":"IA de reconocimiento facial activa. Perimetral + interior sin puntos ciegos.","time_window":"8 minutos. Única ventana identificada, no confirmada.","security_level":"El cuadro fue asegurado por 12 millones. La compañía de seguros financia la seguridad."}
  }'
),

-- ──────────────────────────────────────────────────────────
-- 03 — CASINO SOLEIL
-- ──────────────────────────────────────────────────────────
(
  'casino',
  'Casino Soleil',
  'Hotel de lujo frente al mar, plantas 11 a 14, suite presidencial',
  'La caja fuerte de la suite presidencial contiene un contrato firmado y el 30% de comisión en efectivo de una privatización que nunca debería haber ocurrido.',
  '[
    {"id":"cs_c1","category":"security","text":"La suite presidencial se accede solo por el ascensor privado de la planta 11, que requiere tarjeta magnética de nivel 4. Hay dos en circulación."},
    {"id":"cs_c2","category":"timing","text":"Durante el torneo de póker del sábado noche, el personal de seguridad se redistribuye al casino principal. La suite queda con un solo guardia."},
    {"id":"cs_c3","category":"personnel","text":"Andrei, el jefe de seguridad, tiene mesa reservada en el restaurante del hotel los viernes a las 21h. Sale del puesto durante 90 minutos exactos."},
    {"id":"cs_c4","category":"layout","text":"La terraza de la suite presidencial comparte estructura con la terraza técnica del piso 11. Hay una pasarela de mantenimiento entre ambas, sin cerradura."},
    {"id":"cs_c5","category":"security","text":"Las tarjetas de nivel 4 usan tecnología RFID de baja frecuencia. El lector de la impresora del servicio de habitaciones puede duplicarlas con el hardware adecuado."},
    {"id":"cs_c6","category":"escape","text":"La lancha de servicio del hotel sale del muelle privado sin registro entre las 5 y las 6 AM. El marinero de guardia, Tomás, no hace preguntas."},
    {"id":"cs_c7","category":"personnel","text":"Elena, la camarera asignada a la suite, usa el ascensor de servicio con acceso independiente. Tiene un hermano con deudas considerables."},
    {"id":"cs_c8","category":"layout","text":"El generador eléctrico del hotel está en el nivel -1, accesible desde el aparcamiento con una tarjeta magnética genérica de mantenimiento."}
  ]',
  '{
    "easy":      {"guards":"1 guardia en la suite. Personal de casino redistribuido los sábados.","cameras":"Cobertura parcial en pasillos. Suite sin cámara interior por política de privacidad.","time_window":"90 minutos durante el torneo de póker del sábado noche.","security_level":"Hotel de lujo. Seguridad orientada a imagen, no a intrusión."},
    "medium":    {"guards":"2 guardias en rotación. Comunicación por radio con central del casino.","cameras":"Sistema completo en pasillos y accesos. Suite sin cámara interior.","time_window":"45 minutos. Ventana reducida por refuerzo de plantilla.","security_level":"Revisión de protocolos tras incidente en hotel hermano de Montecarlo."},
    "hard":      {"guards":"4 guardias. Dos en el piso 11, dos móviles. Comunicación constante con central.","cameras":"IA de movimiento en pasillos. Detección de acceso no autorizado en tiempo real.","time_window":"20 minutos. El huésped de la suite sale a cenar entre 21h y 21:20h.","security_level":"El huésped trae seguridad privada propia además del personal del hotel."},
    "legendary": {"guards":"6 guardias del hotel + 3 escoltas privados del huésped. Presencia permanente en planta 11.","cameras":"Biometría facial en todos los accesos. Monitoreo en tiempo real desde sala de control remota.","time_window":"7 minutos durante el traslado del huésped a la cena privada. Ruta y timing no confirmados.","security_level":"El huésped sabe que el contrato es un objetivo. Contrató seguridad adicional esta semana."}
  }'
),

-- ──────────────────────────────────────────────────────────
-- 04 — LA MANSIÓN KORVEL
-- ──────────────────────────────────────────────────────────
(
  'penthouse',
  'La Mansión Korvel',
  'Torre residencial privada de 33 plantas, pisos 30 a 33',
  'Un servidor físico desconectado de internet en la planta 32 contiene los registros financieros de una red de empresas fantasma que operan en cuatro continentes.',
  '[
    {"id":"mk_c1","category":"security","text":"El servidor objetivo está en la sala técnica de planta 32, aislado de cualquier red. El acceso requiere presencia física y autenticación biométrica local."},
    {"id":"mk_c2","category":"timing","text":"La familia Korvel pasa los fines de semana alternos en Ginebra. El próximo fin de semana disponible coincide con la Conferencia Fiscal de Zúrich."},
    {"id":"mk_c3","category":"personnel","text":"El personal de servicio tiene acceso biométrico solo hasta planta 30. Las plantas 31 y 32 son de uso exclusivo de la familia y el asistente personal."},
    {"id":"mk_c4","category":"layout","text":"El montacargas de servicio llega hasta planta 31 sin restricción entre las 7 y las 9 AM durante la entrega semanal de víveres."},
    {"id":"mk_c5","category":"escape","text":"El helipuerto de emergencia en planta 33 es accesible desde planta 32 por una escalera de mantenimiento. El helipuerto no tiene vigilancia permanente."},
    {"id":"mk_c6","category":"security","text":"El sistema biométrico de planta 32 tiene un bypass de mantenimiento físico en el panel lateral izquierdo del marco de la puerta. Diseño original de 2019."},
    {"id":"mk_c7","category":"personnel","text":"Sven, el asistente personal de Korvel, tiene credenciales biométricas de nivel máximo. Almuerza fuera del edificio cada día laborable entre las 13h y las 14:30h."},
    {"id":"mk_c8","category":"layout","text":"El conducto de instalaciones eléctricas baja verticalmente desde planta 32 hasta la sala técnica de planta 2. Diámetro de 45 cm en el tramo superior."}
  ]',
  '{
    "easy":      {"guards":"2 guardias en recepción. Sin patrullaje en plantas superiores durante ausencia de la familia.","cameras":"Cámaras en zonas comunes y accesos. Plantas 31-32 sin cobertura interior.","time_window":"48 horas durante el fin de semana en Ginebra. Personal mínimo.","security_level":"Edificio residencial de lujo. Seguridad perimetral estándar."},
    "medium":    {"guards":"3 guardias. Uno fijo en recepción, dos en ronda por plantas. Comunicación por radio.","cameras":"Sistema integrado en todos los accesos, incluyendo montacargas.","time_window":"8 horas. El fin de semana el personal de seguridad se reduce a turno mínimo.","security_level":"Korvel reforzó la seguridad tras la investigación periodística del año pasado."},
    "hard":      {"guards":"5 guardias. Dos en plantas 30-32, ronda cada 15 minutos. Protocolo de verificación de identidad en todos los accesos.","cameras":"IA de detección de movimiento en plantas 30-33. Alertas automáticas a empresa de seguridad externa.","time_window":"4 horas durante la ausencia documentada de Sven para reuniones externas.","security_level":"El servidor contiene datos por los que alguien ya murió. Korvel lo sabe."},
    "legendary": {"guards":"8 guardias de élite. Dos permanentes en planta 32, seis en rotación con patrón aleatorio. Tiempo de respuesta: 60 segundos.","cameras":"Biometría facial en todos los puntos. Sensores de vibración y presión en planta 32. Sin ventanas de ciego documentadas.","time_window":"5 minutos durante el cambio de guardia en planta 32. Horario varía cada semana.","security_level":"Protocolo de emergencia activo. Korvel fue alertado de posible intrusión. Añadió guardia personal esta semana."}
  }'
),

-- ──────────────────────────────────────────────────────────
-- 05 — EL TREN NOCTURNO
-- ──────────────────────────────────────────────────────────
(
  'train',
  'El Tren Nocturno',
  'Expreso internacional — ruta nocturna entre dos capitales, 7 horas de trayecto',
  'Un maletín diplomático en el compartimento 7 del vagón blindado contiene el borrador de un tratado que nunca debería hacerse público. El destinatario en el otro extremo tampoco debe recibirlo.',
  '[
    {"id":"tn_c1","category":"security","text":"El maletín está en el compartimento 7 del vagón diplomático, asegurado con doble cerradura mecánica modelo Harkon-3 y una correa biométrica de muñeca."},
    {"id":"tn_c2","category":"timing","text":"El control de pasaportes se realiza entre las estaciones Montblanc y la frontera. Durante esos 22 minutos, el personal de tren abandona los vagones traseros."},
    {"id":"tn_c3","category":"personnel","text":"Franz, el agente de escolta asignado al maletín, ha dormido entre las 2 y las 4 AM en los tres viajes anteriores documentados. Hipnótico de prescripción."},
    {"id":"tn_c4","category":"layout","text":"El espacio entre los vagones 6 y 7 tiene un armario técnico de dimensiones justas para una persona. La cerradura es estándar ferroviaria."},
    {"id":"tn_c5","category":"escape","text":"La parada técnica en Vernau dura exactamente 90 segundos a las 2:47 AM. El andén norte de esa estación no tiene cámaras de vigilancia funcionales."},
    {"id":"tn_c6","category":"security","text":"Las cerraduras Harkon-3 tienen una vulnerabilidad conocida con varilla de tensión de 2mm. La correa biométrica requiere contacto dérmico, no necesariamente vivo."},
    {"id":"tn_c7","category":"personnel","text":"Ingrid, la jefa de tren, tiene acceso a todos los compartimentos pero evita el vagón diplomático por protocolo. Trabaja sola en su cabina de 1 a 4 AM."},
    {"id":"tn_c8","category":"layout","text":"El techo del vagón 7 tiene una apertura de servicio de 40x60 cm accesible desde el exterior. Requiere herramienta específica y equilibrio en movimiento."}
  ]',
  '{
    "easy":      {"guards":"1 agente de escolta. Sin personal adicional en vagones traseros durante control de pasaportes.","cameras":"Cámaras en estaciones, ninguna operativa dentro del vagón diplomático.","time_window":"22 minutos durante el control de pasaportes. Franz dormirá entre 2h y 4h.","security_level":"Escolta individual. El tren no sabe que el maletín es un objetivo."},
    "medium":    {"guards":"2 agentes de escolta en rotación. Radio en contacto con jefa de tren.","cameras":"Cámaras interiores en vagón diplomático, sin grabación continua por protocolo.","time_window":"12 minutos. Franz duerme solo la primera hora del turno nocturno.","security_level":"Protocolo diplomático estándar. Discreción ante todo."},
    "hard":      {"guards":"3 agentes de escolta. Uno fijo frente al compartimento 7, dos en ronda por el vagón.","cameras":"Sistema de grabación continua en vagón diplomático transmitido a sala de control remota.","time_window":"8 minutos en la parada de Vernau. Franz no ha dormido en este viaje.","security_level":"El destinatario solicitó escolta reforzada. Algo en el tratado cambió esta semana."},
    "legendary": {"guards":"4 agentes de élite. Dos fijos en compartimento 7, dos móviles. Comunicación cifrada.","cameras":"IA de detección de movimiento en tiempo real. Alerta inmediata a interpol si se detecta intrusión.","time_window":"4 minutos. Única ventana identificada durante cambio de turno de Franz, horario variable.","security_level":"El tratado tiene información que puede cambiar un gobierno. Hay interesados en ambos lados."}
  }'
);
