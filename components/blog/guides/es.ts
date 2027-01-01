import { HERD_IMAGE } from "@/components/blog/GuidePage";
import { AID_HIJRI_YEAR, AID_YEAR, PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import { eidDates, SRC, SUNSETS, UPDATED } from "./shared";
import type { Guide, Landing } from "./types";

const ABROAD =
  "Los sabios discrepan sobre hacer el sacrificio en otro país: unos lo aceptan, sobre todo donde hay más necesidad, y otros aconsejan sacrificar donde uno vive. En caso de duda, consulte a su imán.";

export function landing(): Landing {
  const d = eidDates("es-ES");
  return {
    title: `Sacrificio del Eid al-Adha ${AID_YEAR} en línea`,
    description: `Encargue su sacrificio del Eid al-Adha ${AID_YEAR} en Madagascar: ${PRICE_AMOUNT} € todo incluido, vídeo con su nombre y carne para familias necesitadas.`,
    h1: [`Eid al-Adha ${AID_YEAR}:`, "su sacrificio, hecho en su nombre"],
    intro: `¿Vive en Francia y no puede hacer el sacrificio usted mismo? Lo encargamos por usted en Madagascar. Recibe un vídeo con su nombre y la carne se reparte entre familias necesitadas. El Eid está previsto para el **${d.eidLong}**, fecha por confirmar.`,
    points: [
      { title: "Un sacrificio en su nombre", text: "Lo realiza un jeque cualificado según la Sunna, que pronuncia el nombre que usted nos ha dado." },
      { title: "Un vídeo como prueba", text: "Grabamos cada sacrificio por separado y le enviamos el vídeo por correo electrónico. Intentamos que sea el día del Eid y, como muy tarde, en los tres días siguientes." },
      { title: "Carne para familias necesitadas", text: "Toda la carne se reparte en Madagascar. Usted no recibe carne." },
      { title: `Un solo precio: ${PRICE_AMOUNT} €`, text: "Incluye el cordero, el sacrificio, el vídeo y el reparto. Se paga con tarjeta a través de Stripe." },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: `¿Cuándo es el Eid al-Adha ${AID_YEAR}?`, a: `Está previsto para el ${d.eidLong} (10 de Dhul Hiyya de ${AID_HIJRI_YEAR}). La fecha se confirmará unos diez días antes y puede variar un día.` },
      { q: "¿Puedo encargar mi sacrificio a otra persona?", a: `Sí, las cuatro escuelas suníes permiten delegarlo. ${ABROAD}` },
      { q: "¿Puedo cancelar?", a: "Sí. Le devolvemos todo el importe mientras el sacrificio no se haya realizado." },
      { q: "¿La página de pedido está en español?", a: "Todavía no. La página de pedido y nuestros correos están en francés." },
    ],
    blogTitle: "Guías del Eid al-Adha",
    blogDescription: "Fechas, precios en Francia, el día de Arafah y cómo delegar su sacrificio. Páginas breves y con fuentes.",
  };
}

