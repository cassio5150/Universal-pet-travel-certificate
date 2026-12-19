/*
 * Universal Animal Clinic — Pet Travel Certificate Assistant
 * Static, trilingual (PT default / ES / EN), no data collection:
 * everything is calculated in the browser from the form answers.
 *
 * Accuracy note: country requirements change. This app only gives
 * general steps and typical timing, and always tells the user to
 * confirm with the clinic, USDA APHIS, and the airline.
 */
"use strict";

/* ------------------------------------------------------------------ */
/* Translations — every language must define exactly the same keys.   */
/* ------------------------------------------------------------------ */
const I18N = {
  pt: {
    pageTitle: "Universal Animal Clinic — Certificado de Viagem Pet",
    skip: "Pular para o planejador",
    eyebrow: "Certificado de viagem pet",
    heroTitle: "Viajar com seu pet, sem surpresa com a papelada.",
    heroSub: "Responda 6 perguntas rápidas e receba um checklist com prazos calculados a partir da data da viagem — em português, espanhol ou inglês.",
    heroPoint1: "Cães e gatos",
    heroPoint2: "Atendimento em português, espanhol e inglês",
    heroPoint3: "Certificados com agendamento antecipado",
    formTitle: "Monte seu plano de viagem",
    formSub: "Nenhum dado pessoal é coletado. Tudo é calculado no seu celular.",
    qDirection: "Para onde seu pet vai?",
    dirLeaving: "Saindo dos EUA",
    dirLeavingSub: "A clínica emite os documentos de saída",
    dirComing: "Vindo para os EUA",
    dirComingSub: "A papelada é feita no país de origem",
    qCountry: "País de destino / origem",
    qDate: "Data da viagem",
    qPet: "Seu pet é…",
    petDog: "Cachorro",
    petCat: "Gato",
    qRabies: "Vacina antirrábica",
    rabiesCurrent: "Em dia",
    rabiesExpired: "Vencida ou não sei",
    qChip: "Microchip",
    chipYes: "Sim, tem microchip",
    chipNo: "Não tem",
    chipUnknown: "Não sei",
    submit: "Ver meu checklist e prazos",
    dateError: "Escolha a data da viagem para calcularmos os prazos.",
    callCta: "Ligar para a clínica",
    printBtn: "Imprimir / salvar PDF",
    priceNote: "O valor do certificado é informado somente por telefone.",
    hoursTitle: "Horários da clínica",
    hoursWeek: "Segunda a sexta",
    hoursSat: "Sábado",
    hoursSun: "Domingo",
    closed: "Fechado",
    hoursNote: "Consultas somente com agendamento por telefone. Não atendemos sem agendamento (no walk-ins).",
    officialTitle: "Fonte oficial",
    officialText: "As exigências mudam por país e podem mudar sem aviso. Confira sempre as regras atuais no USDA APHIS e com a sua companhia aérea.",
    disclaimerTitle: "Aviso importante",
    disclaimer: "Este assistente é apenas uma orientação geral e não substitui as exigências oficiais. As regras de cada país, da companhia aérea e do USDA APHIS podem mudar. Confirme todos os requisitos, prazos e documentos com a Universal Animal Clinic, com o USDA APHIS e com a sua companhia aérea antes de viajar.",
    footerNote: "Cães e gatos · Agendamento somente por telefone · Certificados de viagem com agendamento antecipado",

    country_brazil: "Brasil",
    country_dominican: "República Dominicana",
    country_venezuela: "Venezuela",
    country_colombia: "Colômbia",
    country_mexico: "México",
    country_other: "Outro país",

    resultTitle: "Seu plano de viagem",
    summaryLeaving: "{pet} viajando dos EUA para {country} em {date} — faltam {days} dia(s).",
    summaryComing: "{pet} vindo de {country} para os EUA em {date} — faltam {days} dia(s).",
    summaryPast: "A data escolhida ({date}) já passou. Escolha uma data futura ou ligue para a clínica para reorganizar os prazos.",
    petDogLower: "Cachorro",
    petCatLower: "Gato",

    statusOkTitle: "Você tem tempo — comece agora e viaje tranquilo.",
    statusOkBody: "Com 30 dias ou mais, dá para agendar com calma e resolver qualquer pendência de vacina ou microchip sem correria.",
    statusSoonTitle: "O prazo está apertado — ligue para a clínica hoje.",
    statusSoonBody: "Com menos de 30 dias, cada etapa precisa andar já. Certificados de viagem são feitos com agendamento antecipado, então não deixe para a última semana.",
    statusUrgentTitle: "Urgente: faltam menos de 10 dias.",
    statusUrgentBody: "Ligue para a clínica agora mesmo, no próximo horário de funcionamento. Alguns destinos exigem exame e certificado emitidos em uma janela curta antes da viagem, e pode não haver agenda — quanto antes ligar, maior a chance de dar certo.",
    statusPastTitle: "Essa data já passou.",
    statusPastBody: "Confira a data da viagem e tente de novo. Se a viagem foi remarcada, ligue para a clínica para recalcular os prazos a partir da nova data.",
    statusComingTitle: "A papelada de entrada é feita no país de origem.",
    statusComingBody: "A Universal Animal Clinic emite documentos para pets que SAEM dos EUA e a papelada de retorno. Para um pet que está VINDO para os EUA, o certificado de saúde e os documentos de entrada precisam ser emitidos por um veterinário no país de onde ele sai — a clínica aqui em Orlando não consegue emitir esses documentos. Depois da chegada, teremos prazer em cuidar do seu pet e ajudar com documentos futuros de saída/retorno.",

    timelineTitle: "Linha do tempo",
    checklistTitle: "Checklist",
    whenBy: "Até {date}",
    whenFrom: "A partir de {date}",
    whenWindow: "Entre {start} e {end}",
    whenNow: "Agora — {date}",
    whenTravelDay: "Dia da viagem — {date}",

    stepCallTitle: "Ligue para a clínica e agende",
    stepCallBody: "Ligue com pelo menos 30 dias de antecedência, quando possível. Certificados de viagem exigem agendamento antecipado e o valor é informado somente por telefone: (407) 354-1595.",
    stepRequirementsTitle: "Confirme as exigências de {country}",
    stepRequirementsBody: "Confira as regras atuais do país de destino no USDA APHIS e confirme com a clínica. As exigências mudam e cada país pede documentos diferentes — não confie em listas antigas da internet.",
    stepRecordsTitle: "Separe o histórico do seu pet",
    stepRecordsBody: "Junte carteira de vacinação, comprovante da antirrábica em dia e o número do microchip. Leve tudo no dia da consulta do certificado.",
    stepGapsTitle: "Resolva vacina / microchip pendentes",
    stepGapsBody: "Seu pet tem pendência de vacina antirrábica e/ou microchip. Alguns destinos exigem prazos mínimos depois da vacina ou do implante, então resolva isso o quanto antes e confirme o que {country} exige.",
    stepAirlineTitle: "Confirme a política da companhia aérea",
    stepAirlineBody: "Cada companhia tem regras próprias de caixa de transporte, peso, raça, documentos e prazos de reserva do pet. Confirme tudo direto com a companhia antes da viagem.",
    stepExamTitle: "Exame e emissão do certificado",
    stepExamBody: "Muitos destinos exigem que o exame e o certificado de saúde sejam emitidos dentro de cerca de 10 dias antes da viagem — isso é o prazo típico, confirme o prazo exato de {country} com a clínica ao agendar.",
    stepEndorsementTitle: "Endosso do USDA, se exigido",
    stepEndorsementBody: "Alguns destinos exigem que o certificado seja endossado (carimbado) pelo USDA APHIS depois da consulta. A clínica orienta se o seu destino exige e como funciona o prazo — conte dias extras para isso.",
    stepTravelDayTitle: "Dia da viagem",
    stepTravelDayBody: "Leve os documentos originais, cópias impressas e fotos no celular. Chegue cedo ao aeroporto e siga as instruções da companhia aérea para o embarque do pet.",

    stepOriginVetTitle: "Veterinário no país de origem",
    stepOriginVetBody: "Agende com um veterinário em {country} para o exame e o certificado de saúde de saída. Só ele pode emitir a papelada de entrada nos EUA.",
    stepImportTitle: "Confirme as regras de entrada nos EUA",
    stepImportBody: "Confira as exigências atuais de entrada de pets nos EUA no USDA APHIS e confirme com o veterinário de origem. As regras variam conforme o país e o histórico de vacinação.",
    stepComingGapsTitle: "Vacina antirrábica e microchip",
    stepComingGapsBody: "Seu pet tem pendência de vacina antirrábica e/ou microchip. Isso pode afetar a entrada nos EUA — resolva com o veterinário de origem o quanto antes e confirme os prazos exigidos.",
    stepComingRecordsTitle: "Organize os documentos do pet",
    stepComingRecordsBody: "Mantenha carteira de vacinação, comprovante da antirrábica e número do microchip em mãos, com cópias digitais. Você vai precisar deles na origem, no voo e na chegada.",
    stepArrivalTitle: "Depois da chegada em Orlando",
    stepArrivalBody: "Guarde todos os documentos da viagem. Para a primeira consulta aqui, ligue para a Universal Animal Clinic: (407) 354-1595. Se um dia seu pet for sair dos EUA ou retornar, a clínica emite essa papelada de saída/retorno.",

    checkCallTitle: "Agendamento por telefone",
    checkCallBody: "Consultas e certificados são agendados somente por telefone — sem walk-ins. Seg–Sex 8:00–17:30, Sáb 8:00–12:00.",
    checkRabiesOkTitle: "Antirrábica em dia",
    checkRabiesOkBody: "Leve o comprovante de vacinação. Confirme se a validade cobre todo o período exigido pelo destino.",
    checkRabiesFlagTitle: "Antirrábica vencida ou desconhecida",
    checkRabiesFlagBody: "Pendência importante: muitos destinos exigem antirrábica válida e alguns contam um prazo mínimo após a aplicação. Resolva já e confirme a regra do destino.",
    checkChipOkTitle: "Microchip presente",
    checkChipOkBody: "Tenha o número do microchip anotado e confira se ele está legível e cadastrado com seus dados atuais.",
    checkChipFlagTitle: "Microchip ausente ou desconhecido",
    checkChipFlagBody: "Vários destinos exigem microchip — e a ordem importa: em alguns casos ele precisa ser implantado antes ou no mesmo dia da vacina antirrábica. Confirme antes de vacinar.",
    checkAirlineTitle: "Companhia aérea confirmada",
    checkAirlineBody: "Reserva do pet, caixa de transporte no padrão exigido e documentos pedidos pela companhia.",
    checkCopiesTitle: "Cópias de tudo",
    checkCopiesBody: "Originais na mão, cópias impressas na bagagem e fotos legíveis no celular.",
    checkPriceTitle: "Valor do certificado",
    checkPriceBody: "Informado somente por telefone, porque depende do destino e dos documentos exigidos.",
    checkOriginTitle: "Documentos emitidos na origem",
    checkOriginBody: "A entrada nos EUA exige papelada do país de saída. A clínica em Orlando cuida de saída/retorno e do seu pet depois da chegada."
  },

  es: {
    pageTitle: "Universal Animal Clinic — Certificado de Viaje para Mascotas",
    skip: "Saltar al planificador",
    eyebrow: "Certificado de viaje para mascotas",
    heroTitle: "Viaja con tu mascota, sin sorpresas con el papeleo.",
    heroSub: "Responde 6 preguntas rápidas y recibe una lista de verificación con plazos calculados según la fecha del viaje — en portugués, español o inglés.",
    heroPoint1: "Perros y gatos",
    heroPoint2: "Atención en portugués, español e inglés",
    heroPoint3: "Certificados con cita anticipada",
    formTitle: "Arma tu plan de viaje",
    formSub: "No se recopila ningún dato personal. Todo se calcula en tu teléfono.",
    qDirection: "¿Hacia dónde viaja tu mascota?",
    dirLeaving: "Saliendo de EE. UU.",
    dirLeavingSub: "La clínica emite los documentos de salida",
    dirComing: "Viniendo a EE. UU.",
    dirComingSub: "El papeleo se hace en el país de origen",
    qCountry: "País de destino / origen",
    qDate: "Fecha del viaje",
    qPet: "Tu mascota es…",
    petDog: "Perro",
    petCat: "Gato",
    qRabies: "Vacuna antirrábica",
    rabiesCurrent: "Al día",
    rabiesExpired: "Vencida o no sé",
    qChip: "Microchip",
    chipYes: "Sí, tiene microchip",
    chipNo: "No tiene",
    chipUnknown: "No sé",
    submit: "Ver mi lista y plazos",
    dateError: "Elige la fecha del viaje para calcular los plazos.",
    callCta: "Llamar a la clínica",
    printBtn: "Imprimir / guardar PDF",
    priceNote: "El precio del certificado se informa solamente por teléfono.",
    hoursTitle: "Horarios de la clínica",
    hoursWeek: "Lunes a viernes",
    hoursSat: "Sábado",
    hoursSun: "Domingo",
    closed: "Cerrado",
    hoursNote: "Citas solamente por teléfono. No atendemos sin cita (no walk-ins).",
    officialTitle: "Fuente oficial",
    officialText: "Los requisitos cambian según el país y pueden cambiar sin aviso. Verifica siempre las reglas actuales en USDA APHIS y con tu aerolínea.",
    disclaimerTitle: "Aviso importante",
    disclaimer: "Este asistente es solo una orientación general y no sustituye los requisitos oficiales. Las reglas de cada país, de la aerolínea y de USDA APHIS pueden cambiar. Confirma todos los requisitos, plazos y documentos con Universal Animal Clinic, con USDA APHIS y con tu aerolínea antes de viajar.",
    footerNote: "Perros y gatos · Citas solamente por teléfono · Certificados de viaje con cita anticipada",

    country_brazil: "Brasil",
    country_dominican: "República Dominicana",
    country_venezuela: "Venezuela",
    country_colombia: "Colombia",
    country_mexico: "México",
    country_other: "Otro país",

    resultTitle: "Tu plan de viaje",
    summaryLeaving: "{pet} viajando de EE. UU. a {country} el {date} — faltan {days} día(s).",
    summaryComing: "{pet} viniendo de {country} a EE. UU. el {date} — faltan {days} día(s).",
    summaryPast: "La fecha elegida ({date}) ya pasó. Elige una fecha futura o llama a la clínica para reorganizar los plazos.",
    petDogLower: "Perro",
    petCatLower: "Gato",

    statusOkTitle: "Tienes tiempo — empieza ahora y viaja tranquilo.",
    statusOkBody: "Con 30 días o más, puedes agendar con calma y resolver cualquier pendiente de vacuna o microchip sin apuro.",
    statusSoonTitle: "El plazo está justo — llama a la clínica hoy.",
    statusSoonBody: "Con menos de 30 días, cada paso debe avanzar ya. Los certificados de viaje requieren cita anticipada, así que no lo dejes para la última semana.",
    statusUrgentTitle: "Urgente: faltan menos de 10 días.",
    statusUrgentBody: "Llama a la clínica ahora mismo, en el próximo horario de atención. Algunos destinos exigen examen y certificado emitidos en una ventana corta antes del viaje, y puede no haber agenda — cuanto antes llames, mayor la posibilidad de lograrlo.",
    statusPastTitle: "Esa fecha ya pasó.",
    statusPastBody: "Revisa la fecha del viaje e inténtalo de nuevo. Si el viaje se reprogramó, llama a la clínica para recalcular los plazos desde la nueva fecha.",
    statusComingTitle: "El papeleo de entrada se hace en el país de origen.",
    statusComingBody: "Universal Animal Clinic emite documentos para mascotas que SALEN de EE. UU. y el papeleo de retorno. Para una mascota que VIENE a EE. UU., el certificado de salud y los documentos de entrada deben ser emitidos por un veterinario en el país de donde sale — la clínica en Orlando no puede emitir esos documentos. Después de la llegada, con gusto cuidaremos de tu mascota y ayudaremos con futuros documentos de salida/retorno.",

    timelineTitle: "Cronograma",
    checklistTitle: "Lista de verificación",
    whenBy: "Hasta el {date}",
    whenFrom: "Desde el {date}",
    whenWindow: "Entre el {start} y el {end}",
    whenNow: "Ahora — {date}",
    whenTravelDay: "Día del viaje — {date}",

    stepCallTitle: "Llama a la clínica y agenda",
    stepCallBody: "Llama con al menos 30 días de anticipación cuando sea posible. Los certificados de viaje requieren cita anticipada y el precio se informa solamente por teléfono: (407) 354-1595.",
    stepRequirementsTitle: "Confirma los requisitos de {country}",
    stepRequirementsBody: "Revisa las reglas actuales del país de destino en USDA APHIS y confírmalas con la clínica. Los requisitos cambian y cada país pide documentos distintos — no confíes en listas viejas de internet.",
    stepRecordsTitle: "Reúne el historial de tu mascota",
    stepRecordsBody: "Junta la cartilla de vacunación, el comprobante de la antirrábica al día y el número de microchip. Lleva todo el día de la cita del certificado.",
    stepGapsTitle: "Resuelve vacuna / microchip pendientes",
    stepGapsBody: "Tu mascota tiene pendiente la vacuna antirrábica y/o el microchip. Algunos destinos exigen plazos mínimos después de la vacuna o del implante, así que resuélvelo cuanto antes y confirma qué exige {country}.",
    stepAirlineTitle: "Confirma la política de la aerolínea",
    stepAirlineBody: "Cada aerolínea tiene sus propias reglas de transportadora, peso, raza, documentos y plazos para reservar a la mascota. Confirma todo directamente con la aerolínea antes del viaje.",
    stepExamTitle: "Examen y emisión del certificado",
    stepExamBody: "Muchos destinos exigen que el examen y el certificado de salud se emitan dentro de unos 10 días antes del viaje — ese es el plazo típico; confirma el plazo exacto de {country} con la clínica al agendar.",
    stepEndorsementTitle: "Endoso de USDA, si se exige",
    stepEndorsementBody: "Algunos destinos exigen que el certificado sea endosado (sellado) por USDA APHIS después de la cita. La clínica te orienta si tu destino lo exige y cómo funciona el plazo — cuenta días extra para eso.",
    stepTravelDayTitle: "Día del viaje",
    stepTravelDayBody: "Lleva los documentos originales, copias impresas y fotos en el teléfono. Llega temprano al aeropuerto y sigue las instrucciones de la aerolínea para el embarque de tu mascota.",

    stepOriginVetTitle: "Veterinario en el país de origen",
    stepOriginVetBody: "Agenda con un veterinario en {country} para el examen y el certificado de salud de salida. Solo él puede emitir el papeleo de entrada a EE. UU.",
    stepImportTitle: "Confirma las reglas de entrada a EE. UU.",
    stepImportBody: "Revisa los requisitos actuales de entrada de mascotas a EE. UU. en USDA APHIS y confírmalos con el veterinario de origen. Las reglas varían según el país y el historial de vacunación.",
    stepComingGapsTitle: "Vacuna antirrábica y microchip",
    stepComingGapsBody: "Tu mascota tiene pendiente la vacuna antirrábica y/o el microchip. Eso puede afectar la entrada a EE. UU. — resuélvelo con el veterinario de origen cuanto antes y confirma los plazos exigidos.",
    stepComingRecordsTitle: "Organiza los documentos de tu mascota",
    stepComingRecordsBody: "Ten a mano la cartilla de vacunación, el comprobante de la antirrábica y el número de microchip, con copias digitales. Los necesitarás en el origen, en el vuelo y al llegar.",
    stepArrivalTitle: "Después de llegar a Orlando",
    stepArrivalBody: "Guarda todos los documentos del viaje. Para la primera cita aquí, llama a Universal Animal Clinic: (407) 354-1595. Si algún día tu mascota sale de EE. UU. o regresa, la clínica emite ese papeleo de salida/retorno.",

    checkCallTitle: "Cita por teléfono",
    checkCallBody: "Las citas y los certificados se agendan solamente por teléfono — sin walk-ins. Lun–Vie 8:00–17:30, Sáb 8:00–12:00.",
    checkRabiesOkTitle: "Antirrábica al día",
    checkRabiesOkBody: "Lleva el comprobante de vacunación. Confirma que la vigencia cubra todo el período exigido por el destino.",
    checkRabiesFlagTitle: "Antirrábica vencida o desconocida",
    checkRabiesFlagBody: "Pendiente importante: muchos destinos exigen antirrábica válida y algunos cuentan un plazo mínimo tras la aplicación. Resuélvelo ya y confirma la regla del destino.",
    checkChipOkTitle: "Microchip presente",
    checkChipOkBody: "Ten anotado el número de microchip y verifica que se pueda leer y esté registrado con tus datos actuales.",
    checkChipFlagTitle: "Microchip ausente o desconocido",
    checkChipFlagBody: "Varios destinos exigen microchip — y el orden importa: en algunos casos debe implantarse antes o el mismo día de la vacuna antirrábica. Confirma antes de vacunar.",
    checkAirlineTitle: "Aerolínea confirmada",
    checkAirlineBody: "Reserva de la mascota, transportadora según el estándar exigido y documentos que pide la aerolínea.",
    checkCopiesTitle: "Copias de todo",
    checkCopiesBody: "Originales en mano, copias impresas en el equipaje y fotos legibles en el teléfono.",
    checkPriceTitle: "Precio del certificado",
    checkPriceBody: "Se informa solamente por teléfono, porque depende del destino y de los documentos exigidos.",
    checkOriginTitle: "Documentos emitidos en el origen",
    checkOriginBody: "La entrada a EE. UU. exige papeleo del país de salida. La clínica en Orlando se encarga de salida/retorno y de tu mascota después de la llegada."
  },

  en: {
    pageTitle: "Universal Animal Clinic — Pet Travel Certificate",
    skip: "Skip to the planner",
    eyebrow: "Pet travel certificate",
    heroTitle: "Travel with your pet, no paperwork surprises.",
    heroSub: "Answer 6 quick questions and get a checklist with deadlines calculated from your travel date — in Portuguese, Spanish, or English.",
    heroPoint1: "Dogs and cats",
    heroPoint2: "Care in Portuguese, Spanish, and English",
    heroPoint3: "Certificates by advance scheduling",
    formTitle: "Build your travel plan",
    formSub: "No personal data is collected. Everything is calculated on your phone.",
    qDirection: "Where is your pet going?",
    dirLeaving: "Leaving the US",
    dirLeavingSub: "The clinic issues the departure documents",
    dirComing: "Coming to the US",
    dirComingSub: "Paperwork is done in the country of origin",
    qCountry: "Destination / origin country",
    qDate: "Travel date",
    qPet: "Your pet is a…",
    petDog: "Dog",
    petCat: "Cat",
    qRabies: "Rabies vaccine",
    rabiesCurrent: "Up to date",
    rabiesExpired: "Expired or not sure",
    qChip: "Microchip",
    chipYes: "Yes, microchipped",
    chipNo: "No microchip",
    chipUnknown: "Not sure",
    submit: "See my checklist and deadlines",
    dateError: "Pick your travel date so we can calculate the deadlines.",
    callCta: "Call the clinic",
    printBtn: "Print / save PDF",
    priceNote: "Certificate pricing is given by phone only.",
    hoursTitle: "Clinic hours",
    hoursWeek: "Monday to Friday",
    hoursSat: "Saturday",
    hoursSun: "Sunday",
    closed: "Closed",
    hoursNote: "Appointments by phone only. No walk-ins.",
    officialTitle: "Official source",
    officialText: "Requirements change by country and can change without notice. Always check the current rules with USDA APHIS and your airline.",
    disclaimerTitle: "Important notice",
    disclaimer: "This assistant is general guidance only and does not replace official requirements. Rules for each country, airline, and USDA APHIS can change. Confirm all requirements, deadlines, and documents with Universal Animal Clinic, USDA APHIS, and your airline before traveling.",
    footerNote: "Dogs and cats · Appointments by phone only · Travel certificates by advance scheduling",

    country_brazil: "Brazil",
    country_dominican: "Dominican Republic",
    country_venezuela: "Venezuela",
    country_colombia: "Colombia",
    country_mexico: "Mexico",
    country_other: "Other country",

    resultTitle: "Your travel plan",
    summaryLeaving: "{pet} traveling from the US to {country} on {date} — {days} day(s) to go.",
    summaryComing: "{pet} coming from {country} to the US on {date} — {days} day(s) to go.",
    summaryPast: "The date you picked ({date}) has already passed. Choose a future date or call the clinic to reorganize the deadlines.",
    petDogLower: "Dog",
    petCatLower: "Cat",

    statusOkTitle: "You have time — start now and travel stress-free.",
    statusOkBody: "With 30 days or more, you can schedule calmly and fix any vaccine or microchip gaps without rushing.",
    statusSoonTitle: "Time is tight — call the clinic today.",
    statusSoonBody: "With less than 30 days, every step needs to move now. Travel certificates require advance scheduling, so do not leave it to the last week.",
    statusUrgentTitle: "Urgent: less than 10 days to go.",
    statusUrgentBody: "Call the clinic right away, at the next opening hour. Some destinations require the exam and certificate to be issued in a short window before travel, and appointments may be full — the sooner you call, the better the chance it works out.",
    statusPastTitle: "That date has already passed.",
    statusPastBody: "Check your travel date and try again. If the trip was rescheduled, call the clinic to recalculate deadlines from the new date.",
    statusComingTitle: "Entry paperwork is done in the country of origin.",
    statusComingBody: "Universal Animal Clinic issues documents for pets DEPARTING the US and return paperwork. For a pet COMING to the US, the health certificate and entry documents must be issued by a veterinarian in the country the pet is leaving from — the clinic here in Orlando cannot issue those documents. After arrival, we will be glad to care for your pet and help with future departure/return documents.",

    timelineTitle: "Timeline",
    checklistTitle: "Checklist",
    whenBy: "By {date}",
    whenFrom: "From {date}",
    whenWindow: "Between {start} and {end}",
    whenNow: "Now — {date}",
    whenTravelDay: "Travel day — {date}",

    stepCallTitle: "Call the clinic and schedule",
    stepCallBody: "Call at least 30 days ahead when possible. Travel certificates require advance scheduling and pricing is given by phone only: (407) 354-1595.",
    stepRequirementsTitle: "Confirm {country} requirements",
    stepRequirementsBody: "Check the destination country's current rules with USDA APHIS and confirm them with the clinic. Requirements change and every country asks for different documents — do not rely on old lists from the internet.",
    stepRecordsTitle: "Gather your pet's records",
    stepRecordsBody: "Collect the vaccine record, proof of current rabies vaccination, and the microchip number. Bring everything to the certificate appointment.",
    stepGapsTitle: "Fix vaccine / microchip gaps",
    stepGapsBody: "Your pet has a rabies vaccine and/or microchip gap. Some destinations require minimum waiting periods after vaccination or implantation, so fix this as soon as possible and confirm what {country} requires.",
    stepAirlineTitle: "Confirm the airline's pet policy",
    stepAirlineBody: "Every airline has its own rules for carrier, weight, breed, documents, and pet booking deadlines. Confirm everything directly with the airline before the trip.",
    stepExamTitle: "Exam and certificate issued",
    stepExamBody: "Many destinations require the exam and health certificate to be issued within about 10 days before travel — that is the typical window; confirm the exact deadline for {country} with the clinic when you schedule.",
    stepEndorsementTitle: "USDA endorsement, if required",
    stepEndorsementBody: "Some destinations require the certificate to be endorsed (stamped) by USDA APHIS after the appointment. The clinic will tell you if your destination requires it and how the timing works — allow extra days for it.",
    stepTravelDayTitle: "Travel day",
    stepTravelDayBody: "Bring the original documents, printed copies, and photos on your phone. Arrive at the airport early and follow the airline's instructions for pet check-in.",

    stepOriginVetTitle: "Veterinarian in the country of origin",
    stepOriginVetBody: "Schedule with a veterinarian in {country} for the exam and departure health certificate. Only they can issue the US entry paperwork.",
    stepImportTitle: "Confirm US entry rules",
    stepImportBody: "Check the current US pet entry requirements with USDA APHIS and confirm them with the origin veterinarian. Rules vary by country and vaccination history.",
    stepComingGapsTitle: "Rabies vaccine and microchip",
    stepComingGapsBody: "Your pet has a rabies vaccine and/or microchip gap. That can affect US entry — fix it with the origin veterinarian as soon as possible and confirm the required timelines.",
    stepComingRecordsTitle: "Organize your pet's documents",
    stepComingRecordsBody: "Keep the vaccine record, rabies proof, and microchip number handy, with digital copies. You will need them at origin, on the flight, and on arrival.",
    stepArrivalTitle: "After arriving in Orlando",
    stepArrivalBody: "Keep all travel documents. For your first visit here, call Universal Animal Clinic: (407) 354-1595. If your pet ever departs the US or returns, the clinic issues that departure/return paperwork.",

    checkCallTitle: "Appointment by phone",
    checkCallBody: "Appointments and certificates are scheduled by phone only — no walk-ins. Mon–Fri 8:00 AM–5:30 PM, Sat 8:00 AM–12:00 PM.",
    checkRabiesOkTitle: "Rabies up to date",
    checkRabiesOkBody: "Bring proof of vaccination. Confirm its validity covers the full period the destination requires.",
    checkRabiesFlagTitle: "Rabies expired or unknown",
    checkRabiesFlagBody: "Important gap: many destinations require valid rabies vaccination and some count a minimum waiting period after it is given. Fix it now and confirm the destination's rule.",
    checkChipOkTitle: "Microchip in place",
    checkChipOkBody: "Have the microchip number written down and check it scans correctly and is registered with your current details.",
    checkChipFlagTitle: "Microchip missing or unknown",
    checkChipFlagBody: "Several destinations require a microchip — and order matters: in some cases it must be implanted before or on the same day as the rabies vaccine. Confirm before vaccinating.",
    checkAirlineTitle: "Airline confirmed",
    checkAirlineBody: "Pet reservation, carrier meeting the required standard, and the documents the airline asks for.",
    checkCopiesTitle: "Copies of everything",
    checkCopiesBody: "Originals in hand, printed copies in your luggage, and readable photos on your phone.",
    checkPriceTitle: "Certificate price",
    checkPriceBody: "Given by phone only, because it depends on the destination and the documents required.",
    checkOriginTitle: "Documents issued at origin",
    checkOriginBody: "US entry requires paperwork from the country of departure. The Orlando clinic handles departure/return and your pet's care after arrival."
  }
};

