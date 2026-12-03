import type { Locale } from '@/i18n';

export type BrandGuideSlug = 'faac' | 'nice' | 'bft' | 'doorhan' | 'came' | 'liftmaster';

export type BrandFieldNote = {
  title: string;
  detail: string;
};

type BrandLocaleMeta = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  guidesLabel: string;
  guidesHeading: string;
  brands: Record<BrandGuideSlug, BrandFieldNote[]>;
};

export const brandFieldNotesByLocale: Record<Locale, BrandLocaleMeta> = {
  en: {
    eyebrow: 'Field Identification',
    heading: 'Technical Checks Specific to {brand} Systems',
    subtitle: 'These field checks help distributors and installers narrow down the exact radio generation before requesting samples. They are identification cues, not a universal compatibility guarantee.',
    guidesLabel: 'Related Technical Guides',
    guidesHeading: 'Before Ordering Replacement Samples',
    brands: {
      faac: [
        {
          title: 'SLH Master vs. Slave LED Behavior',
          detail: 'On FAAC SLH rolling-code references, installers check whether the existing handset is a Master or Slave unit by observing the LED flash pattern on button press before planning remote-to-remote enrollment.',
        },
        {
          title: '433.92 MHz vs. 868.35 MHz Regional Split',
          detail: 'FAAC gate operators are deployed across both 433.92 MHz and 868.35 MHz depending on country and receiver card (such as RP or XR series labels). Always confirm the printed frequency on the shell or receiver.',
        },
        {
          title: 'Legacy DIP-Switch Fixed Code vs. Rolling Code',
          detail: 'Older FAAC fixed-code transmitters with internal DIP switches cannot be mixed with SLH rolling-code receivers. Sharing front, back, and PCB photos prevents wrong-protocol sample shipments.',
        },
      ],
      nice: [
        {
          title: 'FLO Fixed Code vs. FLO2R-S / Flor-s Rolling Code',
          detail: 'Classic Nice FLO fixed-code remotes (typically blue housing with DIP switches) use a different coding family from FLO2R-S / Flor-s rolling-code remotes (typically black housing). Matching frequency alone is not enough.',
        },
        {
          title: 'Plug-In Receiver & Operator Generation Check',
          detail: 'Nice installations may run plug-in receivers (such as OXI or SMXI series references) or integrated motor boards with different rolling-code generations. Record the receiver label before selecting replacement options.',
        },
        {
          title: 'Receiver Memory & Proximity Enrollment',
          detail: 'Many Nice rolling-code systems enroll new handsets either at the receiver button or via an existing working remote near the operator. Confirm physical access to the receiver and available memory slots on shared sites.',
        },
      ],
      bft: [
        {
          title: 'MITTO 2 / MITTO 4 Hidden-Button Enrollment',
          detail: 'Many BFT rolling-code handsets use a two-button press or recessed rear button to start remote-to-remote enrollment near the receiver. Confirm whether the site allows remote enrollment or requires direct control-board access.',
        },
        {
          title: 'Control Board & Receiver Version Differences',
          detail: 'BFT gate operators and external receivers (such as Clonix references) vary by production year and regional firmware. Checking the original remote back label alongside the control panel sticker narrows sample selection.',
        },
        {
          title: 'Channel Count & Housing Revision Verification',
          detail: 'BFT MITTO references span 2-button and 4-button housings across multiple shell revisions and battery formats. Confirm how many channels are actively used (for example full opening plus pedestrian mode) before bulk orders.',
        },
      ],
      doorhan: [
        {
          title: 'Transmitter-2 / Transmitter-4 Shell & Channel Check',
          detail: 'DoorHan sectional garage doors and sliding gates commonly use 2-button or 4-button transmitters across several shell revisions. Send front and rear photos so button mapping and housing style match buyer expectations.',
        },
        {
          title: 'Internal Motor Board vs. External DHRE Receiver',
          detail: 'Although many DoorHan installations operate around 433.92 MHz, internal operator boards and external receivers can vary by region and batch. Always verify the receiver or opener label before confirming compatibility.',
        },
        {
          title: 'Direct Opener Enrollment on Rolling-Code Units',
          detail: 'DoorHan dynamic-code replacements are normally enrolled directly using the opener CODE or Radio button rather than face-to-face cloning. Confirm installer access to the motor unit before supplying replacement batches.',
        },
      ],
      came: [
        {
          title: 'TOP Fixed Code vs. TAM vs. TWIN / Rolling Code',
          detail: 'CAME gate systems span 433.92 MHz TOP fixed-code (12-bit / 24-bit), TAM series, and rolling-code or dual-mode TWIN / ATOMO lines. Frequency matching alone does not confirm whether a copy remote or dedicated replacement is needed.',
        },
        {
          title: 'AF Plug-In Radio Card Identification',
          detail: 'Many CAME control panels rely on a removable AF-series RF board to define frequency and coding support. A photo of the plug-in receiver card or original remote label is the fastest way to verify the protocol.',
        },
        {
          title: '433.92 MHz vs. 868.35 MHz Dual-Band Markings',
          detail: 'CAME deploys both 433.92 MHz and 868.35 MHz references (such as TOP-432 vs. TOP-862 series). Check the exact frequency marking on the shell and confirm sample operation on the target operator before wholesale orders.',
        },
      ],
      liftmaster: [
        {
          title: 'Motor Learn-Button Color as Protocol Clue',
          detail: 'On many LiftMaster and Chamberlain garage openers, the Learn button color on the motor head (yellow, purple, red/orange, or green) helps distinguish Security+ 2.0, Security+ 315 MHz, and 390 MHz generations.',
        },
        {
          title: 'North America (315 / 390 MHz) vs. Export Markets',
          detail: 'LiftMaster frequencies and Security+ protocols differ substantially between North American openers and European or international models. Always confirm the destination country together with the model reference (such as 893MAX).',
        },
        {
          title: 'Multi-Generation vs. Single-Generation Replacements',
          detail: 'Some original LiftMaster handsets span multiple opener generations, while aftermarket options may target a specific Learn-button family. Confirming the opener model number prevents programming failures in the field.',
        },
      ],
    },
  },
  it: {
    eyebrow: 'Verifica in campo',
    heading: 'Controlli tecnici specifici per sistemi {brand}',
    subtitle: 'Questi controlli aiutano distributori e installatori a individuare la generazione radio prima di richiedere campioni. Sono criteri di identificazione e non una garanzia universale di compatibilità.',
    guidesLabel: 'Guide tecniche correlate',
    guidesHeading: 'Prima di ordinare i campioni',
    brands: {
      faac: [
        {
          title: 'LED Master e Slave sui riferimenti SLH',
          detail: 'Sui telecomandi FAAC SLH rolling code gli installatori verificano dal lampeggio del LED se il trasmettitore esistente è Master o Slave prima di pianificare la memorizzazione.',
        },
        {
          title: 'Differenza regionale 433,92 MHz e 868,35 MHz',
          detail: 'Gli impianti FAAC operano sia a 433,92 MHz sia a 868,35 MHz in base al mercato e alla scheda ricevente (es. riferimenti RP o XR). Verificare sempre la frequenza stampata sul guscio o sul ricevitore.',
        },
        {
          title: 'Codice fisso a DIP switch rispetto a SLH rolling code',
          detail: 'I vecchi trasmettitori FAAC a codice fisso con DIP switch non sono intercambiabili con i ricevitori SLH rolling code. Foto fronte/retro e PCB evitano campioni con protocollo errato.',
        },
      ],
      nice: [
        {
          title: 'FLO a codice fisso rispetto a FLO2R-S / Flor-s rolling code',
          detail: 'I telecomandi Nice FLO a codice fisso (spesso guscio blu con DIP switch) usano una codifica diversa dai FLO2R-S / Flor-s rolling code (spesso guscio nero). La sola frequenza non basta.',
        },
        {
          title: 'Verifica del ricevitore ad innesto e generazione scheda',
          detail: 'Gli impianti Nice possono montare ricevitori ad innesto (come OXI o SMXI) o schede integrate di generazioni diverse. Registrare l’etichetta del ricevitore prima della selezione campioni.',
        },
        {
          title: 'Memoria del ricevitore e programmazione in prossimità',
          detail: 'Molti sistemi Nice rolling code apprendono nuovi telecomandi dal tasto del ricevitore oppure vicino all’automazione tramite un telecomando già funzionante. Verificare accesso al ricevitore e slot disponibili.',
        },
      ],
      bft: [
        {
          title: 'Apprendimento con tasto nascosto su MITTO 2 / MITTO 4',
          detail: 'Molti telecomandi BFT rolling code utilizzano la pressione combinata di due tasti o un tasto posteriore incassato per l’apprendimento vicino al ricevitore. Verificare se è consentito o se serve accesso alla centrale.',
        },
        {
          title: 'Versioni di centrale e ricevitori esterni',
          detail: 'Le automazioni BFT e i ricevitori esterni (come riferimenti Clonix) variano per anno e firmware regionale. Confrontare l’etichetta sul retro del telecomando e quella della scheda di controllo.',
        },
        {
          title: 'Numero di canali e revisione del guscio',
          detail: 'I riferimenti BFT MITTO coprono versioni a 2 e 4 tasti con diverse revisioni meccaniche. Confermare i canali attivi (es. apertura totale e pedonale) prima di ordini all’ingrosso.',
        },
      ],
      doorhan: [
        {
          title: 'Verifica guscio e canali Transmitter-2 / Transmitter-4',
          detail: 'Porte sezionali e cancelli DoorHan usano spesso trasmettitori a 2 o 4 tasti in varie revisioni. Inviare foto fronte e retro per confermare mappatura dei tasti e stile del guscio.',
        },
        {
          title: 'Scheda motore interna e ricevitore esterno DHRE',
          detail: 'Sebbene molti sistemi DoorHan lavorino intorno a 433,92 MHz, schede integrate e ricevitori esterni possono cambiare per lotto e regione. Controllare sempre l’etichetta del ricevitore.',
        },
        {
          title: 'Programmazione diretta sul motore per codice dinamico',
          detail: 'I ricambi DoorHan a codice dinamico si associano di norma dal tasto CODE o Radio del motore anziché per clonazione diretta. Confermare l’accesso fisico al ricevitore.',
        },
      ],
      came: [
        {
          title: 'TOP codice fisso, TAM e TWIN / rolling code',
          detail: 'I sistemi CAME includono TOP 433,92 MHz a codice fisso (12/24 bit), serie TAM e linee TWIN / ATOMO. La stessa frequenza non indica automaticamente lo stesso protocollo.',
        },
        {
          title: 'Identificazione scheda radio ad innesto serie AF',
          detail: 'Molte centrali CAME utilizzano una scheda RF estraibile serie AF che definisce frequenza e codifica. Una foto della scheda ricevente o dell’etichetta originale accelera la verifica.',
        },
        {
          title: 'Distinzione tra 433,92 MHz e 868,35 MHz',
          detail: 'CAME impiega riferimenti sia a 433,92 MHz sia a 868,35 MHz (come TOP-432 rispetto a TOP-862). Verificare la marcatura della frequenza e testare un campione sul sistema reale.',
        },
      ],
      liftmaster: [
        {
          title: 'Colore del tasto Learn sul motore',
          detail: 'Su molti motori LiftMaster e Chamberlain il colore del tasto Learn (giallo, viola, rosso/arancione o verde) aiuta a distinguere Security+ 2.0, Security+ 315 MHz e 390 MHz.',
        },
        {
          title: 'Mercato Nord America (315 / 390 MHz) rispetto all’export',
          detail: 'Frequenze e protocolli Security+ cambiano molto tra modelli nordamericani ed europei/internazionali. Indicare sempre il paese di destinazione insieme al modello (es. 893MAX).',
        },
        {
          title: 'Ricambi multigenerazione e monogenerazione',
          detail: 'Alcuni telecomandi originali LiftMaster supportano più generazioni di motori, mentre i ricambi aftermarket possono coprire una specifica famiglia Learn. Confermare il modello del motore prima dei campioni.',
        },
      ],
    },
  },
  pt: {
    eyebrow: 'Verificação em campo',
    heading: 'Verificações técnicas específicas para sistemas {brand}',
    subtitle: 'Essas verificações ajudam distribuidores e instaladores a identificar a geração de rádio antes de solicitar amostras. São pistas técnicas, não uma garantia universal de compatibilidade.',
    guidesLabel: 'Guias técnicos relacionados',
    guidesHeading: 'Antes de solicitar amostras',
    brands: {
      faac: [
        {
          title: 'Comportamento do LED Master e Slave em SLH',
          detail: 'Em referências FAAC SLH rolling code, instaladores verificam pelo piscar do LED se o controle atual é Master ou Slave antes de planejar o cadastro remoto.',
        },
        {
          title: 'Divisão regional 433,92 MHz e 868,35 MHz',
          detail: 'Automatizadores FAAC utilizam tanto 433,92 MHz quanto 868,35 MHz conforme país e placa receptora (como séries RP ou XR). Confirme sempre a frequência na carcaça ou no receptor.',
        },
        {
          title: 'Código fixo com DIP switch vs. SLH rolling code',
          detail: 'Controles FAAC antigos de código fixo com DIP switch não funcionam em receptores SLH rolling code. Enviar fotos da frente, verso e PCB evita amostras com protocolo errado.',
        },
      ],
      nice: [
        {
          title: 'FLO código fixo vs. FLO2R-S / Flor-s rolling code',
          detail: 'Controles Nice FLO de código fixo (geralmente carcaça azul com DIP switch) usam codificação diferente dos FLO2R-S / Flor-s rolling code (carcaça preta). Só a frequência não garante compatibilidade.',
        },
        {
          title: 'Verificação do receptor plug-in e geração da placa',
          detail: 'Sistemas Nice podem usar receptores plug-in (como OXI ou SMXI) ou placas integradas de gerações diferentes. Anote a etiqueta do receptor antes de escolher opções de amostra.',
        },
        {
          title: 'Memória do receptor e cadastro por proximidade',
          detail: 'Muitos sistemas Nice rolling code cadastram novos controles no botão do receptor ou via controle já cadastrado perto do motor. Confirme acesso ao receptor e memória disponível.',
        },
      ],
      bft: [
        {
          title: 'Cadastro com botão oculto em MITTO 2 / MITTO 4',
          detail: 'Vários controles BFT rolling code usam combinação de dois botões ou botão traseiro oculto para iniciar cadastro próximo ao receptor. Confirme se o local permite cadastro remoto ou acesso à central.',
        },
        {
          title: 'Diferenças entre centrais e receptores externos',
          detail: 'Automatizadores BFT e receptores externos (como referências Clonix) variam por ano e firmware regional. Conferir a etiqueta traseira do controle e da central agiliza a seleção.',
        },
        {
          title: 'Número de canais e revisão da carcaça',
          detail: 'As referências BFT MITTO incluem modelos de 2 e 4 botões em diferentes revisões. Confirme quantos canais são usados na instalação antes de pedidos em lote.',
        },
      ],
      doorhan: [
        {
          title: 'Verificação de carcaça e botões Transmitter-2 / Transmitter-4',
          detail: 'Portas seccionais e portões DoorHan costumam usar controles de 2 ou 4 botões em diferentes versões. Envie fotos frente e verso para alinhar botões e carcaça.',
        },
        {
          title: 'Placa interna do motor vs. receptor externo DHRE',
          detail: 'Embora muitos sistemas DoorHan operem em 433,92 MHz, placas internas e receptores externos podem mudar conforme região e lote. Confira sempre a etiqueta do receptor.',
        },
        {
          title: 'Cadastro direto no motor em unidades de código dinâmico',
          detail: 'Controles de reposição DoorHan com código dinâmico normalmente são gravados no botão CODE ou Radio do motor, não por cópia face a face. Confirme acesso físico ao receptor.',
        },
      ],
      came: [
        {
          title: 'TOP código fixo vs. TAM vs. TWIN / rolling code',
          detail: 'Sistemas CAME abrangem TOP 433,92 MHz de código fixo (12/24 bits), série TAM e linhas TWIN / ATOMO. A frequência sozinha não define qual família de código está instalada.',
        },
        {
          title: 'Identificação da placa de rádio plug-in série AF',
          detail: 'Muitas centrais CAME usam uma placa RF removível série AF que determina frequência e codificação. Uma foto dessa placa ou da etiqueta original acelera a confirmação.',
        },
        {
          title: 'Marcação de frequência 433,92 MHz vs. 868,35 MHz',
          detail: 'A CAME possui referências em 433,92 MHz e 868,35 MHz (como TOP-432 vs. TOP-862). Confirme a marcação exata e teste a amostra no automatizador alvo antes do atacado.',
        },
      ],
      liftmaster: [
        {
          title: 'Cor do botão Learn como pista de protocolo',
          detail: 'Em muitos motores LiftMaster e Chamberlain, a cor do botão Learn (amarelo, roxo, vermelho/laranja ou verde) ajuda a diferenciar Security+ 2.0, Security+ 315 MHz e 390 MHz.',
        },
        {
          title: 'América do Norte (315 / 390 MHz) vs. exportação',
          detail: 'Frequências e protocolos Security+ mudam bastante entre modelos norte-americanos e versões internacionais. Informe sempre o país de destino junto à referência (como 893MAX).',
        },
        {
          title: 'Reposições multigeração vs. geração única',
          detail: 'Alguns controles originais LiftMaster atendem várias gerações, enquanto opções de reposição podem focar em uma família Learn específica. Confirmar o modelo do motor evita falhas de pareamento.',
        },
      ],
    },
  },
  es: {
    eyebrow: 'Verificación en campo',
    heading: 'Comprobaciones técnicas específicas para sistemas {brand}',
    subtitle: 'Estas comprobaciones ayudan a distribuidores e instaladores a acotar la generación de radio antes de pedir muestras. Son criterios de identificación, no una garantía universal de compatibilidad.',
    guidesLabel: 'Guías técnicas relacionadas',
    guidesHeading: 'Antes de solicitar muestras de repuesto',
    brands: {
      faac: [
        {
          title: 'Comportamiento del LED Master y Slave en SLH',
          detail: 'En referencias FAAC SLH rolling code, los instaladores revisan el parpadeo del LED al pulsar para distinguir si el mando actual es Master o Slave antes de programar otro mando.',
        },
        {
          title: 'Diferencia regional entre 433,92 MHz y 868,35 MHz',
          detail: 'Los operadores FAAC funcionan tanto en 433,92 MHz como en 868,35 MHz según el país y la tarjeta receptora (como series RP o XR). Confirme siempre la frecuencia impresa.',
        },
        {
          title: 'Código fijo con DIP switch frente a SLH rolling code',
          detail: 'Los mandos antiguos FAAC de código fijo con microinterruptores no sirven en receptores SLH rolling code. Enviar fotos frontal, trasera y del PCB evita muestras incompatibles.',
        },
      ],
      nice: [
        {
          title: 'FLO código fijo frente a FLO2R-S / Flor-s rolling code',
          detail: 'Los mandos Nice FLO de código fijo (carcasa azul con DIP switch) usan una codificación distinta a los FLO2R-S / Flor-s rolling code (carcasa negra). La frecuencia por sí sola no basta.',
        },
        {
          title: 'Revisión de receptor enchufable y generación de placa',
          detail: 'Las instalaciones Nice pueden usar receptores enchufables (como OXI o SMXI) o placas integradas de distinta generación. Anote la etiqueta del receptor antes de elegir muestras.',
        },
        {
          title: 'Memoria del receptor y alta por proximidad',
          detail: 'Muchos sistemas Nice rolling code dan de alta mandos desde el botón del receptor o con un mando operativo cerca del motor. Confirme el acceso al receptor y la memoria libre.',
        },
      ],
      bft: [
        {
          title: 'Programación con botón oculto en MITTO 2 / MITTO 4',
          detail: 'Muchos mandos BFT rolling code emplean la pulsación de dos botones o un botón trasero oculto cerca del receptor. Confirme si la instalación permite alta remota o acceso al cuadro.',
        },
        {
          title: 'Variaciones de cuadro de maniobras y receptores',
          detail: 'Los operadores BFT y receptores externos (como referencias Clonix) varían por año y firmware regional. Revisar la etiqueta trasera del mando y la del cuadro afina la muestra.',
        },
        {
          title: 'Número de canales y revisión de carcasa',
          detail: 'Las referencias BFT MITTO abarcan versiones de 2 y 4 botones en varias revisiones. Confirme cuántos canales usa la puerta (total y peatonal) antes de comprar al por mayor.',
        },
      ],
      doorhan: [
        {
          title: 'Carcasa y canales en Transmitter-2 / Transmitter-4',
          detail: 'Las puertas seccionales y correderas DoorHan suelen emplear mandos de 2 o 4 botones en varias revisiones. Envíe fotos por ambas caras para verificar canales y carcasa.',
        },
        {
          title: 'Placa interna del motor frente a receptor externo DHRE',
          detail: 'Aunque muchos equipos DoorHan operan en 433,92 MHz, las placas integradas y los receptores externos pueden variar según región y lote. Revise siempre la etiqueta del receptor.',
        },
        {
          title: 'Alta directa en el motor para código dinámico',
          detail: 'Los repuestos DoorHan de código dinámico suelen memorizarse con el botón CODE o Radio del motor en lugar de clonado directo. Confirme el acceso físico al receptor.',
        },
      ],
      came: [
        {
          title: 'TOP código fijo frente a TAM y TWIN / rolling code',
          detail: 'Los sistemas CAME incluyen TOP 433,92 MHz de código fijo (12/24 bits), serie TAM y líneas TWIN / ATOMO. Coincidir en frecuencia no confirma la familia de codificación.',
        },
        {
          title: 'Identificación de la tarjeta de radio enchufable AF',
          detail: 'Muchos cuadros CAME usan una tarjeta RF extraíble serie AF que define frecuencia y codificación. Una foto de la tarjeta receptora o etiqueta original agiliza la revisión.',
        },
        {
          title: 'Marcado de frecuencia 433,92 MHz frente a 868,35 MHz',
          detail: 'CAME utiliza referencias en 433,92 MHz y 868,35 MHz (como TOP-432 frente a TOP-862). Verifique el marcado exacto y pruebe una muestra antes del pedido al por mayor.',
        },
      ],
      liftmaster: [
        {
          title: 'Color del botón Learn como pista de protocolo',
          detail: 'En muchos motores LiftMaster y Chamberlain, el color del botón Learn (amarillo, morado, rojo/naranja o verde) ayuda a distinguir Security+ 2.0, Security+ 315 MHz y 390 MHz.',
        },
        {
          title: 'Norteamérica (315 / 390 MHz) frente a mercados de exportación',
          detail: 'Las frecuencias y protocolos Security+ cambian mucho entre Norteamérica y modelos internacionales. Indique siempre el país de destino junto a la referencia (como 893MAX).',
        },
        {
          title: 'Repuestos multigeneración frente a generación única',
          detail: 'Algunos mandos originales LiftMaster cubren varias generaciones, mientras que ciertas opciones de posventa apuntan a una familia Learn concreta. Confirmar el motor evita fallos de enlace.',
        },
      ],
    },
  },
  ru: {
    eyebrow: 'Полевая проверка',
    heading: 'Технические нюансы подбора для систем {brand}',
    subtitle: 'Эти проверки помогают дистрибьюторам и монтажникам уточнить радиопротокол до заказа образцов. Это ориентиры идентификации, а не универсальная гарантия совместимости.',
    guidesLabel: 'Связанные руководства',
    guidesHeading: 'Перед заказом тестовых образцов',
    brands: {
      faac: [
        {
          title: 'Режим Master и Slave по светодиоду в SLH',
          detail: 'В системах FAAC SLH с динамическим кодом монтажники по миганию светодиода определяют, является ли исходный пульт Master или Slave, прежде чем планировать запись.',
        },
        {
          title: 'Региональное разделение 433,92 МГц и 868,35 МГц',
          detail: 'Автоматика FAAC выпускается на 433,92 МГц и 868,35 МГц в зависимости от рынка и радиоприёмника (например, серии RP или XR). Всегда сверяйте частоту на корпусе или плате.',
        },
        {
          title: 'Старый фиксированный код (DIP) и SLH rolling code',
          detail: 'Пульты FAAC с фиксированным кодом и DIP-переключателями несовместимы с приёмниками SLH. Фото корпуса с двух сторон и платы исключают отправку неверных образцов.',
        },
      ],
      nice: [
        {
          title: 'Фиксированный код FLO и динамический FLO2R-S / Flor-s',
          detail: 'Классические пульты Nice FLO (обычно синий корпус с DIP-переключателями) используют иной протокол, чем FLO2R-S / Flor-s (чёрный корпус). Одной частоты недостаточно.',
        },
        {
          title: 'Вставной приёмник и поколение платы управления',
          detail: 'В приводах Nice встречаются вставные приёмники (серии OXI, SMXI) и встроенные платы разных поколений. Зафиксируйте маркировку приёмника перед подбором образцов.',
        },
        {
          title: 'Память приёмника и запись рядом с воротами',
          detail: 'Многие системы Nice с динамическим кодом прописывают пульты кнопкой на приёмнике или рабочим пультом возле привода. Уточните доступ к блоку и наличие свободных ячеек.',
        },
      ],
      bft: [
        {
          title: 'Скрытая кнопка записи на MITTO 2 / MITTO 4',
          detail: 'Многие пульты BFT с динамическим кодом запускают запись комбинацией двух кнопок или скрытой кнопкой сзади рядом с приёмником. Уточните, разрешена ли дистанционная запись.',
        },
        {
          title: 'Различия плат управления и внешних приёмников',
          detail: 'Приводы BFT и внешние приёмники (например, линейка Clonix) отличаются по году выпуска и региональной прошивке. Сверяйте маркировку пульта и наклейку блока управления.',
        },
        {
          title: 'Число каналов и ревизия корпуса',
          detail: 'Серия BFT MITTO включает 2- и 4-кнопочные корпуса разных ревизий. Перед оптовой партией уточните число используемых каналов (например, полное открытие и режим калитки).',
        },
      ],
      doorhan: [
        {
          title: 'Корпус и каналы Transmitter-2 / Transmitter-4',
          detail: 'В гаражных и откатных системах DoorHan распространены 2- и 4-кнопочные пульты нескольких ревизий. Пришлите фото с обеих сторон, чтобы согласовать кнопки и корпус.',
        },
        {
          title: 'Встроенная плата привода и внешний приёмник DHRE',
          detail: 'Хотя многие системы DoorHan работают на 433,92 МГц, встроенные платы и внешние приёмники могут различаться по партиям и регионам. Проверьте этикетку приёмника.',
        },
        {
          title: 'Запись динамического кода напрямую в привод',
          detail: 'Сменные пульты DoorHan с динамическим кодом обычно прописываются кнопкой CODE или Radio на приводе, а не копированием с пульта на пульт. Уточните доступ к приводу.',
        },
      ],
      came: [
        {
          title: 'Фиксированный TOP, TAM и динамический TWIN',
          detail: 'Линейки CAME включают фиксированный код TOP 433,92 МГц (12/24 бит), серию TAM и защищённые TWIN / ATOMO. Совпадение частоты не определяет тип кодировки.',
        },
        {
          title: 'Проверка съёмного радиомодуля серии AF',
          detail: 'Во многих блоках CAME частоту и кодировку задаёт вставная радиоплата серии AF. Фото этого модуля или этикетки исходного пульта быстрее всего подтверждает протокол.',
        },
        {
          title: 'Маркировка 433,92 МГц и 868,35 МГц',
          detail: 'У CAME есть модели на 433,92 МГц и 868,35 МГц (например, TOP-432 и TOP-862). Проверьте точную частоту на корпусе и протестируйте образец до оптового заказа.',
        },
      ],
      liftmaster: [
        {
          title: 'Цвет кнопки Learn определяет поколение протокола',
          detail: 'У многих приводов LiftMaster и Chamberlain цвет кнопки Learn (жёлтый, фиолетовый, красный/оранжевый, зелёный) указывает на Security+ 2.0, Security+ 315 МГц или 390 МГц.',
        },
        {
          title: 'Северная Америка (315 / 390 МГц) и экспортные рынки',
          detail: 'Частоты и протоколы Security+ сильно различаются между североамериканскими и международными моделями. Указывайте страну эксплуатации вместе с моделью (например, 893MAX).',
        },
        {
          title: 'Мультипоколенческие и однопротокольные аналоги',
          detail: 'Часть оригинальных пультов LiftMaster поддерживает несколько поколений, а аналоги часто рассчитаны на конкретное семейство Learn. Уточнение модели мотора предотвращает ошибки записи.',
        },
      ],
    },
  },
  fr: {
    eyebrow: 'Vérification terrain',
    heading: 'Points techniques propres aux systèmes {brand}',
    subtitle: 'Ces vérifications aident les distributeurs et installateurs à cerner la génération radio avant de demander des échantillons. Il s’agit d’indices d’identification et non d’une garantie universelle.',
    guidesLabel: 'Guides techniques associés',
    guidesHeading: 'Avant de commander des échantillons',
    brands: {
      faac: [
        {
          title: 'Comportement LED Master / Slave en SLH',
          detail: 'Sur les références FAAC SLH à code tournant, les installateurs vérifient le clignotement de la LED pour distinguer un émetteur Master d’un Slave avant de programmer un autre boîtier.',
        },
        {
          title: 'Répartition régionale 433,92 MHz et 868,35 MHz',
          detail: 'Les motorisations FAAC existent en 433,92 MHz et en 868,35 MHz selon les marchés et cartes réceptrices (séries RP ou XR). Vérifiez toujours la fréquence imprimée.',
        },
        {
          title: 'Ancien code fixe à DIP switch vs code tournant SLH',
          detail: 'Les anciens émetteurs FAAC à code fixe ne sont pas interchangeables avec les récepteurs SLH à code tournant. Des photos recto/verso et du PCB évitent les erreurs d’échantillon.',
        },
      ],
      nice: [
        {
          title: 'FLO code fixe vs FLO2R-S / Flor-s code tournant',
          detail: 'Les télécommandes Nice FLO à code fixe (boîtier bleu à DIP switch) utilisent une autre famille que les FLO2R-S / Flor-s (boîtier noir). La fréquence seule ne suffit pas.',
        },
        {
          title: 'Récepteur embrochable et génération de carte',
          detail: 'Les installations Nice utilisent des récepteurs embrochables (tels qu’OXI ou SMXI) ou des cartes intégrées de générations différentes. Relevez l’étiquette du récepteur avant sélection.',
        },
        {
          title: 'Mémoire récepteur et enregistrement à proximité',
          detail: 'De nombreux systèmes Nice à code tournant enregistrent les émetteurs via le bouton du récepteur ou un émetteur existant près du moteur. Vérifiez l’accès et la mémoire disponible.',
        },
      ],
      bft: [
        {
          title: 'Bouton caché d’apprentissage sur MITTO 2 / MITTO 4',
          detail: 'De nombreuses télécommandes BFT à code tournant utilisent deux boutons simultanés ou un bouton arrière encastré près du récepteur. Confirmez si cet enregistrement est actif.',
        },
        {
          title: 'Versions de platine de commande et récepteurs externes',
          detail: 'Les opérateurs BFT et récepteurs externes (références Clonix) varient selon l’année et le firmware régional. Comparez l’étiquette arrière de l’émetteur et celle de la platine.',
        },
        {
          title: 'Nombre de canaux et révision du boîtier',
          detail: 'Les références BFT MITTO couvrent des versions 2 et 4 boutons sur plusieurs révisions. Confirmez le nombre de canaux actifs (ouverture totale, piéton) avant une commande en gros.',
        },
      ],
      doorhan: [
        {
          title: 'Boîtier et canaux Transmitter-2 / Transmitter-4',
          detail: 'Les portes sectionnelles et portails DoorHan utilisent souvent des émetteurs 2 ou 4 boutons en plusieurs versions. Envoyez des photos recto/verso pour aligner les touches.',
        },
        {
          title: 'Carte moteur interne vs récepteur externe DHRE',
          detail: 'Même si de nombreux systèmes DoorHan fonctionnent autour de 433,92 MHz, cartes internes et récepteurs externes varient par lot et région. Vérifiez toujours l’étiquette du récepteur.',
        },
        {
          title: 'Enregistrement direct sur le moteur en code dynamique',
          detail: 'Les remplacements DoorHan à code dynamique s’enregistrent généralement avec le bouton CODE ou Radio du moteur plutôt que par copie directe. Confirmez l’accès physique au moteur.',
        },
      ],
      came: [
        {
          title: 'TOP code fixe vs TAM vs TWIN / code tournant',
          detail: 'Les systèmes CAME regroupent le TOP 433,92 MHz code fixe (12/24 bits), la série TAM et les gammes TWIN / ATOMO. Une fréquence identique ne garantit pas le même codage.',
        },
        {
          title: 'Identification de la carte radio embrochable AF',
          detail: 'De nombreuses cartes CAME reposent sur un module RF amovible série AF qui fixe fréquence et codage. Une photo de ce module ou de l’étiquette d’origine accélère la vérification.',
        },
        {
          title: 'Marquage 433,92 MHz vs 868,35 MHz',
          detail: 'CAME propose des références en 433,92 MHz et en 868,35 MHz (comme TOP-432 face à TOP-862). Vérifiez la fréquence exacte et validez un échantillon sur l’opérateur cible.',
        },
      ],
      liftmaster: [
        {
          title: 'Couleur du bouton Learn comme indice de protocole',
          detail: 'Sur de nombreux moteurs LiftMaster et Chamberlain, la couleur du bouton Learn (jaune, violet, rouge/orange ou vert) distingue Security+ 2.0, Security+ 315 MHz et 390 MHz.',
        },
        {
          title: 'Amérique du Nord (315 / 390 MHz) vs marchés export',
          detail: 'Les fréquences et protocoles Security+ diffèrent fortement entre l’Amérique du Nord et les versions internationales. Indiquez toujours le pays cible avec la référence (ex. 893MAX).',
        },
        {
          title: 'Remplacements multigénération vs génération unique',
          detail: 'Certains émetteurs d’origine LiftMaster couvrent plusieurs générations, tandis que des alternatives visent une famille Learn précise. Confirmer le modèle moteur évite les échecs d’appairage.',
        },
      ],
    },
  },
};

export const brandRelatedGuideSlugs: Record<BrandGuideSlug, [string, string, string]> = {
  faac: [
    'third-party-rf-remote-brand-receiver-pairing',
    'fixed-code-vs-rolling-code-identify-gate-remote',
    'rf-remote-pairing-field-checklist',
  ],
  nice: [
    'third-party-rf-remote-brand-receiver-pairing',
    'why-rolling-code-remotes-resist-copying',
    'rf-remote-pairing-field-checklist',
  ],
  bft: [
    'third-party-rf-remote-brand-receiver-pairing',
    'fixed-code-vs-rolling-code-identify-gate-remote',
    'rf-remote-buttons-not-working',
  ],
  doorhan: [
    'third-party-rf-remote-brand-receiver-pairing',
    'rf-remote-pairing-field-checklist',
    'rf-remote-buttons-not-working',
  ],
  came: [
    'third-party-rf-remote-brand-receiver-pairing',
    'fixed-code-vs-rolling-code-identify-gate-remote',
    'why-rolling-code-remotes-resist-copying',
  ],
  liftmaster: [
    'third-party-rf-remote-brand-receiver-pairing',
    'rf-remote-pairing-field-checklist',
    'rf-remote-buttons-not-working',
  ],
};