export function guides(): Guide[] {
  const d = eidDates("es-ES");
  const countdown = d.daysLeft > 1 ? [`**Faltan ${d.daysLeft} días** para el Eid ${AID_YEAR}.`] : [];
  return [
    {
      slug: "date-aid-al-adha",
      title: `Fecha del Eid al-Adha ${AID_YEAR}: ${d.eid}`,
      description: `El Eid al-Adha ${AID_YEAR} (Fiesta del Cordero) está previsto para el ${d.eidLong}, por confirmar. Día de Arafah, días del sacrificio y cuenta atrás.`,
      breadcrumb: "Fecha del Eid al-Adha",
      category: "Fechas",
      h1: [`Eid al-Adha ${AID_YEAR}: previsto para el`, d.eidLong],
      brief: [
        `**Eid al-Adha: ${d.eid}**, por confirmar. También podría ser el ${d.alt}.`,
        `**Día de Arafah: ${d.arafah}**, la víspera.`,
        ...countdown,
      ],
      sections: [
        {
          id: "calendario",
          h2: `Calendario del Eid ${AID_YEAR}`,
          blocks: [
            {
              table: {
                head: ["Fecha prevista", `Día (año ${AID_HIJRI_YEAR})`],
                rows: [
                  [d.day(-9), "1 de Dhul Hiyya, inicio del mes"],
                  [d.arafah, "9 de Dhul Hiyya, día de Arafah"],
                  [d.eid, "10 de Dhul Hiyya, Eid al-Adha: oración y después sacrificio"],
                  [d.day(1), "11 de Dhul Hiyya, 1.er día de tashriq"],
                  [d.day(2), "12 de Dhul Hiyya, 2.º día de tashriq"],
                  [d.day(3), "13 de Dhul Hiyya, 3.er día de tashriq"],
                ],
              },
            },
            "Según la escuela shafií, se puede sacrificar hasta el 13 de Dhul Hiyya. Las escuelas hanafí, malikí y hanbalí terminan un día antes, el 12.",
          ],
        },
        {
          id: "confirmada",
          h2: "¿Está confirmada la fecha?",
          blocks: [
            `Todavía no. Esta fecha procede del calendario oficial saudí, calculado de antemano ([calendario Umm al-Qura, Universidad de Utrecht](${SRC.ummAlQura})). La fecha definitiva depende del inicio del mes de Dhul Hiyya. Si empieza un día más tarde, el Eid pasa al ${d.alt}.`,
            `En Francia, el Consejo Francés del Culto Musulmán ha seguido hasta ahora el anuncio saudí para esta fiesta ([Oumma, en francés](${SRC.cfcm})). En 2026, la Gran Mezquita de París anunció la fecha el 18 de mayo, para el 27 de mayo ([ObservAlgérie, en francés](${SRC.gmp2026})).`,
          ],
        },
        "booking",
        {
          id: "proximas",
          h2: "Próximas fechas del Eid al-Adha",
          blocks: [
            { table: { head: ["Año", "Fecha"], rows: [["2026", "miércoles 27 de mayo (celebrado)"], ["2027", "domingo 16 de mayo (previsto)"], ["2028", "viernes 5 de mayo (previsto)"], ["2029", "martes 24 de abril (previsto)"], ["2030", "sábado 13 de abril (previsto)"]] } },
            `Las fechas previstas proceden del [calendario Umm al-Qura](${SRC.ummAlQura}) y pueden variar un día.`,
          ],
        },
      ],
      faq: [
        { q: `¿Cuándo es el Eid al-Adha ${AID_YEAR}?`, a: `Está previsto para el ${d.eidLong}. Podría pasar al ${d.alt}. La fecha se confirma unos diez días antes.` },
        { q: "¿Eid al-Adha y Fiesta del Cordero son lo mismo?", a: "Sí. Fiesta del Cordero es el nombre habitual en España. En árabe, Eid al-Adha significa fiesta del sacrificio." },
        { q: "¿Por qué cambia la fecha cada año?", a: "El Eid cae el 10 de Dhul Hiyya. El calendario islámico sigue la luna y tiene entre 10 y 12 días menos que el año solar, por eso la fiesta se adelanta cada año." },
        { q: "¿A qué hora es la oración del Eid?", a: "Por la mañana, después de la salida del sol y antes del mediodía. Cada mezquita fija su hora: consulte la suya unos días antes. El sacrificio se hace después de la oración." },
      ],
      publishedIso: "2026-03-15",
      updatedIso: UPDATED,
    },
    {
      slug: "jour-arafat",
      title: `Día de Arafah ${AID_YEAR}: ${d.arafah}, día de ayuno`,
      description: `El día de Arafah ${AID_YEAR} está previsto para el ${d.arafahLong}, víspera del Eid al-Adha. Quién ayuna, puesta de sol en Francia y qué invocar.`,
      breadcrumb: "Día de Arafah",
      category: "Guía religiosa",
      h1: [`Día de Arafah ${AID_YEAR}: previsto para el`, d.arafahLong],
      brief: [
        `**Arafah: ${d.arafah}**, por confirmar, víspera del Eid al-Adha.`,
        "**Se recomienda ayunar** a quienes no están en la peregrinación, del alba a la puesta de sol.",
        "**Después no se ayuna**: ni el día del Eid ni los tres días siguientes.",
      ],
      sections: [
        {
          id: "fecha",
          h2: "¿Qué fecha hay que seguir?",
          blocks: [
            `El día de Arafah es el 9 de Dhul Hiyya, cuando los peregrinos se reúnen en Arafat, cerca de La Meca. El calendario saudí sitúa el Eid el ${d.eid}, así que Arafah cae el ${d.arafah} ([calendario Umm al-Qura](${SRC.ummAlQura})).`,
            "La fecha se confirmará unos diez días antes. Consulte a su mezquita antes de organizar su ayuno.",
          ],
        },
        {
          id: "ayuno",
          h2: "El ayuno del día de Arafah",
          blocks: [
            { quote: "El Profeta ﷺ dijo que esperaba que el ayuno del día de Arafah expiara los pecados del año pasado y los del año siguiente.", source: "Transmitido por Muslim (n.º 1162), de Abu Qatada" },
            "Sigue las reglas de cualquier ayuno: ni comida, ni bebida, ni relaciones desde el alba (Fajr) hasta la puesta de sol (Maghrib). Puesta de sol el 15 de mayo, calculada con pocos minutos de margen:",
            { table: { head: ["Ciudad", "Puesta de sol"], rows: Object.entries(SUNSETS) } },
            "La hora del alba varía según el método de cálculo. Siga el horario de su mezquita.",
          ],
        },
        {
          id: "invocaciones",
          h2: "Qué decir y qué hacer ese día",
          blocks: [
            { quote: "La mejor invocación es la del día de Arafah. El hadiz cita después estas palabras: La ilaha illa Allah, wahdahu la sharika lah, lahu-l-mulk wa lahu-l-hamd, wa huwa 'ala kulli shay'in qadir.", source: "Transmitido por Tirmidhi (n.º 3585)" },
            { ul: ["Invocar a Allah por uno mismo y por los suyos, sobre todo al final del día.", "Pedir perdón, leer el Corán, dar limosna.", "Si no puede ayunar (enfermedad, viaje, menstruación, lactancia), todo esto sigue a su alcance."] },
          ],
        },
        "booking",
      ],
      faq: [
        { q: `¿Qué día se ayuna por Arafah en ${AID_YEAR}?`, a: `El ${d.arafahLong}, si el Eid se confirma para el ${d.eid}. Arafah es siempre la víspera del Eid: si el Eid cambia un día, el ayuno también.` },
        { q: "¿Es obligatorio?", a: "No. Está muy recomendado para quienes no están en la peregrinación. No hacerlo no es pecado." },
        { q: "¿Se puede ayunar Arafah si cae en sábado?", a: "Para la mayoría de los sabios, sí: se ayuna por ser Arafah, no por ser sábado. Algunos aconsejan añadir la víspera. En caso de duda, consulte a su imán." },
        { q: "¿Hay que ayunar también los días anteriores?", a: "No. Ayunar los primeros días de Dhul Hiyya está recomendado, pero puede ayunar solo el día de Arafah." },
      ],
      publishedIso: "2026-05-24",
      updatedIso: UPDATED,
    },
    {
      slug: "tabaski",
      title: `Tabaski ${AID_YEAR}: ${d.eid}, por confirmar`,
      description: `La Tabaski ${AID_YEAR} está prevista para el ${d.eidLong}. Por qué la fecha puede variar entre Francia y Senegal, y cómo sacrificar desde Francia.`,
      breadcrumb: "Tabaski",
      category: "Fechas",
      h1: [`Tabaski ${AID_YEAR}: prevista para el`, d.eidLong],
      brief: [
        `**Tabaski: ${d.eid}**, por confirmar. También podría ser el ${d.alt}.`,
        `**Día de Arafah: ${d.arafah}**, la víspera.`,
        "La fecha puede variar un día entre Francia y su país de origen.",
      ],
      sections: [
        {
          id: "paises",
          h2: "¿Por qué cambia la fecha según el país?",
          blocks: [
            "Tabaski es el nombre del Eid al-Adha en África Occidental, el 10 de Dhul Hiyya. Unos países siguen el anuncio saudí y otros esperan a ver la luna creciente en su territorio. En 2026 fue así:",
            {
              table: {
                head: ["País", "Tabaski 2026"],
                rows: [
                  ["Francia", `27 de mayo ([Gran Mezquita de París](${SRC.gmp2026}))`],
                  ["Costa de Marfil", `27 de mayo ([Fraternité Matin](${SRC.coteIvoire}))`],
                  ["Senegal", `28 de mayo para la comisión nacional ([Le Soleil](${SRC.senegal28})), 27 de mayo para la Coordinación de Musulmanes ([Seneweb](${SRC.senegal27}))`],
                ],
              },
            },
            `Para ${AID_YEAR}, cada país confirmará su fecha unos diez días antes.`,
          ],
        },
        {
          id: "francia",
          h2: "Celebrar la Tabaski desde Francia",
          blocks: [
            "Si no viaja a su país, tiene tres opciones:",
            {
              ul: [
                "**Enviar dinero a un familiar**, que compra el cordero y lo sacrifica en su nombre. Su familia aprovecha la carne.",
                "**Acudir a un matadero autorizado en Francia.** Usted se queda con la carne. Sacrificar en casa está prohibido.",
                `**Recurrir a un servicio.** Con Qurbaniya, el sacrificio se hace en su nombre en Madagascar y la carne se reparte allí. Recibe un vídeo con su nombre, por ${PRICE_AMOUNT} €.`,
              ],
            },
          ],
        },
        "booking",
      ],
      faq: [
        { q: `¿Cuándo es la Tabaski ${AID_YEAR}?`, a: `Está prevista para el ${d.eidLong}, según la luna. También podría ser el ${d.alt}.` },
        { q: "¿Tabaski y Eid al-Adha son lo mismo?", a: "Sí. Tabaski es el nombre habitual en África Occidental, por ejemplo en Senegal, Malí, Costa de Marfil y Guinea." },
        { q: "¿Qurbaniya sacrifica en Senegal o en Malí?", a: "No. Nuestros sacrificios se hacen en Madagascar y la carne se reparte allí entre familias necesitadas." },
        { q: "¿Puedo encargar mi sacrificio a otra persona?", a: `Sí, las cuatro escuelas suníes lo permiten. ${ABROAD}` },
      ],
      publishedIso: "2026-05-11",
      updatedIso: UPDATED,
    },
    {
      slug: "prix-mouton-aid",
      title: `Precio del cordero en Francia para el Eid ${AID_YEAR}`,
      description: `¿Cuánto cuesta un cordero en Francia? De 250 a 400 € el animal entero en el Eid 2026, precio por kilo y qué comprobar antes de comparar.`,
      breadcrumb: "Precio del cordero en Francia",
      category: "Precios",
      h1: ["Precio del cordero en Francia:", `cuánto prever para el Eid ${AID_YEAR}`],
      brief: [
        "**Animal entero en Francia: de 250 a 400 €** en el Eid 2026, según los precios que encontramos.",
        "**Por kilo: 9,80 €** de canal en el matadero en noviembre de 2026, y 16 € en una carnicería en mayo.",
        `**Sacrificio delegado en Madagascar: ${PRICE_AMOUNT} €** con Qurbaniya. La carne se reparte allí.`,
      ],
      sections: [
        {
          id: "precios",
          h2: "Precios del Eid 2026",
          blocks: [
            "No existe un precio oficial. Estos son precios anunciados o citados por vendedores en Francia:",
            {
              table: {
                head: ["Animal", "Vendedor", "Precio"],
                rows: [
                  ["Cordero entero", `Carnicería, Clermont-Ferrand ([France 3](${SRC.france3}))`, "250 €"],
                  ["Oveja entera", `Carnicería, Clermont-Ferrand ([France 3](${SRC.france3}))`, "350 €"],
                  ["Cordero entero, unos 25 kg", `Carnicería, Gerzat ([France 3](${SRC.france3}))`, "unos 400 €"],
                  ["Cordero del Eid", `Matadero halal, en línea ([Abattoir-halal.com](${SRC.abattoir}))`, "de 360 a 390 €"],
                  ["Cordero del Eid", `Granja, Mitry-Mory ([La ferme des 3 frères](${SRC.ferme}))`, "de 360 a 400 €"],
                ],
              },
            },
            "Es una orientación, no una media nacional. El peso, el sacrificio y el despiece no siempre se indican: pregúntelo antes de comparar.",
          ],
        },
        {
          id: "vivo",
          h2: "Comprar un cordero vivo",
          blocks: [
            `La canal representa entre el 45 y el 50 % del peso vivo. Un cordero de 45 kg da de 20 a 22 kg, es decir, unos 195 a 220 € al precio de matadero de noviembre de 2026 ([Interbev](${SRC.interbev})). A eso se suman el margen del vendedor, el transporte y el sacrificio.`,
            `En Francia no se puede sacrificar en casa. Hacerlo fuera de un matadero autorizado puede suponer 6 meses de prisión y 15 000 € de multa ([Prefectura de Mayenne](${SRC.mayenne})). El ministerio publica la lista de mataderos temporales autorizados para el Eid ([Ministerio de Agricultura](${SRC.ministere})).`,
          ],
        },
        "booking",
        {
          id: "comparar",
          h2: "Qué preguntar antes de elegir",
          blocks: [
            {
              ul: [
                "**Carnicería halal**: ¿el animal se sacrifica en su nombre, qué día, y está incluido el despiece?",
                "**Granja o matadero**: ¿está autorizado, cuándo se recoge la carne y qué incluye el precio?",
                "**Sacrificio en el extranjero**: ¿qué prueba recibe y a quién se da la carne? Usted no la recibirá.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: `¿Cuánto costará un cordero para el Eid ${AID_YEAR}?`, a: `Los dos primeros vendedores que encontramos en enero de 2027 anuncian entre 280 y 420 € por animal, a veces con el sacrificio aparte. Otra referencia es el precio en matadero: 9,80 € por kilo en noviembre de 2026, un 7 % más que un año antes.` },
        { q: "¿Por qué cuesta menos un sacrificio delegado?", a: `El animal se cría y se sacrifica en Madagascar, y la carne se reparte allí. Los ${PRICE_AMOUNT} € incluyen el cordero, el sacrificio, el vídeo y el reparto.` },
        { q: "¿Puedo sacrificar en casa en Francia?", a: "No. Hay que acudir a un matadero autorizado." },
      ],
      publishedIso: "2026-03-05",
      updatedIso: UPDATED,
    },
    {
      slug: "sacrifice-aid-en-ligne-comment-ca-marche",
      title: "Qurbani en línea: cómo funciona, paso a paso",
      description: `Cómo encargar su sacrificio del Eid: pasos, vídeo como prueba, precio (${PRICE_AMOUNT} €), cancelación y qué dicen los sabios.`,
      breadcrumb: "Qurbani en línea",
      category: "Guía práctica",
      h1: ["Qurbani en línea:", "cómo funciona"],
      brief: [
        "Hace el pedido en línea e indica el nombre para el sacrificio.",
        "Un jeque hace el sacrificio en Madagascar y la carne se reparte entre familias necesitadas.",
        `Recibe por correo electrónico un vídeo con su nombre. Precio: **${PRICE_AMOUNT} €, todo incluido**.`,
      ],
      sections: [
        {
          id: "pasos",
          h2: "Los cuatro pasos",
          blocks: [
            {
              ul: [
                "**Usted hace el pedido.** Indica el nombre para el sacrificio y paga con tarjeta. La página de pedido está en francés.",
                "**Reservamos un cordero** que cumple las condiciones del sacrificio.",
                "**Se hace el sacrificio** después de la oración del Eid. Lo realiza un jeque cualificado, que pronuncia el nombre indicado.",
                "**Recibe su vídeo** por correo electrónico. Intentamos que sea el día del Eid y, como muy tarde, en los tres días siguientes.",
              ],
            },
          ],
        },
        {
          id: "comprobar",
          h2: "7 preguntas antes de pagar",
          blocks: [
            "Hágalas a cualquier servicio, también al nuestro. Una respuesta vaga es una buena razón para no pagar.",
            {
              ul: [
                "**¿Quién cobra su dinero?** Busque el nombre de la empresa y compruébelo en el registro oficial. Nosotros somos una empresa francesa.",
                "**¿En qué país se hace el sacrificio?** Debe estar escrito antes del pago. El nuestro se hace en Madagascar.",
                "**¿Qué edad tiene el animal?** La edad mínima depende de la escuela que usted siga. Todos nuestros corderos tienen más de un año.",
                "**¿Se graba el sacrificio a su nombre?** Un vídeo de grupo no muestra su cordero. Nosotros grabamos cada sacrificio por separado.",
                "**¿El vídeo está incluido en el precio?** Algunos servicios lo cobran aparte. Con nosotros está incluido.",
                "**¿Qué pasa si cancela?** Busque la norma por escrito. Con nosotros recupera todo el importe mientras el sacrificio no se haya realizado.",
                `**¿Qué pasa si no llega el vídeo?** Pida una fecha límite. Con nosotros, si no hay vídeo ${VIDEO_GUARANTEE_DAYS} días después del Eid, le devolvemos todo el importe.`,
              ],
            },
          ],
        },
        {
          id: "valido",
          h2: "¿Es válido delegar el sacrificio?",
          blocks: [
            "Sí, las cuatro escuelas suníes permiten encargarlo a otra persona (tawkil). En su peregrinación de despedida, el Profeta ﷺ encargó a Alí que terminara los sacrificios que él había empezado.",
            ABROAD,
          ],
        },
        "booking",
        {
          id: "condiciones",
          h2: "Las condiciones del sacrificio",
          blocks: [
            {
              ul: [
                "El animal tiene la edad exigida y ningún defecto visible.",
                "El sacrificio se hace después de la oración del Eid, dentro de los días permitidos.",
                "Se pronuncia el nombre de Allah en el momento del sacrificio.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: "¿Puedo hacer el pedido para otra persona?", a: "Sí. Usted elige el nombre al hacer el pedido y el sacrificio se hace en nombre de esa persona." },
        { q: "¿Puedo cancelar?", a: "Sí. Le devolvemos todo el importe mientras el sacrificio no se haya realizado." },
        { q: "¿Recibo carne?", a: "No. Toda se reparte entre familias necesitadas en Madagascar." },
        { q: "¿Por qué el cordero del vídeo parece una cabra?", a: "Las ovejas locales de Madagascar tienen el pelo muy corto y sin lana, por eso pueden parecer cabras. Son ovejas." },
      ],
      publishedIso: "2026-03-10",
      image: {
        ...HERD_IMAGE,
        alt: "Rebaño de ovejas de pelo corto, marrones, negras y blancas, en Madagascar",
        caption: "Nuestras ovejas en Madagascar antes del Eid 2026. Tienen el pelo corto y no tienen lana.",
      },
      updatedIso: "2027-01-01",
    },
  ];
}
