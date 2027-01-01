import { AID_YEAR, MAX_QUANTITY_PER_ORDER, PRICE_AMOUNT } from "@/lib/constants";
import { FIQH_SOURCES as S } from "@/lib/fiqh-sources";
import { blogArticlePath } from "@/lib/i18n";
import { eidDates, EID_SUNRISES, fatwa as fatwaIn, RAMADAN_SUNSETS, ramadanDates, SRC } from "../shared";
import type { Guide } from "../types";

const fatwa = (id: number) => fatwaIn("es", id);
const to = (slug: string) => blogArticlePath(slug, "es");
const DATE = "2027-01-01";

/** Mêmes faits que more/fr.ts et que les guides religieux de app/(fr)/blog. */
export function guides(): Guide[] {
  const d = eidDates("es-ES");
  const r = ramadanDates("es-ES");
  return [
    {
      slug: "date-ramadan",
      title: `Ramadán ${AID_YEAR} en Francia: cuándo empieza y Eid al-Fitr`,
      description: `En Francia, el Ramadán ${AID_YEAR} empieza el ${r.start()} y el Eid al-Fitr es el ${r.fitr()}, según el CFCM. Calendario, puesta de sol y noche 27.`,
      breadcrumb: `Ramadán ${AID_YEAR}`,
      category: "Fechas",
      h1: [`Ramadán ${AID_YEAR} en Francia:`, `del ${r.start(0, "short")} al ${r.fitr(-1, "short")}`],
      brief: [
        `**Primer día de ayuno: ${r.start()}**, según el anuncio del Consejo Francés del Culto Musulmán (CFCM).`,
        `**Eid al-Fitr: ${r.fitr()}**, después de ${r.length} días de ayuno.`,
        "**Su mezquita puede seguir otro método**: consúltela.",
      ],
      sections: [
        {
          id: "calendario",
          h2: `Calendario del Ramadán ${AID_YEAR}`,
          blocks: [
            {
              table: {
                head: ["Fecha", "Qué ocurre"],
                rows: [
                  [`${r.start(-1)}, al anochecer`, "Empieza el mes con la puesta de sol, primeras oraciones de tarawih"],
                  [r.start(), "Primer día de ayuno"],
                  [`${r.start(25)}, al anochecer`, "Noche 27 de Ramadán"],
                  [r.fitr(-1), "Último día de ayuno"],
                  [r.fitr(), "Eid al-Fitr, fiesta del fin del ayuno"],
                ],
              },
            },
            "En el islam, el día empieza con la puesta de sol. Por eso la noche 27 es la que precede al día 27.",
          ],
        },
        {
          id: "definitivas",
          h2: "¿Son definitivas estas fechas?",
          blocks: [
            `El CFCM las anunció el 16 de diciembre de 2026, a partir del cálculo astronómico ([SaphirNews, en francés](${SRC.ramadanCfcm})). El calendario saudí, también calculado de antemano, da los mismos días ([calendario Umm al-Qura](${SRC.ummAlQura})).`,
            "Otras mezquitas y otros países esperan a ver la luna creciente la noche anterior. Por eso todavía puede haber un día de diferencia, según la opinión que usted siga.",
          ],
        },
        {
          id: "horarios",
          h2: "¿A qué hora se rompe el ayuno?",
          blocks: [
            "El ayuno se rompe con la puesta de sol (Maghrib). Esta es la hora del primer y del último día, calculada con pocos minutos de margen:",
            { table: { head: ["Ciudad", r.start(0, "short"), r.fitr(-1, "short")], rows: RAMADAN_SUNSETS } },
            "La hora del alba (Fajr), cuando empieza el ayuno, varía según el método de cálculo. Siga el horario de su mezquita.",
          ],
        },
        {
          id: "zakat",
          h2: "El zakat al-fitr, antes de la oración del Eid",
          blocks: [
            `Esta limosna de fin de Ramadán se entrega antes de la oración del Eid al-Fitr. Puede darla uno o dos días antes (${fatwa(49014)}). Su mezquita anuncia el importe cada año.`,
          ],
        },
        {
          id: "adha",
          h2: "¿Y el Eid al-Adha?",
          blocks: [
            `La fiesta del sacrificio llega algo más de dos meses después. Está prevista para el **${d.eidLong}**. Consulte [el calendario del Eid al-Adha](${to("date-aid-al-adha")}).`,
          ],
        },
        "booking",
        {
          id: "proximas",
          h2: "Próximas fechas de Ramadán",
          blocks: [
            {
              table: {
                head: ["Año", "Inicio del ayuno", "Eid al-Fitr"],
                rows: [
                  ["2027", "lunes 8 de febrero", "martes 9 de marzo"],
                  ["2028", "viernes 28 de enero", "sábado 26 de febrero"],
                  ["2029", "martes 16 de enero", "miércoles 14 de febrero"],
                ],
              },
            },
            `Las fechas de 2028 y 2029 son previsiones del [calendario Umm al-Qura](${SRC.ummAlQura}) y pueden variar un día.`,
          ],
        },
      ],
      faq: [
        { q: `¿Cuándo empieza el Ramadán ${AID_YEAR} en Francia?`, a: `El ${r.start(0, "long")}, según el CFCM. Las oraciones de tarawih empiezan la noche anterior.` },
        { q: `¿Cuándo es el Eid al-Fitr ${AID_YEAR}?`, a: `El ${r.fitr(0, "long")}, según el CFCM. Una mezquita que espere a ver la luna creciente puede celebrarlo un día más tarde.` },
        { q: "¿El Eid al-Fitr es festivo en Francia?", a: "No. Si usted trabaja o su hijo tiene clase, pida permiso con antelación." },
        { q: "¿Qué diferencia hay entre el Eid al-Fitr y el Eid al-Adha?", a: "El Eid al-Fitr marca el final de Ramadán. El Eid al-Adha, o Fiesta del Cordero, es la fiesta del sacrificio: es entonces cuando se sacrifica un cordero." },
      ],
      related: ["date-aid-al-adha", "premiers-jours-dhoul-hijja", "jour-arafat", "un-mouton-par-famille"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "premiers-jours-dhoul-hijja",
      title: `Primeros 10 días de Dhul Hiyya ${AID_YEAR}: fechas y ayuno`,
      description: `Los diez primeros días de Dhul Hiyya ${AID_YEAR} están previstos del ${d.day(-9)} al ${d.eid}. Ayuno, takbir, día de Arafah y hadices.`,
      breadcrumb: "Diez primeros días de Dhul Hiyya",
      category: "Guía religiosa",
      h1: ["Los diez primeros días de Dhul Hiyya:", "fechas y buenas obras"],
      brief: [
        `**Del ${d.day(-9)} al ${d.eid}**, por confirmar.`,
        "**Se recomienda ayunar los nueve primeros días**, sobre todo el 9, día de Arafah.",
        "**El décimo día es el Eid**: ese día no se ayuna.",
      ],
      sections: [
        {
          id: "fechas",
          h2: `Las fechas en ${AID_YEAR}`,
          blocks: [
            {
              table: {
                head: ["Fecha prevista", "Día"],
                rows: [
                  [`${d.day(-10)}, al anochecer`, "Empieza el mes, con la puesta de sol"],
                  [d.day(-9), "1 de Dhul Hiyya"],
                  [d.day(-2), "8 de Dhul Hiyya, empiezan los ritos de la peregrinación (Hajj)"],
                  [d.arafah, "9 de Dhul Hiyya, día de Arafah"],
                  [d.eid, "10 de Dhul Hiyya, Eid al-Adha"],
                ],
              },
            },
            "El inicio del mes se anuncia unos diez días antes del Eid. Si cambia un día, todas estas fechas cambian también.",
          ],
        },
        {
          id: "merito",
          h2: "Por qué son días especiales",
          blocks: [
            { quote: "El Profeta ﷺ enseñó que no hay días en los que las buenas obras sean más amadas por Allah que en estos diez días.", source: "Bujari (n.º 969), de Ibn Abbas" },
            `¿Son mejores que el final de Ramadán? Una respuesta frecuente es que estos diez días son los mejores días, y que las diez últimas noches de Ramadán son las mejores noches, porque entre ellas está la Noche del Decreto (${fatwa(49042)}).`,
          ],
        },
        {
          id: "ayuno",
          h2: "¿Hay que ayunar los nueve días?",
          blocks: [
            `Es recomendable, no obligatorio (${fatwa(41633)}). Si solo puede ayunar uno, elija [el día de Arafah](${to("jour-arafat")}).`,
            `Quizá lea que cada uno de estos días de ayuno equivale a un año de ayuno. Los especialistas consideran débil ese hadiz (${fatwa(145046)}).`,
          ],
        },
        {
          id: "obras",
          h2: "Qué hacer durante estos diez días",
          blocks: [
            {
              ul: [
                "**El takbir**, en cualquier momento: Allahu akbar, Allahu akbar, la ilaha illa Allah, Allahu akbar, Allahu akbar, wa lillahi-l-hamd. Existen otras fórmulas.",
                "**Las buenas obras**: rezar, leer el Corán, dar limosna, hacer invocaciones, cuidar los lazos familiares.",
                "**El arrepentimiento**, para empezar bien estos días.",
                `**El pelo y las uñas**: si va a ofrecer un sacrificio, lea [qué cambia para usted](${to("cheveux-ongles-aid")}).`,
              ],
            },
            `Desde el alba del día de Arafah, el takbir se dice también después de cada oración obligatoria, hasta la puesta de sol del día 13 (${fatwa(36627)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: `¿Cuándo empieza Dhul Hiyya en ${AID_YEAR}?`, a: `El ${d.day(-9)}, por confirmar. El mes empieza la víspera, con la puesta de sol.` },
        { q: "¿Puedo ayunar solo algunos días?", a: "Sí. Este ayuno es recomendable, no obligatorio: ayune los días que pueda." },
        { q: "¿Por qué se habla de diez días si solo se ayunan nueve?", a: "Porque el décimo día es el Eid al-Adha. Forma parte de los diez días, pero está prohibido ayunarlo." },
        { q: "¿Y si no puedo ayunar?", a: "El takbir, las invocaciones, el Corán y la limosna siguen a su alcance en caso de enfermedad, viaje, menstruación o lactancia." },
      ],
      related: ["jour-arafat", "cheveux-ongles-aid", "date-aid-al-adha", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "jours-sacrifice-aid",
      title: `¿Hasta qué día se puede sacrificar en el Eid ${AID_YEAR}?`,
      description: `Se sacrifica tras la oración del Eid, el ${d.eid}, y hasta el ${d.day(2)} o el ${d.day(3)}, según la escuela. Días de tashriq.`,
      breadcrumb: "Días del sacrificio",
      category: "Guía religiosa",
      h1: ["¿Hasta qué día", "se puede sacrificar en el Eid?"],
      brief: [
        `**Inicio: ${d.eid}**, después de la oración del Eid. Fecha por confirmar.`,
        `**Fin para la mayoría de los sabios: ${d.day(2)}** (12 de Dhul Hiyya), con la puesta de sol.`,
        `**Fin para la escuela shafií y otros sabios: ${d.day(3)}** (13 de Dhul Hiyya), con la puesta de sol.`,
      ],
      sections: [
        {
          id: "escuelas",
          h2: "El último día según cada escuela",
          blocks: [
            {
              table: {
                head: ["Escuela", "Último día", "Fecha prevista"],
                rows: [
                  ["Hanafí", "12 de Dhul Hiyya", d.day(2)],
                  ["Malikí", "12 de Dhul Hiyya", d.day(2)],
                  ["Hanbalí", "12 de Dhul Hiyya. Ibn Taymiyya y otros: el 13", `${d.day(2)} o ${d.day(3)}`],
                  ["Shafií", "13 de Dhul Hiyya", d.day(3)],
                ],
              },
            },
            `El 13 es también la opinión de Ibn Uthaymin y del Comité Permanente saudí (${fatwa(36651)}). Dar al-Ifta de Egipto la comparte, pero aconseja sacrificar antes de la puesta de sol del 12, para quedar al margen de la discrepancia ([Dar al-Ifta, en francés](${S.dateLimite.url})).`,
          ],
        },
        {
          id: "inicio",
          h2: "¿Por qué hay que esperar a la oración?",
          blocks: [
            "Un animal degollado antes de la oración del Eid no cuenta como sacrificio. El Profeta ﷺ pidió a quien lo había hecho que lo repitiera (Bujari y Muslim).",
            `Lo mejor es sacrificar pronto: el primer día es mejor que el segundo, y así sucesivamente. Sacrificar de noche está permitido según Ibn Uthaymin, aunque él prefiere el día (${fatwa(36651)}).`,
          ],
        },
        {
          id: "tashriq",
          h2: "¿Qué son los días de tashriq?",
          blocks: [
            `Son los tres días que siguen al Eid: el 11, el 12 y el 13 de Dhul Hiyya, es decir, del ${d.day(1)} al ${d.day(3)}.`,
            {
              ul: [
                "**No se ayuna.** El Profeta ﷺ los describió como días para comer, beber y recordar a Allah (Muslim, n.º 1141). Solo algunos peregrinos son una excepción.",
                "**Se repite el takbir**, sobre todo después de las oraciones obligatorias, hasta la puesta de sol del 13.",
              ],
            },
            `Fuentes: ${fatwa(42106)} y ${fatwa(36627)}.`,
          ],
        },
        {
          id: "delegar",
          h2: "¿Y si encarga su sacrificio a otra persona?",
          blocks: [
            "Pregunte qué días se hacen los sacrificios y después de qué oración. Si sigue la opinión que pone el límite en el 12, dígalo antes de pagar. Con Qurbaniya, escríbanos antes de hacer el pedido.",
            `Si el país del sacrificio no celebra el Eid el mismo día que usted, lea [qué dicen los sabios](${to("sacrifice-aid-etranger")}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿Se puede sacrificar el segundo o el tercer día del Eid?", a: "Sí. Todas las escuelas aceptan el 10, el 11 y el 12 de Dhul Hiyya. Sobre el 13, los sabios discrepan." },
        { q: "¿Se puede sacrificar antes de la oración del Eid?", a: "No. Hay que esperar a que termine la oración; si no, hay que repetir el sacrificio." },
        { q: "¿Y si el animal no se sacrificó a tiempo?", a: "Después del 13 de Dhul Hiyya, en principio ya no es un sacrificio del Eid. Algunos sabios hacen una excepción si hubo un impedimento sin negligencia. Consulte a su imán." },
        { q: "¿Se puede ayunar en los días de tashriq?", a: "No, salvo algunos peregrinos que no tienen animal para sacrificar." },
      ],
      related: ["date-aid-al-adha", "priere-aid-al-adha", "sacrifice-aid-etranger", "age-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "priere-aid-al-adha",
      title: `Oración del Eid al-Adha ${AID_YEAR}: hora y cómo se hace`,
      description: `La oración del Eid al-Adha ${AID_YEAR} está prevista para la mañana del ${d.eid}. Hora por ciudad, número de takbires, sermón y qué hacer antes.`,
      breadcrumb: "Oración del Eid",
      category: "Guía religiosa",
      h1: [`Oración del Eid al-Adha ${AID_YEAR}:`, "hora y cómo se hace"],
      brief: [
        `**¿Cuándo?** La mañana del ${d.eid}, por confirmar, después de la salida del sol y antes del mediodía.`,
        "**¿Cómo?** Dos rak'as con takbires adicionales y después un sermón.",
        "**Solo entonces** llega el sacrificio.",
      ],
      sections: [
        {
          id: "hora",
          h2: "¿A qué hora es la oración?",
          blocks: [
            "No hay una hora nacional. Cada mezquita fija la suya y algunas organizan varias oraciones. No puede empezar antes de la salida del sol, que ese día será aproximadamente a esta hora:",
            { table: { head: ["Ciudad", "Salida del sol"], rows: EID_SUNRISES } },
            "Esa no es la hora de la oración, que se hace un poco más tarde. Su mezquita la anuncia unos días antes.",
          ],
        },
        {
          id: "como",
          h2: "¿Cómo se hace?",
          blocks: [
            {
              ul: [
                "**Primera rak'a**: el takbir de apertura, takbires adicionales y después la Fatiha y una sura.",
                "**Segunda rak'a**: de nuevo takbires adicionales, la Fatiha y una sura.",
                "**Después de la oración**: el sermón del imán.",
              ],
            },
            "El número de takbires adicionales depende de la escuela:",
            {
              table: {
                head: ["Escuela", "1.ª rak'a", "2.ª rak'a"],
                rows: [
                  ["Malikí y hanbalí", "6", "5"],
                  ["Shafií", "7", "5"],
                  ["Hanafí", "3", "3, después de la recitación"],
                ],
              },
            },
            `Estas cifras no incluyen el takbir de apertura ni el que se dice al levantarse (${fatwa(224032)}). Siga simplemente a su imán, aunque lo haga de forma distinta a la suya.`,
          ],
        },
        {
          id: "obligatoria",
          h2: "¿Es obligatoria?",
          blocks: [
            `Las opiniones varían (${fatwa(48983)}):`,
            {
              ul: [
                "**Malikíes y shafiíes**: está muy recomendada.",
                "**Hanbalíes**: es una obligación colectiva. Si la hacen suficientes personas, las demás quedan dispensadas.",
                "**Hanafíes**: es un deber para cada hombre que reúne las condiciones.",
              ],
            },
            "Las mujeres también están invitadas. El Profeta ﷺ pidió que salieran ese día, incluidas las que tienen la menstruación, que asisten sin rezar (Bujari, n.º 324, y Muslim, n.º 890).",
          ],
        },
        {
          id: "antes",
          h2: "Antes de salir hacia la mezquita",
          blocks: [
            {
              ul: [
                "Haga la ablución mayor (ghusl).",
                "Repita el takbir por el camino.",
                "Coma después de la oración, no antes. Si sacrifica usted mismo, la costumbre es empezar por la carne de su sacrificio.",
              ],
            },
            `En el Eid al-Fitr es al revés: se comen unos dátiles antes de salir (${fatwa(36442)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿A qué hora es la oración del Eid al-Adha?", a: "Por la mañana, después de la salida del sol y antes del mediodía. Cada mezquita fija su hora: pregunte en la suya." },
        { q: "¿Cuántas rak'as tiene la oración del Eid?", a: "Dos, con takbires adicionales. Su número varía según la escuela." },
        { q: "¿Pueden ir las mujeres?", a: "Sí. El Profeta ﷺ animó a que asistieran. Las que tienen la menstruación asisten sin rezar." },
        { q: "¿Se puede sacrificar antes de la oración?", a: "No. El sacrificio se hace después de la oración." },
      ],
      related: ["date-aid-al-adha", "jours-sacrifice-aid", "jour-arafat", "premiers-jours-dhoul-hijja"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "sacrifice-aid-etranger",
      title: "Sacrificio del Eid en otro país: ¿está permitido?",
      description: "Hacer el sacrificio del Eid en otro país: qué dicen las cuatro escuelas, las opiniones en contra, qué fecha seguir y si se puede donar toda la carne.",
      breadcrumb: "Sacrificio en otro país",
      category: "Guía religiosa",
      h1: ["Hacer el sacrificio del Eid en otro país:", "¿está permitido?"],
      brief: [
        "**Delegar está permitido.** Puede encargar a una persona o a una organización que sacrifique por usted.",
        "**Hacerlo en otro país es motivo de debate.** Muchos sabios prefieren que se sacrifique donde uno vive. Otros lo aceptan en otro lugar cuando allí hay más necesidad.",
        "**Donar toda la carne está permitido** según la mayoría de los sabios.",
      ],
      sections: [
        {
          id: "delegar",
          h2: "¿Se puede encargar el sacrificio a otra persona?",
          blocks: [
            `Sí. El Profeta ﷺ sacrificó sesenta y tres animales con su propia mano y dejó que Alí sacrificara los demás (Muslim, n.º 1218). Aun así, es preferible sacrificar uno mismo o, al menos, estar presente (${fatwa(175475)}).`,
            `También puede encargarlo a una organización. Dar al-Ifta de Egipto lo confirmó en el caso de una asociación que sacrifica y reparte la carne en lugar de los donantes ([Dar al-Ifta, en francés](${S.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "escuelas",
          h2: "Qué dicen las cuatro escuelas sobre otro país",
          blocks: [
            `Los juristas han debatido si el sacrificio puede trasladarse fuera del lugar donde uno vive. Estas son sus posturas, según el resumen del sabio sirio Wahbah al-Zuhayli (${fatwa(175475)}):`,
            {
              table: {
                head: ["Escuela", "Postura"],
                rows: [
                  ["Hanafí", "Válido pero reprobable (makruh), salvo para sus familiares o para personas más necesitadas."],
                  ["Malikí", "No permitido a más de unos 85 km, salvo para personas más necesitadas. En ese caso se les envía la mayor parte y el resto se reparte en el lugar."],
                  ["Shafií y hanbalí", "No permitido más allá de esa distancia, pero el sacrificio sigue siendo válido si ya se ha hecho."],
                ],
              },
            },
            "Al-Zuhayli añade que algunos sabios contemporáneos lo autorizan en favor de los musulmanes más necesitados. El jeque saudí Ibn Jibrin dio una opinión en ese sentido a una organización de ayuda.",
          ],
        },
        {
          id: "en-contra",
          h2: "Por qué algunos sabios lo desaconsejan",
          blocks: [
            `El jeque Ibn Uthaymin consideraba un error enviar dinero para que el sacrificio se hiciera en otro lugar (${fatwa(143611)}). Conviene conocer sus razones:`,
            {
              ul: [
                "El sacrificio es un rito que hay que mantener vivo donde uno reside.",
                "Uno no lo hace por sí mismo ni está presente.",
                "No come de él ni lo comparte con sus vecinos.",
                "No sabe si el animal se sacrificó en el momento debido y conforme a las normas.",
              ],
            },
            `Si comparte esta opinión, reserve mejor un cordero en Francia, en un matadero autorizado: [vea los precios y qué preguntar](${to("prix-mouton-aid")}).`,
          ],
        },
        {
          id: "fecha",
          h2: "¿Qué día cuenta si los dos países tienen fechas distintas?",
          blocks: [
            `El sacrificio se hace después de la oración del Eid. Si solo hay diferencia horaria, Dar al-Ifta de Egipto toma como referencia el lugar del sacrificio ([Dar al-Ifta, en francés](${S.mandatOrganisme.url})).`,
            `Si el Eid no cae el mismo día en los dos países, las opiniones varían. Para unos, solo cuenta el país donde se sacrifica el animal. Para otros, el día debe ser válido en ambos países ([Askimam 83375, en inglés](${S.datesDifferentes.url})).`,
            `En cuanto al último día, la mayoría de los sabios pone el límite en el 12 de Dhul Hiyya. Otros, entre ellos la escuela shafií, llegan hasta el 13. Consulte [el último día según cada escuela](${to("jours-sacrifice-aid")}).`,
          ],
        },
        {
          id: "carne",
          h2: "¿Se puede donar toda la carne?",
          blocks: [
            `Sí, según la mayoría de los sabios. Comer de su sacrificio no es obligatorio: puede darlo todo como limosna ([Dar al-Ifta, en francés](${S.toutDonner.url})). Otros sabios consideran que hay que comer una parte (${fatwa(143611)}).`,
          ],
        },
        {
          id: "preguntas",
          h2: "Qué preguntar antes de delegar",
          blocks: [
            {
              ul: [
                "¿En qué país y en qué fechas se hace el sacrificio?",
                `¿Se asigna un cordero entero a mi nombre? Algunos sabios exigen que cada animal corresponda a una persona concreta (${fatwa(436389)}).`,
                "¿Quién hace el sacrificio y después de qué oración?",
                "¿Qué prueba recibiré?",
                "¿Quién recibe la carne?",
                "¿Qué pasa si el sacrificio no se ha podido hacer?",
              ],
            },
            `Con Qurbaniya, el sacrificio se hace en Madagascar, en el nombre que usted indique, y toda la carne se reparte allí entre familias necesitadas. Recibe un vídeo con su nombre. El precio es de ${PRICE_AMOUNT} €. La página de pedido está en francés. [Ver los pasos](${to("sacrifice-aid-en-ligne-comment-ca-marche")}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿Puedo hacer mi sacrificio del Eid en otro país?", a: "Las opiniones varían. Algunos sabios lo aceptan, sobre todo para ayudar a musulmanes más necesitados. Otros piden sacrificar donde uno vive. En caso de duda, consulte a su imán." },
        { q: "¿Qué fecha cuenta: la de Francia o la del país del sacrificio?", a: "Las opiniones varían. Algunos sabios siguen la fecha del país donde se sacrifica el animal. Otros exigen un día que sea válido en ambos países." },
        { q: "¿Hay que comer una parte del sacrificio?", a: "No es obligatorio según la mayoría de los sabios. Otros consideran que hay que comer una parte." },
        { q: "¿Puedo no asistir al sacrificio?", a: "Sí. Estar presente es recomendable, no obligatorio." },
      ],
      related: ["sacrifice-aid-en-ligne-comment-ca-marche", "jours-sacrifice-aid", "un-mouton-par-famille", "don-association-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "un-mouton-par-famille",
      title: "¿Basta un cordero para toda la familia en el Eid?",
      description: "¿Un cordero por familia o uno por persona? Qué dicen las escuelas, quién forma parte del hogar y los casos de parejas, padres e hijos adultos.",
      breadcrumb: "Un cordero por familia",
      category: "Guía religiosa",
      h1: ["¿Basta un cordero", "para toda la familia en el Eid?"],
      brief: [
        "**Sí, según la mayoría de los sabios**: un cordero basta para quien sacrifica y para su hogar.",
        "**La escuela hanafí es la excepción**: la obligación es personal, para cada adulto que reúne las condiciones.",
        "**Un hijo adulto que vive en su propia casa** hace su propio sacrificio.",
      ],
      sections: [
        {
          id: "origen",
          h2: "¿De dónde viene esta opinión?",
          blocks: [
            "Preguntaron al compañero Abu Ayyub cómo se hacían los sacrificios en tiempos del Profeta ﷺ. Respondió que un hombre sacrificaba un cordero por él y por su familia, y que comían de él y daban a otros (Tirmidhi, n.º 1505).",
            `La mayoría de los sabios se apoya en este relato. Los hanafíes son la excepción (${fatwa(160395)}): para ellos, cada adulto que reúne las condiciones, entre ellas tener medios suficientes, debe hacer su propio sacrificio.`,
          ],
        },
        {
          id: "hogar",
          h2: "¿Quién forma parte del hogar?",
          blocks: [
            `Las opiniones varían. La escuela malikí pone tres condiciones para incluir a un familiar en su sacrificio (${fatwa(160395)}):`,
            { ul: ["es de la familia;", "vive bajo el mismo techo;", "quien sacrifica lo mantiene."] },
            `La esposa también está incluida (${fatwa(96741)}). Otros sabios, en particular shafiíes, usan una definición más amplia: todos los que viven juntos, o todos los que dependen de la misma persona.`,
          ],
        },
        {
          id: "casos",
          h2: "Situaciones frecuentes",
          blocks: [
            "Esta tabla sigue la opinión de la mayoría y, cuando hay discrepancia, la definición malikí del hogar.",
            {
              table: {
                head: ["Situación", "¿Cuántos corderos?"],
                rows: [
                  ["Pareja, con o sin hijos a cargo", "Uno"],
                  ["Padre o madre mayor que vive con usted y a su cargo", "Basta con el suyo"],
                  ["Hijo adulto con casa propia", "Uno para él, si tiene medios"],
                  ["Dos hermanos, cada uno con su hogar", "Uno por hogar"],
                  ["Varias familias bajo el mismo techo", "Hay discrepancia: consulte a su imán"],
                ],
              },
            },
            "Si sigue la escuela hanafí, cuente un cordero por cada adulto que reúna las condiciones. Su imán puede ayudarle a comprobarlas.",
          ],
        },
        {
          id: "compartir",
          h2: "¿Se puede pagar un cordero entre varios?",
          blocks: [
            `Un cordero vale para una sola persona, que puede incluir a los suyos en la recompensa. Por eso dos personas no pueden comprar la mitad cada una para hacer dos sacrificios. En cambio, una esposa puede dar dinero a su marido para comprarlo, o al revés (${fatwa(296398)}).`,
          ],
        },
        {
          id: "pedido",
          h2: "¿Qué nombre indicar en el pedido?",
          blocks: [
            "Si un solo cordero cubre a todo su hogar, indique el nombre de la persona que ofrece el sacrificio. Es esa persona quien incluye a su familia con la intención, que se forma en el corazón.",
            `Con Qurbaniya puede pedir de 1 a ${MAX_QUANTITY_PER_ORDER} corderos, cada uno a un nombre. No pida más corderos de los necesarios: en caso de duda, consulte antes a su imán.`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿Cuántos corderos necesita una pareja?", a: "Uno solo, según la mayoría de los sabios. En la escuela hanafí, cada cónyuge que reúne las condiciones, entre ellas tener medios suficientes, hace el suyo." },
        { q: "¿Se puede comprar un cordero entre dos y repartir el precio?", a: "No, si es para hacer dos sacrificios. Pero uno puede ayudar al otro a pagar el suyo." },
        { q: "¿Una familia numerosa necesita varios corderos?", a: "No, según la mayoría de los sabios: el número de personas del hogar no cambia nada." },
      ],
      related: ["sacrifice-aid-defunt", "sacrifice-aid-etranger", "age-mouton-aid", "prix-mouton-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "sacrifice-aid-defunt",
      title: "Sacrificio del Eid por un difunto o un ser querido",
      description: "¿Se puede sacrificar por un padre o una madre fallecidos, o por un familiar vivo? Tres casos distintos, qué dicen las escuelas y qué nombre indicar.",
      breadcrumb: "Por un difunto o un ser querido",
      category: "Guía religiosa",
      h1: ["Sacrificar en el Eid", "por un difunto o un ser querido"],
      brief: [
        "**Incluir a sus difuntos en su propio sacrificio** está permitido: es el caso más sencillo.",
        "**Si el difunto lo pidió en su testamento**, hay que respetar su voluntad, salvo que sea imposible.",
        "**Un cordero solo para un difunto**, sin testamento, es motivo de debate: muchos sabios lo permiten, otros no.",
      ],
      sections: [
        {
          id: "tres-casos",
          h2: "Por un difunto: tres casos distintos",
          blocks: [
            `El jeque Ibn Uthaymin distingue tres situaciones (${fatwa(36596)}):`,
            {
              ul: [
                "**Usted sacrifica por sí mismo y por su familia, vivos y difuntos.** Está permitido.",
                "**El difunto pidió un sacrificio en su testamento.** Hay que respetar su voluntad, salvo que sea imposible.",
                "**Usted ofrece un cordero solo por él, por iniciativa propia.** Lo considera permitido, pero no era la práctica del Profeta ﷺ, que no dedicó un sacrificio aparte a ningún familiar fallecido.",
              ],
            },
          ],
        },
        {
          id: "escuelas",
          h2: "Qué dicen las escuelas sobre un sacrificio solo para el difunto",
          blocks: [
            `Sin testamento, Dar al-Ifta de Jordania lo permite y cita a sabios hanafíes, hanbalíes y malikíes, y a algunos shafiíes ([Dar al-Ifta de Jordania, en inglés](${S.defuntJordanie.url})). Que lo permitan no significa que todos lo recomienden. Esta opinión se apoya en unas palabras del Profeta ﷺ: al sacrificar un carnero, pidió a Allah que lo aceptara de su parte, de parte de su familia y de su comunidad. Y algunos miembros de su comunidad ya habían fallecido.`,
            "Otros sabios, en particular shafiíes, no lo admiten sin testamento. Pregunte a su imán qué opinión seguir.",
          ],
        },
        {
          id: "prioridad",
          h2: "¿Por dónde empezar?",
          blocks: [
            `Si no hay testamento y solo puede pagar un cordero, sacrifique por usted y por su hogar, e incluya a sus difuntos en la intención. Es el consejo de Ibn Uthaymin: ese sacrificio ya beneficia a los vivos y a los difuntos de la familia (${fatwa(36596)}).`,
          ],
        },
        {
          id: "vivo",
          h2: "Por un familiar o un amigo vivo",
          blocks: [
            "¿Quiere ofrecer un sacrificio a sus padres o a un amigo? Pídales antes su consentimiento. El sacrificio es un acto de adoración: deben tener la intención y encargárselo a usted.",
            `Compruebe también que no estén ya cubiertos por el cordero de su hogar: [un cordero suele bastar para toda la familia](${to("un-mouton-par-famille")}).`,
          ],
        },
        {
          id: "nombre",
          h2: "¿Qué nombre indicar en el pedido?",
          blocks: [
            {
              ul: [
                "**Por usted y su familia, incluidos los difuntos**: el nombre de usted.",
                "**Solo por un difunto**: el nombre del difunto.",
                "**Por un familiar o un amigo vivo**: el nombre de esa persona, con su consentimiento.",
              ],
            },
            "Con Qurbaniya, el nombre que usted indica es el que se pronuncia en el momento del sacrificio. Recibe el vídeo por correo electrónico.",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿Puedo sacrificar por mi padre o mi madre fallecidos?", a: "Sí, según muchos sabios, aunque no todos están de acuerdo. También puede simplemente incluirlos en su propio sacrificio." },
        { q: "¿Hace falta un cordero más para un difunto?", a: "No necesariamente. Al sacrificar por usted y por su familia, puede tener la intención de incluir a sus familiares fallecidos. Si hay testamento, es un caso aparte." },
        { q: "¿Puedo ofrecer un sacrificio a un familiar vivo?", a: "Sí, si lo acuerda con esa persona. Ella le encarga que haga el sacrificio en su nombre." },
        { q: "¿Qué nombre indico al hacer el pedido?", a: "El de la persona por quien se hace el sacrificio, aunque sea usted quien paga." },
      ],
      related: ["un-mouton-par-famille", "sacrifice-aid-etranger", "cheveux-ongles-aid", "sacrifice-aid-en-ligne-comment-ca-marche"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "cheveux-ongles-aid",
      title: `Cortarse el pelo y las uñas antes del Eid ${AID_YEAR}`,
      description: `Desde cuándo no cortarse el pelo ni las uñas antes del Eid ${AID_YEAR}, a quién afecta, qué pasa si se olvida y si otra persona sacrifica por usted.`,
      breadcrumb: "Pelo y uñas",
      category: "Guía religiosa",
      h1: ["Pelo y uñas antes del Eid:", "¿qué hay que hacer?"],
      brief: [
        "**¿Quién?** La persona que ofrece el sacrificio. Según varios sabios, a su familia no le afecta.",
        `**¿Cuándo?** Desde el inicio de Dhul Hiyya, previsto para el ${d.day(-9)}, hasta el sacrificio.`,
        "**¿Y si se le olvida?** Su sacrificio sigue siendo válido.",
      ],
      sections: [
        {
          id: "hadiz",
          h2: "Qué dice el hadiz",
          blocks: [
            { quote: "El Profeta ﷺ dijo que, una vez vista la luna creciente de Dhul Hiyya, quien quiera ofrecer un sacrificio debe abstenerse de cortarse el pelo y las uñas.", source: "Muslim (n.º 1977), de Umm Salama" },
          ],
        },
        {
          id: "escuelas",
          h2: "¿Obligación o recomendación?",
          blocks: [
            `Las escuelas no le dan el mismo peso ([AlMaghrib Institute, en inglés](${S.cheveuxEcoles.url})):`,
            {
              table: {
                head: ["Escuela", "Cortarse el pelo o las uñas"],
                rows: [
                  ["Hanbalí", "Prohibido"],
                  ["Malikí y shafií", "Desaconsejado, pero no es pecado"],
                  ["Hanafí", "Permitido para Abu Hanifa. Hanafíes posteriores recomendaron abstenerse."],
                ],
              },
            },
            "Quienes no lo ven como obligación se apoyan en un relato de Aisha: el Profeta ﷺ había enviado una ofrenda para que se sacrificara en La Meca, y no por ello se privó de nada.",
          ],
        },
        {
          id: "fechas",
          h2: `¿Desde qué fecha en ${AID_YEAR}?`,
          blocks: [
            `El 1 de Dhul Hiyya está previsto para el ${d.day(-9)}. En el islam, el día empieza con la puesta de sol, así que el periodo comienza al anochecer de la víspera. Esta fecha se confirmará unos diez días antes de la fiesta, como [la del Eid](${to("date-aid-al-adha")}).`,
            "Si piensa cortarse el pelo o las uñas, hágalo antes.",
          ],
        },
        {
          id: "delegar",
          h2: "¿Y si otra persona sacrifica por usted?",
          blocks: [
            `Si el sacrificio está a su nombre, esto le afecta igualmente, aunque sea otro quien sostiene el cuchillo. A quien degüella el animal en su lugar no le afecta (${fatwa(36567)}).`,
            "El periodo termina cuando se sacrifica el animal, no cuando llega el vídeo. Como usted no está allí, lo más seguro es esperar a tener la confirmación. Con Qurbaniya, se la da el vídeo con su nombre.",
          ],
        },
        {
          id: "excepciones",
          h2: "Olvido, uña rota o necesidad",
          blocks: [
            {
              ul: [
                "**Se le olvidó o no lo sabía**: no hay pecado.",
                "**Una uña rota que duele, una herida que curar**: puede cortar lo necesario.",
                "**El pelo que se cae solo**: no tiene ninguna consecuencia.",
              ],
            },
            `En todos los casos, el sacrificio sigue siendo válido (${fatwa(36567)}). Sobre la familia, los argumentos se detallan aquí (${fatwa(33743)}).`,
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿Hasta cuándo hay que evitar cortarse el pelo y las uñas?", a: "Hasta que se haya hecho su sacrificio. Lo que cuenta es la hora del sacrificio, no la de la oración del Eid." },
        { q: "Me corté las uñas por olvido. ¿Es válido mi sacrificio?", a: "Sí. No se pide ninguna compensación y olvidarse no es pecado." },
        { q: "¿Afecta a mi mujer y a mis hijos?", a: "No, según los sabios Ibn Baz e Ibn Uthaymin: solo afecta a quien ofrece el sacrificio. Existe otra opinión." },
        { q: "¿Y si decido sacrificar cuando el mes ya ha empezado?", a: "Empieza desde el momento en que toma la decisión. Lo que hizo antes no cuenta." },
      ],
      related: ["premiers-jours-dhoul-hijja", "date-aid-al-adha", "sacrifice-aid-etranger", "jour-arafat"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "age-mouton-aid",
      title: "Edad del cordero para el Eid: ¿6 meses o 1 año?",
      description: "Edad mínima del cordero para el Eid según las cuatro escuelas, defectos que invalidan el sacrificio y qué preguntar al vendedor antes de pagar.",
      breadcrumb: "Edad y condiciones del cordero",
      category: "Guía práctica",
      h1: ["¿Qué edad debe tener", "el cordero del Eid?"],
      brief: [
        "**Seis meses cumplidos** para la escuela hanbalí, y para la hanafí si el animal aparenta un año.",
        "**Un año cumplido** para las escuelas malikí y shafií.",
        "**Cuatro defectos lo excluyen**: que esté claramente tuerto, enfermo, cojo o muy flaco.",
      ],
      sections: [
        {
          id: "edad",
          h2: "La edad mínima según cada escuela",
          blocks: [
            {
              table: {
                head: ["Escuela", "Cordero", "Cabra"],
                rows: [
                  ["Hanafí", "6 meses, si aparenta un año", "1 año"],
                  ["Malikí", "1 año", "1 año"],
                  ["Shafií", "1 año", "2 años"],
                  ["Hanbalí", "6 meses", "1 año"],
                ],
              },
            },
            `Son edades cumplidas (${fatwa(41899)}). Un animal de más edad también cumple esta condición. Para los hanafíes, el cordero de seis meses debe ser lo bastante grande para parecer, de lejos, uno de un año ([Answers to Fatawa 118713, en inglés](${S.ageHanafite.url})).`,
            "¿Por qué no coinciden las escuelas sobre el cordero? Un hadiz pide un animal adulto y, si resulta difícil, acepta un cordero más joven (Muslim, n.º 1963). Para ese cordero emplea una palabra árabe, «yadha'a», que no todas las escuelas asocian a la misma edad.",
          ],
        },
        {
          id: "defectos",
          h2: "Los cuatro defectos que excluyen al animal",
          blocks: [
            `El Profeta ﷺ citó cuatro, en un hadiz transmitido por al-Bara ibn Azib (${fatwa(36755)}):`,
            {
              ul: [
                "está claramente tuerto;",
                "está claramente enfermo, hasta el punto de que se resiente su salud o su carne;",
                "cojea tanto que no puede seguir a los demás;",
                "está tan flaco que no le queda médula en los huesos.",
              ],
            },
            "Un defecto más grave también lo excluye: un animal ciego o al que le falta una pata no sirve.",
          ],
        },
        {
          id: "otras",
          h2: "Las demás condiciones",
          blocks: [
            {
              ul: [
                "**La especie**: cordero u oveja, cabra, vaca o camello.",
                "**La propiedad**: el animal es suyo, o su dueño le autoriza a sacrificarlo. Puede encargar a alguien que lo compre. No debe estar empeñado como garantía de una deuda.",
                `**El momento**: después de la oración del Eid, nunca antes. Consulte [los días del sacrificio](${to("jours-sacrifice-aid")}).`,
              ],
            },
          ],
        },
        {
          id: "preguntar",
          h2: "Qué preguntar antes de pagar",
          blocks: [
            {
              ul: [
                "¿Qué edad exacta tiene el animal y cómo lo sabe?",
                "¿Quién comprueba su salud y cuándo?",
                "¿Qué hace si enferma o se lesiona antes del Eid?",
              ],
            },
            "Estas preguntas valen para una granja, una carnicería o un servicio de sacrificio delegado, incluido el nuestro.",
            "En Qurbaniya, los corderos tienen más de un año. Cumplen así la condición de edad de las cuatro escuelas. Para cualquier otra pregunta, escríbanos antes de hacer el pedido.",
          ],
        },
        {
          id: "madagascar",
          h2: "Por qué algunas ovejas parecen cabras",
          blocks: [
            "En los países cálidos, muchas ovejas tienen el pelo corto y no tienen lana. Así ocurre en Madagascar, donde se hacen nuestros sacrificios. Son ovejas: la lana no es una de las condiciones.",
          ],
        },
        "booking",
      ],
      faq: [
        { q: "¿Es válido un cordero de seis meses para el Eid?", a: "Sí para la escuela hanbalí. La escuela hanafí lo acepta si es lo bastante grande para aparentar un año. Las escuelas malikí y shafií exigen un año cumplido." },
        { q: "¿Se puede sacrificar una cabra?", a: "Sí. Debe tener un año cumplido, o dos años en la escuela shafií." },
        { q: "¿Se acepta una hembra?", a: "Sí. Las condiciones se refieren a la especie, la edad y la salud." },
        { q: "¿Qué pasa si el animal es demasiado joven?", a: "El sacrificio no es válido. Los sabios coinciden en que hay una edad mínima, pero no en la edad exacta del cordero." },
      ],
      related: ["prix-mouton-aid", "sacrifice-aid-en-ligne-comment-ca-marche", "sacrifice-aid-etranger", "jours-sacrifice-aid"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
    {
      slug: "don-association-sacrifice-aid",
      title: "Eid: ¿donar a una ONG o encargar el sacrificio?",
      description: "Asociación o empresa, donativo o encargo, desgravación, vídeo: qué cambia en el sacrificio del Eid y qué preguntar antes de pagar.",
      breadcrumb: "Donativo o sacrificio",
      category: "Guía práctica",
      h1: ["Para el Eid, ¿hacer un donativo", "o encargar el sacrificio?"],
      brief: [
        "**Dar dinero y hacer un sacrificio son dos actos distintos.** Uno no sustituye al otro.",
        "**Una asociación o una empresa puede sacrificar en su nombre.** Lo importante es a qué se compromete.",
        "**La desgravación depende de su país.** En Francia, un donativo a una entidad que cumple los requisitos puede reducir sus impuestos. Un encargo a una empresa, no.",
      ],
      sections: [
        {
          id: "diferencia",
          h2: "Donativo o sacrificio: ¿cuál es la diferencia?",
          blocks: [
            "Con un **donativo**, usted apoya una causa. La entidad decide cómo usa el dinero, según lo que haya anunciado.",
            `Con un **sacrificio delegado**, usted encarga a alguien que sacrifique un animal en su lugar durante los días del Eid. Dar al-Ifta de Egipto confirma que una entidad puede recibir este encargo ([Dar al-Ifta, en francés](${S.mandatOrganisme.url})).`,
          ],
        },
        {
          id: "dinero",
          h2: "¿Se puede dar el dinero en lugar de sacrificar?",
          blocks: [
            `Según Ibn Uthaymin, sacrificar es mejor que dar en caridad el precio del animal, porque es lo que hacía el Profeta ﷺ (${fatwa(36645)}).`,
            `Según una respuesta hanafí, dar dinero no sustituye al sacrificio. Si se le han pasado los días del Eid, permite dar el importe a los pobres ([Mathabah, en inglés](${S.donHanafite.url})).`,
            "Nada impide hacer las dos cosas. Si su presupuesto es ajustado, consulte a su imán.",
          ],
        },
        {
          id: "impuestos",
          h2: "¿Se puede desgravar?",
          blocks: [
            `Depende de su país. **En Francia**, un donativo puede reducir los impuestos si va a una entidad que cumple los requisitos: sin ánimo de lucro, gestionada de forma desinteresada y no reservada a un círculo reducido. Usted no debe recibir nada a cambio, salvo algo de poco valor ([Service-Public.fr, en francés](${S.donImpot.url})).`,
            {
              ul: [
                "**El 66 %** del donativo, con un límite del 20 % de la renta imponible, en el caso general.",
                "**El 75 %** hasta 2000 € de donativos a entidades que ayudan a personas en dificultad, y el 66 % a partir de ahí.",
              ],
            },
            "No todas las asociaciones dan este derecho. Pregunte a la suya si emite un certificado fiscal para esta operación concreta. Una factura o un recibo de pago no es un certificado fiscal.",
          ],
        },
        {
          id: "preguntas",
          h2: "¿Qué preguntar antes de pagar?",
          blocks: [
            "Haga las mismas preguntas a una asociación y a una empresa:",
            {
              table: {
                head: ["Tema", "Pregunta"],
                rows: [
                  ["Encargo", "¿El sacrificio se hace a mi nombre? Si el dinero se junta, ¿cómo puedo asegurarme?"],
                  ["Animal", "¿Qué especie y qué edad? ¿Un animal entero o una parte?"],
                  ["Fechas", "¿Se hace durante los días del Eid y en qué país?"],
                  ["Carne", "¿Quién la recibe?"],
                  ["Prueba", "¿Recibiré un vídeo o una foto, y con mi nombre?"],
                  ["Precio", "¿Qué incluye? ¿Hay gastos adicionales?"],
                  ["Cancelación", "¿Me pueden devolver el dinero, y hasta cuándo?"],
                ],
              },
            },
            "Pida una respuesta por escrito sobre lo que le importa.",
          ],
        },
        "booking",
        {
          id: "qurbaniya",
          h2: "¿Y Qurbaniya?",
          blocks: [
            `Qurbaniya es una **empresa**, no una asociación. Usted compra un servicio: un cordero sacrificado en su nombre en Madagascar, la carne entregada a familias de allí y el vídeo con su nombre por correo electrónico. El precio es de ${PRICE_AMOUNT} €, todo incluido.`,
            "**Su pago no es un donativo y no da derecho a un certificado fiscal.** Si la desgravación es importante para usted, pregunte a una asociación si emite un certificado fiscal por este donativo.",
            `Vea [qué dicen las escuelas sobre el sacrificio en otro país](${to("sacrifice-aid-etranger")}).`,
          ],
        },
      ],
      faq: [
        { q: "¿El sacrificio del Eid desgrava?", a: "El sacrificio en sí, no. En Francia, un donativo a una entidad que cumple los requisitos puede reducir los impuestos, si no recibe nada a cambio salvo algo de poco valor. En otros países las normas son distintas. Pregunte a la asociación si emite un certificado fiscal." },
        { q: "¿Una asociación puede sacrificar a mi nombre?", a: "Sí, si lo ofrece. Si el dinero se junta, pregunte cómo relaciona un sacrificio con su nombre." },
        { q: "¿Qué diferencia hay entre un recibo de pago y un certificado fiscal?", a: "El recibo demuestra que usted ha pagado. El certificado fiscal lo emite una entidad que cumple los requisitos y sirve para justificar una desgravación." },
        { q: "¿Qurbaniya es una asociación?", a: "No, es una empresa francesa. Usted compra un servicio y su pago no da derecho a un certificado fiscal." },
      ],
      related: ["sacrifice-aid-etranger", "sacrifice-aid-en-ligne-comment-ca-marche", "prix-mouton-aid", "sacrifice-aid-defunt"],
      publishedIso: DATE,
      updatedIso: DATE,
    },
  ];
}
