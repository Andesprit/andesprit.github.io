// Texts of the site that are not about one product. Both languages say the same.
const count = { en: ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'], es: ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve', 'Veinte'] };

export const words = {
  en: {
    pageTitle: 'Andesprit | Software you can try on this page', description: 'Andesprit is a software studio in the Colombian Andes. Try its products on this page, or write to us for AI agents, automations and websites for your company.',
    skip: 'Skip to content', menu: 'Main', companies: 'For companies', other: 'Español', otherLang: 'es', otherLabel: 'Ver en español', write: 'Write to us', from: 'software from the Colombian Andes',
    title: n => `${count.en[n]} products.<br>Try them right here.`,
    lead: 'We make our own software, and <a href="#services">we build it for companies too</a>. Every peak is one of our products.', yellow: 'Touch what is yellow. Your flag goes up.', flag: 'Your flag is up. Back to the range', up: 'your flag is up',
    day: 'Make it day', night: 'Make it night', peaks: 'Products',
    servicesTitle: 'We can build yours too.',
    howTitle: 'How it goes', fromYou: 'From you:',
    steps: [
      ['We talk', 'You show us where the work gets slow. We write down what we will build.', 'one call and a few real examples.'],
      ['You try it early', 'We build the hardest part first, so you can use it before the rest exists.', 'one person who says what is wrong.'],
      ['We connect it', 'We test it with your data and your real cases.', 'access to your systems.'],
      ['It goes to work', 'We publish it and look at how it works in real use, to make it better.', 'the people who will use it.'],
    ],
    contactTitle: 'Tell us what you need.', contactLead: 'One sentence is enough. Asking is free. We answer by email.',
    near: { hint: 'Write, and the mountains answer.', found: 'The closest to it here:', none: 'This page finds nothing like it in what we have made. Send it anyway: maybe it is something new.', adds: 'We add this to your message:', line: 'Close to it on your site:', agents: 'AI agents', web: 'Websites' },
    need: 'What do you need?', name: 'Your name', email: 'Your email', send: 'Send', sending: 'Sending', sent: 'Sent. We will answer by email.', failed: 'It did not send. Your text is still here. You can email it to us:', mail: 'Open it as an email', empty: 'Write what you need, your name and your email.', wrong: 'Check your email. It should look like ana@company.com.',
  },
  es: {
    pageTitle: 'Andesprit | Software que puedes probar en esta página', description: 'Andesprit es un estudio de software en los Andes colombianos. Prueba sus productos en esta página, o escríbenos si tu empresa necesita agentes de IA, automatizaciones o un sitio web.',
    skip: 'Ir al contenido', menu: 'Principal', companies: 'Para empresas', other: 'English', otherLang: 'en', otherLabel: 'View in English', write: 'Escríbenos', from: 'software desde los Andes colombianos',
    title: n => `${count.es[n]} productos.<br>Pruébalos aquí mismo.`,
    lead: 'Hacemos nuestro propio software, y <a href="#services">también lo construimos para empresas</a>. Cada pico es uno de nuestros productos.', yellow: 'Toca lo amarillo y sube tu bandera.', flag: 'Tu bandera está arriba. Volver a las montañas', up: 'tu bandera está arriba',
    day: 'Poner de día', night: 'Poner de noche', peaks: 'Productos',
    servicesTitle: 'También podemos construir el tuyo.',
    howTitle: 'Cómo es el proceso', fromYou: 'De tu parte:',
    steps: [
      ['Hablamos', 'Nos muestras dónde se frena el trabajo. Escribimos qué vamos a construir.', 'una llamada y algunos ejemplos reales.'],
      ['Lo pruebas pronto', 'Construimos primero lo más difícil, para que lo uses antes de que exista el resto.', 'una persona que diga qué está mal.'],
      ['Lo conectamos', 'Lo probamos con tus datos y tus casos reales.', 'acceso a tus sistemas.'],
      ['Empieza a trabajar', 'Lo publicamos y miramos cómo funciona en el uso real, para mejorarlo.', 'las personas que lo van a usar.'],
    ],
    contactTitle: 'Cuéntanos qué necesitas.', contactLead: 'Con una frase basta. Preguntar es gratis. Respondemos por correo.',
    near: { hint: 'Escribe y las montañas responden.', found: 'Lo más cercano aquí:', none: 'Esta página no encuentra nada parecido en lo que hemos hecho. Envíalo igual: tal vez es algo nuevo.', adds: 'Le agregamos esto a tu mensaje:', line: 'Parecido en su página:', agents: 'Agentes de IA', web: 'Sitios web' },
    need: '¿Qué necesitas?', name: 'Tu nombre', email: 'Tu correo', send: 'Enviar', sending: 'Enviando', sent: 'Enviado. Te respondemos por correo.', failed: 'No se pudo enviar. Tu texto sigue aquí. Puedes mandarlo por correo:', mail: 'Abrirlo como correo', empty: 'Escribe qué necesitas, tu nombre y tu correo.', wrong: 'Revisa tu correo. Debe ser como ana@empresa.com.',
  },
};