const COUNTRIES = ["brazil", "dominican", "venezuela", "colombia", "mexico", "other"];
const LOCALES = { pt: "pt-BR", es: "es", en: "en-US" };
const HTML_LANG = { pt: "pt-BR", es: "es", en: "en" };

/* ------------------------------------------------------------------ */
/* Date helpers (pure, unit-testable)                                 */
/* ------------------------------------------------------------------ */
const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}
function addDays(date, days) {
  const d = startOfDay(date);
  d.setDate(d.getDate() + days);
  return d;
}
function diffDays(from, to) {
  return Math.round((startOfDay(to) - startOfDay(from)) / DAY_MS);
}
/* Parse "YYYY-MM-DD" as a local date (avoids UTC off-by-one). */
function parseDateInput(value) {
  if (!value) return null;
  const parts = String(value).split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

/*
 * Build the structured plan. `today` is injectable for tests.
 * Returns urgency + timeline steps with calculated dates + checklist codes.
 * Text is resolved at render time so language switching re-renders cleanly.
 */
function buildPlan(input, today) {
  const now = startOfDay(today || new Date());
  const travel = startOfDay(input.travelDate);
  const days = diffDays(now, travel);

  let urgency = "ok";
  if (days < 0) urgency = "past";
  else if (days < 10) urgency = "urgent";
  else if (days < 30) urgency = "soon";

  const rabiesGap = input.rabies !== "current";
  const chipGap = input.microchip !== "yes";
  const hasGap = rabiesGap || chipGap;
  const leaving = input.direction !== "coming";

  // A step's target date; if it already passed (but travel hasn't), do it now.
  function stepDate(offset) {
    const target = addDays(travel, offset);
    if (days >= 0 && target < now) return { date: now, now: true };
    return { date: target, now: false };
  }

  const timeline = [];
  if (leaving) {
    timeline.push({ code: "call", when: stepDate(-30), kind: "by" });
    timeline.push({ code: "requirements", when: stepDate(-21), kind: "by" });
    timeline.push(hasGap
      ? { code: "gaps", when: stepDate(-30), kind: "by", flag: true }
      : { code: "records", when: stepDate(-14), kind: "by" });
    timeline.push({ code: "airline", when: stepDate(-14), kind: "by" });
    const examStart = stepDate(-10);
    timeline.push({
      code: "exam",
      kind: "window",
      windowStart: examStart.date,
      windowEnd: addDays(travel, -1),
      windowNow: examStart.now
    });
    timeline.push({ code: "endorsement", when: stepDate(-3), kind: "from" });
    timeline.push({ code: "travelDay", when: { date: travel, now: false }, kind: "travelDay" });
  } else {
    timeline.push({ code: "originVet", when: stepDate(-30), kind: "by" });
    timeline.push({ code: "importRules", when: stepDate(-21), kind: "by" });
    timeline.push(hasGap
      ? { code: "comingGaps", when: stepDate(-30), kind: "by", flag: true }
      : { code: "comingRecords", when: stepDate(-14), kind: "by" });
    timeline.push({ code: "airline", when: stepDate(-14), kind: "by" });
    timeline.push({ code: "travelDay", when: { date: travel, now: false }, kind: "travelDay" });
    timeline.push({ code: "arrival", when: { date: travel, now: false }, kind: "from" });
  }

  const checklist = [];
  if (leaving) checklist.push({ code: "call" });
  else checklist.push({ code: "origin" });
  checklist.push({ code: rabiesGap ? "rabiesFlag" : "rabiesOk", flag: rabiesGap });
  checklist.push({ code: chipGap ? "chipFlag" : "chipOk", flag: chipGap });
  checklist.push({ code: "airline" });
  checklist.push({ code: "copies" });
  if (leaving) checklist.push({ code: "price" });

  return { days, urgency, leaving, rabiesGap, chipGap, timeline, checklist, travelDate: travel };
}

/* ------------------------------------------------------------------ */
/* Rendering (browser only)                                           */
/* ------------------------------------------------------------------ */
const STEP_TEXT = {
  call: ["stepCallTitle", "stepCallBody"],
  requirements: ["stepRequirementsTitle", "stepRequirementsBody"],
  records: ["stepRecordsTitle", "stepRecordsBody"],
  gaps: ["stepGapsTitle", "stepGapsBody"],
  airline: ["stepAirlineTitle", "stepAirlineBody"],
  exam: ["stepExamTitle", "stepExamBody"],
  endorsement: ["stepEndorsementTitle", "stepEndorsementBody"],
  travelDay: ["stepTravelDayTitle", "stepTravelDayBody"],
  originVet: ["stepOriginVetTitle", "stepOriginVetBody"],
  importRules: ["stepImportTitle", "stepImportBody"],
  comingGaps: ["stepComingGapsTitle", "stepComingGapsBody"],
  comingRecords: ["stepComingRecordsTitle", "stepComingRecordsBody"],
  arrival: ["stepArrivalTitle", "stepArrivalBody"]
};
const CHECK_TEXT = {
  call: ["checkCallTitle", "checkCallBody"],
  origin: ["checkOriginTitle", "checkOriginBody"],
  rabiesOk: ["checkRabiesOkTitle", "checkRabiesOkBody"],
  rabiesFlag: ["checkRabiesFlagTitle", "checkRabiesFlagBody"],
  chipOk: ["checkChipOkTitle", "checkChipOkBody"],
  chipFlag: ["checkChipFlagTitle", "checkChipFlagBody"],
  airline: ["checkAirlineTitle", "checkAirlineBody"],
  copies: ["checkCopiesTitle", "checkCopiesBody"],
  price: ["checkPriceTitle", "checkPriceBody"]
};

const ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 12.5l2.6 2.6L16 9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2.5 20h19z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 10v4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.3" fill="currentColor"/></svg>';

if (typeof document !== "undefined") {
  let lang = "pt";
  try {
    const saved = window.localStorage.getItem("uac-lang");
    if (saved && I18N[saved]) lang = saved;
  } catch (e) { /* storage unavailable — default PT */ }

  let lastInput = null;

  const t = (key, vars) => {
    let text = (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        text = text.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return text;
  };
  const fmtDate = (date) =>
    new Intl.DateTimeFormat(LOCALES[lang], { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(date);

  function applyLanguage() {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    // Country options are rebuilt so names follow the language.
    const countrySelect = document.getElementById("country");
    const current = countrySelect.value || "brazil";
    countrySelect.innerHTML = COUNTRIES
      .map((c) => '<option value="' + c + '">' + t("country_" + c) + "</option>")
      .join("");
    countrySelect.value = COUNTRIES.includes(current) ? current : "brazil";
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    if (lastInput) renderResult(lastInput);
  }

  function whenLabel(step) {
    if (step.kind === "window") {
      return t("whenWindow", { start: fmtDate(step.windowStart), end: fmtDate(step.windowEnd) });
    }
    if (step.when.now) return t("whenNow", { date: fmtDate(step.when.date) });
    if (step.kind === "by") return t("whenBy", { date: fmtDate(step.when.date) });
    if (step.kind === "from") return t("whenFrom", { date: fmtDate(step.when.date) });
    return t("whenTravelDay", { date: fmtDate(step.when.date) });
  }

  function renderResult(input) {
    const plan = buildPlan(input, new Date());
    const country = t("country_" + input.country);
    const pet = t(input.pet === "cat" ? "petCatLower" : "petDogLower");
    const vars = { country, pet, date: fmtDate(plan.travelDate), days: plan.days };

    let bannerClass, bannerTitle, bannerBody, summary;
    if (plan.urgency === "past") {
      bannerClass = "status-urgent";
      bannerTitle = t("statusPastTitle");
      bannerBody = t("statusPastBody");
      summary = t("summaryPast", vars);
    } else {
      summary = t(plan.leaving ? "summaryLeaving" : "summaryComing", vars);
      if (!plan.leaving) {
        // Coming to the US: the origin-paperwork message leads, urgency follows.
        bannerClass = plan.urgency === "urgent" ? "status-urgent" : "status-info";
        bannerTitle = t("statusComingTitle");
        bannerBody = t("statusComingBody");
        if (plan.urgency === "urgent") bannerBody += " " + t("statusUrgentBody");
        else if (plan.urgency === "soon") bannerBody += " " + t("statusSoonBody");
      } else if (plan.urgency === "urgent") {
        bannerClass = "status-urgent";
        bannerTitle = t("statusUrgentTitle");
        bannerBody = t("statusUrgentBody");
      } else if (plan.urgency === "soon") {
        bannerClass = "status-soon";
        bannerTitle = t("statusSoonTitle");
        bannerBody = t("statusSoonBody");
      } else {
        bannerClass = "status-ok";
        bannerTitle = t("statusOkTitle");
        bannerBody = t("statusOkBody");
      }
    }

    const timelineHtml = plan.timeline.map((step, i) => {
      const [titleKey, bodyKey] = STEP_TEXT[step.code];
      return '<li class="' + (step.flag ? "flag" : "") + '">' +
        '<span class="dot" aria-hidden="true">' + (i + 1) + "</span>" +
        '<span class="when">' + whenLabel(step) + "</span>" +
        "<h4>" + t(titleKey, vars) + "</h4>" +
        "<p>" + t(bodyKey, vars) + "</p></li>";
    }).join("");

    const checklistHtml = plan.checklist.map((item) => {
      const [titleKey, bodyKey] = CHECK_TEXT[item.code];
      return '<li class="' + (item.flag ? "flag" : "") + '">' +
        (item.flag ? ICON_FLAG : ICON_CHECK) +
        "<div><strong>" + t(titleKey, vars) + "</strong><span>" + t(bodyKey, vars) + "</span></div></li>";
    }).join("");

    document.getElementById("result-content").innerHTML =
      "<h2>" + t("resultTitle") + "</h2>" +
      '<p class="summary">' + summary + "</p>" +
      '<div class="status-banner ' + bannerClass + '"><strong>' + bannerTitle + "</strong><p>" + bannerBody + "</p></div>" +
      "<h3>" + t("timelineTitle") + '</h3><ol class="timeline">' + timelineHtml + "</ol>" +
      "<h3>" + t("checklistTitle") + '</h3><ul class="checklist">' + checklistHtml + "</ul>";

    const result = document.getElementById("result");
    result.hidden = false;
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      try { window.localStorage.setItem("uac-lang", lang); } catch (e) { /* ignore */ }
      applyLanguage();
    });
  });

  document.getElementById("travel-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const dateValue = document.getElementById("travel-date").value;
    const travelDate = parseDateInput(dateValue);
    const error = document.getElementById("date-error");
    if (!travelDate) {
      error.textContent = t("dateError");
      error.hidden = false;
      document.getElementById("travel-date").focus();
      return;
    }
    error.hidden = true;
    lastInput = {
      direction: form.querySelector('input[name="direction"]:checked').value,
      country: document.getElementById("country").value,
      pet: form.querySelector('input[name="pet"]:checked').value,
      travelDate,
      rabies: document.getElementById("rabies").value,
      microchip: document.getElementById("microchip").value
    };
    renderResult(lastInput);
    document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("print-btn").addEventListener("click", () => window.print());

  applyLanguage();
}

/* Exported for node-based tests; harmless in the browser. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { I18N, COUNTRIES, buildPlan, addDays, diffDays, parseDateInput };
}
