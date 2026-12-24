// "Tell us what you need" answers back. It compares the words of one sentence with what we have made.
// Everything happens on the page: nothing is sent and no AI is asked.
// Words end anywhere: "invoice" also finds "invoices". "_" joins words of one phrase. `sure` words decide alone, two `maybe` words together also do.
const list = text => text.trim().split(/\s+/).map(w => ' ' + w.replace(/_/g, ' '));
const topic = (id, en, es, sure, maybe = '') => ({ id, why: { en, es }, sure: list(sure), maybe: maybe ? list(maybe) : [] });

export const topics = [
  topic('agents', 'We build assistants that answer from your own documents, and pass the hard questions to a person.', 'Construimos asistentes que responden con tus propios documentos y le pasan lo difícil a una persona.',
    'chatbot chat_bot bot_ virtual_assistant asistente_virtual ai_assistant ai_agent agente_de_ia agentes_de_ia whatsapp faq same_questions same_question mismas_preguntas misma_pregunta mismas_dudas preguntas_frecuentes quote_request cotizacion ask_us_the_same nos_preguntan escriben_por customer_support customer_service servicio_al_cliente atencion_al_cliente answer_customer answers_customer responder_client responda_client responda_a_client responder_a_client answer_question responda_pregunta responder_pregunta',
    'customer client answer respond contest question pregunt repl support soporte manual polic document message mensaje staff employee emplead inteligencia_artificial ia_ ai_ automatic 24 night noche asistente assistant buscar search find_info'),
  topic('agents', 'We build agents that book, move and confirm appointments in your real calendar.', 'Construimos agentes que reservan, mueven y confirman citas en tu calendario real.',
    'call_to_book llaman_para reservas_por appointment agendar_cita agende_cita agendamiento no_show citas_ cita_ reschedul reprogramar',
    'calendar agenda book reserv remind recordatorio recordar schedul patient paciente confirm'),
  topic('agents', 'We build automations that take the data out of invoices and forms, and leave the doubtful ones for a person.', 'Construimos automatizaciones que sacan los datos de facturas y formularios, y le dejan los dudosos a una persona.',
    'out_of_the_contract out_of_the_form de_los_contratos de_los_formularios invoice factura receipt recibos remision data_entry digitar digitamos digitacion extract_data extraer_datos paperwork papeleo purchase_order ordenes_de_compra',
    'form_ forms formulario pdf scan escanea copy copiar copiamos type_ typing retype by_hand a_mano manually manualmente spreadsheet excel hoja_de_calculo data_ datos paper papel accounting contabilidad'),
  topic('agents', 'We build automations that connect your systems, so a change in one reaches the others.', 'Construimos automatizaciones que conectan tus sistemas: un cambio en uno llega a los demás.',
    'automat crm_ sync_ syncs integrat integrar integracion connect_our conectar sincroniz two_systems dos_sistemas dos_programas repetitive repetitiv do_not_talk don_t_talk no_se_hablan',
    'connect system sistema inventory inventario stock excel spreadsheet email correo process proceso by_hand a_mano manually manualmente software_we every_day todos_los_dias hours_ horas_ report reporte'),
  topic('agents', 'We build agents that help people compare what is in stock and take them to the checkout.', 'Construimos agentes que ayudan a comparar lo que sí hay y llevan a la persona hasta el pago.',
    'sales_assistant shopping_assistant asistente_de_ventas asesor_virtual', 'recommend recomend sell_ sales vender ventas which_product que_producto compare comparar catalog'),
  topic('web', 'We build online shops where people find, compare and pay, connected to your stock.', 'Construimos tiendas en línea donde la gente encuentra, compara y paga, conectadas con tu inventario.',
    'online_shop online_store web_shop ecommerce e_commerce tienda_en_linea tienda_online tienda_virtual sell_online vender_en_linea vender_por_internet vender_online pasarela sell_my sell_our vender_mis',
    'shop_ store_ tienda sell_ vender online en_linea internet checkout cart_ carrito payment pagos_ handmade artesan products_ productos_ orders pedidos catalog instagram'),
  topic('web', 'We build booking pages: your clients choose the service, the person and the hour without calling.', 'Construimos páginas de reservas: tus clientes eligen el servicio, la persona y la hora sin llamar.',
    'book_haircut call_to_book turnos_ booking reservas reservar book_online book_a_table book_a_room agendar_cita agendamiento appointment citas_ cita_', 'book_ calling llamar salon peluqueria barber clinic consultorio dentist hotel hostal gym gimnasio yoga online calendar schedul agenda hour hora_ class clase'),
  topic('web', 'We build restaurant sites with the menu, the address and the table on the first screen.', 'Construimos sitios de restaurantes con el menú, la dirección y la mesa en la primera pantalla.',
    'restaurant bakery panaderia cafeteria food_truck', 'menu cafe_ coffee_shop table_ mesa_ delivery domicilio website pagina sitio'),
  topic('web', 'We build platforms with accounts, reports and permissions, where a team works every day.', 'Construimos plataformas con cuentas, reportes y permisos, donde un equipo trabaja todos los días.',
    'dashboard dashbord web_platform plataforma_web portal_ portal_para log_in_and web_app aplicacion_web app_web internal_tool herramienta_interna tablero intranet panel_de panel_para',
    'entren_con usuario_ padres_ papas_ platform plataforma login log_in account cuentas permission permisos users usuarios report reporte members miembros team_ equipo track_ one_place un_solo_lugar branches sucursal sedes'),
  topic('web', 'We build websites, from one page for a shop to a platform for a team.', 'Construimos sitios web, desde una página para una tienda hasta una plataforma para un equipo.',
    'una_web web_nueva new_site sitio_nuevo pagina_nueva nuestro_sitio website web_site web_page webpage landing_page pagina_web sitio_web paginas_web una_pagina_para nuestra_pagina mi_pagina our_site our_page my_site find_us_online google_search aparecer_en_google show_up_on_google diseno_web web_design',
    'web google online internet slow lent old_ viej redesign redisen phone celular site_ sitio_ pagina_ page_ business negocio'),
  topic('dictaria', 'It turns meetings into notes and tasks.', 'Convierte reuniones en notas y tareas.',
    'minuta minuts take_minutes the_minutes juntas_ junta_ audio_de_la notes_of_our standup meeting reunion minutes_of actas_ acta_ transcri zoom_call zoom_ video_call videollamada google_meet teams_call', 'nobody_remembers nadie_se_acuerda promised who_promised take_notes tomar_notas a_texto promis notes_ notas_ call_ calls llamada who_said quien_dijo agreed acordamos acordado decid decisiones interview entrevista listen audio remember_what_we'),
  topic('quire-writer', 'An AI agent corrects long documents, and nothing changes until you say yes.', 'Un agente de IA corrige documentos largos, y nada cambia hasta que digas que sí.',
    'see_every_change ver_cada_cambio redaccion revisar_mi_texto revise_my typos proofread thesis tesis latex typst grammar gramatica ortografi spelling corregir_texto corregir_un_texto manuscript manuscrito edit_my_book corrector_de correccion_de_estilo dissertation markdown',
    'writing_ write_ escrib redac text_ texto documents_ documento long_ largo correct corrig corrij corregir essay ensayo report_ informe book_ libro_ novel paper_ editor errores mistakes style estilo'),
  topic('fairsplit', 'It divides shared bills by income: who earns more pays more.', 'Divide los gastos compartidos según el ingreso: quien gana más, paga más.',
    'who_pays quien_paga utilities share_a_house share_an_apartment vivimos_juntos live_together servicios_publicos pay_half mitad_y_mitad roommate flatmate housemate split_bill split_the_bill split_rent split_the_rent split_expens split_cost share_expens shared_expens gastos_compartidos dividir_gasto dividir_los_gasto dividir_el_arriendo dividir_la_cuenta dividir_las_cuenta compartir_gastos companeros_de_apartamento compas_de_apartamento roomie who_owes quien_debe quien_le_debe',
    'pays_ pay_ paga_ pagar earns makes_double more_than_me mas_que_yo salari split_ divid share_ compart bills_ bill_ cuentas_ gastos_ expens rent_ arriendo mercado groceries earn gana_ ganamos couple pareja partner_ girlfriend boyfriend novi husband wife espos fair_ justo justa owe debe_ salary sueldo'),
  topic('day-conductor', 'It connects long-term goals, routines and the tasks of today.', 'Conecta tus metas largas, tus rutinas y las tareas de hoy.',
    'lograr_este_ano this_year_s_goal new_year_s_resol propositos se_me_pasan_los_dias organizarme agenda_personal habit planner to_do_list to_do todo_list lista_de_tareas rutina routine organizar_mi_dia organizar_mi_semana organize_my_day organize_my_week plan_my_day plan_my_week planear_mi planificar_mi procrastin',
    'goals_ goal_ metas_ meta_ tasks_ task_ tareas_ tarea_ week semana my_day mi_dia organiz planea planific plan_ forget olvid pendientes time_ tiempo priorit priorid'),
  topic('smart-pomodoro', 'It is a timer where the break grows with the work.', 'Es un temporizador donde el descanso crece con el trabajo.',
    'end_up_on_my_phone concentracion deep_work pomodoro focus_timer concentrar concentrat concentrarme stay_focused can_t_focus cannot_focus focus_ distracted distraigo distraccion temporizador take_breaks',
    'timer_ break_ breaks_ descanso pausas_ distract focused work_session cronometro procrastin studying estudiar phone_ celular'),
  topic('web-editor', 'It records the screen or the camera and cuts the video in the browser.', 'Graba la pantalla o la cámara y corta el video en el navegador.',
    'capture_my_screen capturing_my_screen captur_pantalla capturar_pantalla trim_ recortar_video record_my_screen screen_record record_the_screen record_screen recording_my_screen grabar_mi_pantalla grabar_la_pantalla grabar_pantalla edit_video edit_my_video editing_video video_edit editar_video editar_mis_video editar_el_video cut_video cut_the_video cortar_video cortar_los_video tutorials youtube youtuber screencast',
    'videos_ clip_ parts_where muletillas webcam video grabar grabo graba_ record_ recording pantalla screen_ camera camara cut_ cortar editar edit_ silences silencios clips tutorial course curso'),
  topic('annolabel', 'An AI agent marks what is in a photo, and a person checks it.', 'Un agente de IA marca lo que hay en una foto, y una persona lo revisa.',
    'outlined outline_ marcar_objetos tag_images tag_photos label_image label_photo label_thousand labeling labelling annotat anotar_imagen etiquetar_imagen etiquetar_foto etiquetar_miles training_data datos_de_entrenamiento bounding_box computer_vision vision_artificial vision_por_computador coco_ detect_object',
    'thousands miles_de computer_system learn_ aprenda human photos_ photo_ fotos_ foto_ image imagen pictures label_ etiquet marcar mark_ objects objetos count_ contar train_ entrenar model_ modelo detect defect dataset'),
  topic('flow-atelier', 'It runs tests and coding agents in order, and waits when a step needs a person.', 'Corre pruebas y agentes en orden, y espera cuando un paso necesita a una persona.',
    'coding_bot ai_programmer agentes_para_programar agente_de_programacion merging deploy_without merge_ coding_agent agentes_de_codigo agentes_de_programacion code_review revision_de_codigo revisar_codigo pull_request workflow ci_ approval aprobacion aprobar approve orquestar orchestrat pipeline claude_code codex developers desarrolladores programadores',
    'bots_ programar programmer test_runs pause pausa ok_ without_my sin_que_yo haga_cambios changes_ cambios before_i steps_ pasos_ tests_ pruebas_ code_ codigo deploy release despleg agents_ agentes_ in_order en_orden automat step_ paso_ person_ persona_ sign_off visto_bueno flujo'),
  topic('smart-nutrition', 'It reads a food label from a photo and says how it fits your goals.', 'Lee la etiqueta de una comida en una foto y dice qué tan bien va con tus metas.',
    'cereal tiny_print letra_pequena lo_que_como what_i_eat what_i_m_eating gluten nutrition nutricion food_label etiquetas_de_comida etiquetas_de_los_alimentos etiquetas_nutricionales tabla_nutricional calorie caloria diabet allerg alergi healthy_eating ingredientes ingredients sugar azucar protein_ proteina',
    'food_ comida alimento eat_ comer comemos como_mas label_ etiqueta diet dieta healthy saludable supermarket supermercado weight peso salt_ sal_ sodio sodium health salud'),
  topic('study-buddy', 'It turns study material into cards, and the hard ones come back sooner.', 'Convierte material de estudio en tarjetas, y las difíciles regresan antes.',
    'hacer_tarjetas fichas_de_estudio cards_from study_cards flashcard flash_card spaced_repetition repeticion_espaciada tarjetas_de_estudio exam_ exams examen quiz memoriz memorizar',
    'cards_ tarjetas_ final_ finals_ parciales study estudi student alumno learn_ aprender aprend notes_ apuntes class_ classes clase_ clases_ test_ parcial school colegio universi teacher profesor remember recordar vocabular forget olvid biology biologia medicin course curso subject materia'),
  topic('book-advisor', 'It reads the books on a shelf from a photo and says which ones you will probably like.', 'Lee los libros de una biblioteca en una foto y dice cuáles probablemente te gustarán.',
    'unread_books books_i_would books_i_d shelves_of libros_sin_leer estanteria bookshelf what_to_read que_leer next_book proximo_libro siguiente_libro recommend_book recommend_a_book book_recommend recommends_book recomendar_libro recomiende_libro recomiende_un_libro recomendar_un_libro recomendaciones_de_libros bookstore bookshop libreria library',
    'books_ book_ libros_ libro_ shelf estante biblioteca read_ leer lectura lector reader taste gusto recommend recomiend recomend novels'),
  topic('audio-whisperer', 'It reads a text aloud, and the book never leaves your computer.', 'Lee un texto en voz alta, y el libro nunca sale de tu computador.',
    'audiobook audiolibro read_aloud reads_aloud read_out_loud voz_alta text_to_speech texto_a_voz narrat narrador blind_ ciego dyslexi dislexi',
    'novels novelas novela cooking cocin eyes_ ojos_ abuel grandm grandf tired ve_ see_well listen escuchar audio voice voz_ book_ books_ libro_ libros_ pdf read_ leer lea_ article articulo commute driving manej novel visual'),
  topic('open-portfolio', 'One text file becomes a portfolio site. It is free.', 'Un archivo de texto se convierte en un portafolio. Es gratis.',
    'portfolio portafolio show_my_work mostrar_mi_trabajo mostrar_mis_trabajo personal_site personal_website pagina_personal sitio_personal personal_page',
    'my_work mi_trabajo mis_trabajos my_projects mis_proyectos cv_ resume hoja_de_vida photographer fotograf designer disenador freelanc artist_ artista job_ empleo recruiter ilustrador illustrator architect arquitect'),
  topic('chord-changes', 'It listens to your guitar and says which notes you got right.', 'Escucha tu guitarra y dice qué notas te salieron bien.',
    'guitar ukulele acordes chords chord_', 'music musica song cancion practice practicar instrument notes_ notas_ play_ tocar'),
  topic('jetbreak', 'It is an online game for up to 20 players that runs in the browser of a computer.', 'Es un juego en línea para hasta 20 jugadores, en el navegador de un computador.',
    'video_game videojuego videogame multiplayer multijugador browser_game online_game juego_en_linea juego_online juegos_en_linea game_to_play game_we_can game_for game_with juego_para juego_de',
    'jueguito panas parceros en_linea online buddies play_with game_ games_ juego_ juegos_ jugar play_ friends amigos shooter fun_ divert compete friday viernes'),
  topic('simple-backtest', 'It tests a trading rule on past prices before you risk money.', 'Prueba una regla de inversión con precios pasados antes de arriesgar dinero.',
    'would_buying price_drops made_money stock_idea my_stock red_days makes_money last_ten_years buying_after comprar_acciones trading backtest stock_market bolsa_de_valores invertir_en_bolsa invertir_en_la_bolsa trading_strategy estrategia_de_inversion crypto cripto moving_average',
    'invest invers stocks_ acciones_ strategy estrategia prices precios market_ bolsa_ buy_ comprar rule_ regla past_ historic money_ dinero plata'),
  topic('whisper-pal', 'It writes what you say, where your cursor is.', 'Escribe lo que dices, donde está tu cursor.',
    'dictation dictado dictate dictar speech_to_text voz_a_texto talk_instead hablar_en_vez', 'voice voz_ typing type_ escribir teclado keyboard talk_ hablar hands_ manos_'),
  topic('jupyter-improver', 'It cleans a messy notebook, with a reason for every change.', 'Limpia un notebook desordenado, con una razón para cada cambio.',
    'jupyter notebook colab', 'python data_scien ciencia_de_datos messy desorden clean_ limpiar'),
  topic('la-cuadra', 'It compares a rent with real listings and says if it is fair.', 'Compara un arriendo con anuncios reales y dice si es justo.',
    'real_estate finca_raiz inmobiliaria fair_rent arriendo_justo rent_price precio_del_arriendo cuanto_cobrar_de_arriendo', 'rent_ arriendo apartment apartamento house_ casa_ listing anuncio price_ precio fair_ justo landlord neighborhood barrio'),
];

export const plain = text => ` ${text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()} `;

// The nearest products and services, best first, at most three. `shown` holds the ids that are on the site today.
export function near(text, shown) {
  const said = plain(text), count = words => words.filter(w => said.includes(w)).length, best = new Map();
  for (const t of topics) {
    if (!shown.includes(t.id)) continue;
    const score = count(t.sure) * 3 + count(t.maybe) * 1.5;
    if (score >= 3 && score > (best.get(t.id)?.score || 0)) best.set(t.id, { id: t.id, why: t.why, score });
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, 3);
}