// A made-up shop, its rules, and questions. The last question has no answer in the rules.
const agent = {
  en: { rules: ['You can return a bicycle for 30 days, with its receipt.', 'Delivery in Bogotá takes two days.', 'The first repair is free in the first year.', 'We close on Sundays.'], ask: [['Can I still return my bike after three weeks?', 'Yes. You have 30 days. Bring the receipt.', 0], ['When will it arrive in Bogotá?', 'In two days.', 1], ['Do you buy used bikes?', 'I do not find that in our rules. I am passing you to Laura, she can tell you.', -1]], title: 'The shop’s rules', chat: 'Ask it something', note: 'A made-up shop. The answers here are written by hand, to show how it should behave.' },
  es: { rules: ['Puedes devolver una bicicleta durante 30 días, con su recibo.', 'La entrega en Bogotá tarda dos días.', 'La primera reparación es gratis durante el primer año.', 'Los domingos no abrimos.'], ask: [['¿Puedo devolver mi bici después de tres semanas?', 'Sí. Tienes 30 días. Trae el recibo.', 0], ['¿Cuándo llega a Bogotá?', 'En dos días.', 1], ['¿Compran bicicletas usadas?', 'No encuentro eso en nuestras reglas. Te paso con Laura, ella te puede decir.', -1]], title: 'Las reglas de la tienda', chat: 'Pregúntale algo', note: 'Una tienda inventada. Estas respuestas están escritas a mano, para mostrar cómo debe comportarse.' },
};
const agentPiece = a => `<div class="shop"><div class="rules"><h3>${a.title}</h3><ol>${a.rules.map((r, i) => `<li${i === 0 ? ' class="used"' : ''}>${r}</li>`).join('')}</ol></div><div class="chat"><h3>${a.chat}</h3><div class="asks">${a.ask.map(([q, r, from], i) => `<button type="button" class="y" aria-pressed="${i === 0}" data-answer="${r}" data-from="${from}">${q}</button>`).join('')}</div><p class="answer" role="status">${a.ask[0][1]}</p></div></div><p class="under">${a.note}</p>`;
const sitePiece = (label, big, line, book, items, note) => `<div class="stretch" style="--s:100"><div class="screen"><p class="t"><b>Río Claro</b><span>${items[0]}</span><span>${items[1]}</span></p><p class="big">${big}</p><p>${line}</p><b class="go">${book}</b><div class="cols"><i></i><i></i><i></i></div></div></div><input class="grab" type="range" min="32" max="100" value="100" aria-label="${label}"><p class="under">${note}</p>`;

export const services = {
  en: [
    { path: '/agents/', name: 'AI agents and automations', more: 'Try an agent', cross: 'We also build AI agents and automations',
      lead: 'Software that answers, looks things up and does the repeated work, with your documents and your tools.',
      pageTitle: 'AI agents and automations | Andesprit', description: 'AI agents, chatbots and automations that work with your documents and tools, show their sources, and call a person when they should.',
      title: 'An agent that knows when to stop.', intro: 'We build agents and automations for one clear job in your company. They work from your documents, inside your tools, and they pass the hard cases to a person.',
      tryTitle: 'Ask the shop', tryText: 'Every answer comes from a rule you can see. When there is no rule, it does not guess.', piece: agentPiece(agent.en),
      casesTitle: 'Jobs it can do', cases: [['Answer', 'Customers or your team ask, and it answers from policies, manuals and contracts, with a link to the page.'], ['Sell', 'It helps people compare products that are in stock and takes them to the checkout.'], ['Schedule', 'It books, moves and confirms appointments in your real calendar.'], ['Read', 'It takes the data out of invoices and forms, and leaves the doubtful ones for a person.'], ['Connect', 'A change in one system reaches the others: email, customers, calendar, stock.']] },
    { path: '/web-development/', name: 'Websites and platforms', more: 'Stretch a website', cross: 'We also build websites and platforms',
      lead: 'From one page for a shop to a platform where your team works every day.',
      pageTitle: 'Websites and platforms | Andesprit', description: 'Websites, shops, booking pages and platforms. Designed and built by the same people, fast on every phone, connected to your systems.',
      title: 'A website people can use on a bad day.', intro: 'Old phone, slow network, one free hand. We design for that moment first. The same people design it and build it.',
      tryTitle: 'Stretch it', tryText: 'The same page, from a phone to a big screen. The important button never leaves.', piece: sitePiece('Width of the page', 'Rooms by the river', 'Four rooms, two hours from Medellín.', 'Book a night', ['Rooms', 'How to get here'], 'A made-up hotel, not a client. Pull the yellow point.'),
      casesTitle: 'What we build', cases: [['Shops', 'People find it, compare it and pay. The stock and the orders stay in your system.'], ['Bookings', 'Your clients choose the service, the person and the hour, without calling.'], ['Restaurants', 'The menu, the address and the table, in the first screen.'], ['Personal sites', 'Your work and your voice, and you can change the text yourself.'], ['Platforms', 'Places with accounts, reports and permissions, where your team works.']] },
  ],
  es: [
    { path: '/es/agentes/', name: 'Agentes de IA y automatizaciones', more: 'Probar un agente', cross: 'También hacemos agentes de IA y automatizaciones',
      lead: 'Software que responde, busca y hace el trabajo repetido, con tus documentos y tus herramientas.',
      pageTitle: 'Agentes de IA y automatizaciones | Andesprit', description: 'Agentes de IA, chatbots y automatizaciones que trabajan con tus documentos y herramientas, muestran sus fuentes y llaman a una persona cuando deben.',
      title: 'Un agente que sabe cuándo parar.', intro: 'Construimos agentes y automatizaciones para un trabajo claro de tu empresa. Usan tus documentos, dentro de tus herramientas, y le pasan los casos difíciles a una persona.',
      tryTitle: 'Pregúntale a la tienda', tryText: 'Cada respuesta sale de una regla que puedes ver. Cuando no hay regla, no adivina.', piece: agentPiece(agent.es),
      casesTitle: 'Trabajos que puede hacer', cases: [['Responder', 'Tus clientes o tu equipo preguntan, y responde con políticas, manuales y contratos, con un enlace a la página.'], ['Vender', 'Ayuda a comparar productos que sí hay y lleva a la persona hasta el pago.'], ['Agendar', 'Reserva, mueve y confirma citas en tu calendario real.'], ['Leer', 'Saca los datos de facturas y formularios, y deja los dudosos para una persona.'], ['Conectar', 'Un cambio en un sistema llega a los demás: correo, clientes, calendario, inventario.']] },
    { path: '/es/desarrollo-web/', name: 'Sitios web y plataformas', more: 'Estirar un sitio web', cross: 'También hacemos sitios web y plataformas',
      lead: 'Desde una página para una tienda hasta una plataforma donde tu equipo trabaja todos los días.',
      pageTitle: 'Sitios web y plataformas | Andesprit', description: 'Sitios web, tiendas, reservas y plataformas. Diseño y código de las mismas personas, rápidos en cualquier celular, conectados con tus sistemas.',
      title: 'Un sitio que sirve hasta en un mal día.', intro: 'Celular viejo, mala señal, una sola mano libre. Diseñamos primero para ese momento. Las mismas personas lo diseñan y lo construyen.',
      tryTitle: 'Estíralo', tryText: 'La misma página, del celular a la pantalla grande. El botón importante nunca se va.', piece: sitePiece('Ancho de la página', 'Cuartos junto al río', 'Cuatro cuartos, a dos horas de Medellín.', 'Reservar una noche', ['Cuartos', 'Cómo llegar'], 'Un hotel inventado, no un cliente. Mueve el punto amarillo.'),
      casesTitle: 'Lo que construimos', cases: [['Tiendas', 'La gente encuentra, compara y paga. El inventario y los pedidos siguen en tu sistema.'], ['Reservas', 'Tus clientes eligen el servicio, la persona y la hora, sin llamar.'], ['Restaurantes', 'El menú, la dirección y la mesa, en la primera pantalla.'], ['Sitios personales', 'Tu trabajo y tu voz, y tú mismo puedes cambiar el texto.'], ['Plataformas', 'Lugares con cuentas, reportes y permisos, donde trabaja tu equipo.']] },
  ],
};
