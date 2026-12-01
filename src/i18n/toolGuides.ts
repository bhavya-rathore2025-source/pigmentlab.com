import type { SupportedLanguage } from './ui';

export interface JumpLinkItem {
  href: string;
  label: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface MixBrownCard {
  title: string;
  text: string;
}

export interface ModularGuideCopy {
  howToTitle: string;
  howToIntro: string;
  steps: StepItem[];
  inlineLinkPrompt: string;
  inlineLinkText: string;
  inlineLinkPath: '/color-wheel' | '/mix';
}

export interface BrownGuideCopy {
  heading: string;
  intro: string;
  cards: [MixBrownCard, MixBrownCard, MixBrownCard];
}

export interface HarmonyGuideCopy {
  heading: string;
  body: string;
}

export const aboutJumpLinks: Record<SupportedLanguage, JumpLinkItem[]> = {
  de: [
    { href: '#mission', label: 'Mission' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#scientific-references', label: 'Wissenschaftliche Quellen' },
    { href: '#explore-tools', label: 'Farbwerkzeuge' },
  ],
  en: [
    { href: '#mission', label: 'Mission' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#scientific-references', label: 'Scientific References' },
    { href: '#explore-tools', label: 'Color Tools' },
  ],
  fr: [
    { href: '#mission', label: 'Mission' },
    { href: '#rgb-vs-kubelka-munk', label: 'RVB vs Kubelka-Munk' },
    { href: '#scientific-references', label: 'Sources scientifiques' },
    { href: '#explore-tools', label: 'Outils' },
  ],
  pt: [
    { href: '#mission', label: 'Missão' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#scientific-references', label: 'Fontes Científicas' },
    { href: '#explore-tools', label: 'Ferramentas' },
  ],
  es: [
    { href: '#mission', label: 'Misión' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#scientific-references', label: 'Referencias' },
    { href: '#explore-tools', label: 'Herramientas' },
  ],
  ru: [
    { href: '#mission', label: 'Миссия' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB и Кубелка-Мунк' },
    { href: '#scientific-references', label: 'Источники' },
    { href: '#explore-tools', label: 'Инструменты' },
  ],
  ja: [
    { href: '#mission', label: 'ミッション' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs クベルカ・ムンク' },
    { href: '#scientific-references', label: '科学的参考文献' },
    { href: '#explore-tools', label: '色彩ツール' },
  ],
};

export const extraMixBrownSections: Partial<Record<SupportedLanguage, BrownGuideCopy>> = {
  en: {
    heading: '3. How to Mix Brown Paint: Best Pigment Ratios',
    intro:
      'Mixing brown from primary or complementary paints is one of the most frequent studio questions. Because brown is a balanced neutral rather than a primary hue, try these three reliable recipes in the simulator:',
    cards: [
      {
        title: 'Method A: 3 Primaries',
        text: 'Blend Red + Yellow + Blue in roughly equal parts. Bias toward Yellow for warm ochre brown or toward Red for chestnut.',
      },
      {
        title: 'Method B: Complementaries',
        text: 'Mix opposite hues such as Red + Green or Blue + Orange. Complementary pigment pairs neutralize cleanly into natural earth browns.',
      },
      {
        title: 'Method C: Tint & Deepen',
        text: 'Add Titanium White for beige and sand tones, or a touch of Ultramarine Blue instead of black for rich dark chocolate browns.',
      },
    ],
  },
  es: {
    heading: '3. Cómo mezclar colores para obtener marrón',
    intro:
      'Saber qué colores mezclar para obtener marrón es clave en pintura artística y decoración. Al no ser un color primario, puedes lograrlo con estas tres fórmulas:',
    cards: [
      {
        title: 'Método A: 3 Primarios',
        text: 'Combina Rojo + Amarillo + Azul en proporciones equilibradas. Añade más Amarillo para tonos ocre o más Rojo para marrón castaño.',
      },
      {
        title: 'Método B: Complementarios',
        text: 'Mezcla parejas opuestas como Rojo + Verde o Azul + Naranja para lograr un marrón tierra natural sin aspecto grisáceo.',
      },
      {
        title: 'Método C: Aclarar y Oscurecer',
        text: 'Usa Blanco Titanio para tonos beige y arena, o Azul Ultramar en lugar de negro para marrones chocolate profundos.',
      },
    ],
  },
  ru: {
    heading: '3. Как смешать краски, чтобы получить коричневый цвет',
    intro:
      'Коричневый не входит в число основных цветов, поэтому художники получают его сбалансированным смешиванием пигментов. Попробуйте три классических рецепта:',
    cards: [
      {
        title: 'Способ 1: 3 основных цвета',
        text: 'Смешайте Красный + Желтый + Синий в близких пропорциях. Больше желтого даст теплую охру, больше красного — каштановый оттенок.',
      },
      {
        title: 'Способ 2: Комплементарные пары',
        text: 'Соедините противоположные цвета: Красный + Зеленый или Синий + Оранжевый. Это дает благородный природный коричневый тон.',
      },
      {
        title: 'Способ 3: Оттенки и глубина',
        text: 'Добавьте Титановые белила для бежевых тонов и немного Ультрамарина вместо черного для глубокого шоколадного цвета.',
      },
    ],
  },
  ja: {
    heading: '3. 3原色や補色を使った茶色の調色レシピ',
    intro:
      '絵の具で自然な茶色を作るには、複数の色をバランスよく混ぜ合わせる必要があります。シミュレーターで次の3つの配合パターンをお試しください。',
    cards: [
      {
        title: '方法1：3原色のブレンド（赤＋黄＋青）',
        text: '赤・黄・青をほぼ均等にブレンドします。黄色を多めにすると温かみのある黄土色（オーカー）、赤を多めにすると赤褐色（チェスナット）になります。',
      },
      {
        title: '方法2：補色同士の組み合わせ',
        text: '赤＋緑、あるいは青＋オレンジなど、向かい合う補色ペアを合わせると、濁らずに自然なアースブラウン（土色）が作れます。',
      },
      {
        title: '方法3：明度・深みの調整',
        text: 'チタニウムホワイトを加えてベージュやサンドカラーに、黒の代わりにウルトラマリンブルーを少量加えて濃厚なチョコレートブラウンに調整できます。',
      },
    ],
  },
};

export const extraWheelHarmonySections: Partial<Record<SupportedLanguage, HarmonyGuideCopy>> = {
  es: {
    heading: '3. Armonías complementarias y contraste simultáneo',
    body: 'Los colores complementarios ocupan posiciones opuestas a 180 grados en la rueda de color. En el círculo de Itten (RYB), Rojo y Verde o Azul y Naranja intensifican mutuamente su luminosidad mediante contraste simultáneo, lo que los hace ideales para botones de acción, señales visuales y puntos focales.',
  },
  ru: {
    heading: '3. Комплементарные гармонии и одновременный контраст',
    body: 'Комплементарные (дополнительные) цвета расположены напротив друг друга под углом 180 градусов. В круге Иттена (RYB) пары Красный–Зеленый и Синий–Оранжевый усиливают взаимную яркость за счет одновременного контраста, помогая выделить ключевые акценты и кнопки интерфейса.',
  },
  ja: {
    heading: '3. 補色と幾何学的ハーモニーの仕組み',
    body: 'カラーホイール上で向かい合う180度の色同士は「補色（コンプリメンタリー）」と呼ばれます。イッテンRYBにおける赤と緑、青とオレンジはお互いの鮮やかさを最も引き立て合う同時対比効果を持ち、CTAボタンやアクセントカラーの設計に最適です。',
  },
};

export const mixModularGuide: Record<SupportedLanguage, ModularGuideCopy> = {
  de: {
    howToTitle: '4. Schritt-für-Schritt: Farben realistisch mischen & CSS exportieren',
    howToIntro: 'So berechnen Sie in wenigen Sekunden exakte Farbmischungen und barrierefreie Web-Codes:',
    steps: [
      {
        title: 'Mischmodus wählen',
        description: 'Wählen Sie „Echte Farbe (RYB)“ für physikalische Kubelka-Munk-Pigmentoptik oder „Modernes Web (OKLCH)“ für CSS color-mix() Verläufe.',
      },
      {
        title: 'Pigmente oder HEX-Codes laden',
        description: 'Fügen Sie bis zu 6 Farb-Slots hinzu, tippen Sie eigene HEX-Werte ein oder klicken Sie auf klassische Künstler-Pigmente wie Phthaloblau und Kadmiumgelb.',
      },
      {
        title: 'Mischverhältnis mit Reglern dosieren',
        description: 'Verschieben Sie die Prozent-Regler von 1% bis 100%, um genaue Mischrezepte in Echtzeit zu simulieren.',
      },
      {
        title: 'WCAG-Kontrast prüfen & Code kopieren',
        description: 'Kontrollieren Sie die Live-UI-Vorschau samt WCAG 2.1 AA/AAA Wertung und kopieren Sie HEX, RGB, HSL, CMYK, OKLCH oder CSS-Code.',
      },
    ],
    inlineLinkPrompt: 'Sie möchten harmonische Gegenfarben oder den exakten Komplementärton zum Abdunkeln finden?',
    inlineLinkText: 'Zum interaktiven Farbkreis nach Johannes Itten wechseln →',
    inlineLinkPath: '/color-wheel',
  },
  en: {
    howToTitle: '3. Step-by-Step: How to Mix Colors Online with Real Paint Physics',
    howToIntro: 'Follow these four steps to simulate physical pigment mixing and generate production CSS:',
    steps: [
      {
        title: 'Select a Blend Mode',
        description: 'Pick "Real Paint (RYB)" for Kubelka-Munk pigment absorption, "Modern Web (OKLCH)" for CSS color-mix(), or RGB/CMYK modes.',
      },
      {
        title: 'Load Pigments or Custom HEX Codes',
        description: 'Add up to 6 color slots, paste custom HEX codes, or load studio oil pigments like Phthalo Blue and Cadmium Yellow.',
      },
      {
        title: 'Dial Proportion Sliders (1%–100%)',
        description: 'Drag each slot slider to test exact ratios and watch the mixed swatch and parts recipe update instantaneously.',
      },
      {
        title: 'Validate WCAG Contrast & Export Code',
        description: 'Inspect the live UI component preview, check WCAG 2.1 AA/AAA scores, and copy HEX, RGB, HSL, CMYK, OKLCH, or CSS snippets.',
      },
    ],
    inlineLinkPrompt: 'Want to pick true complementary pairs to neutralize or shade your mixture?',
    inlineLinkText: 'Open the Johannes Itten Bauhaus Color Wheel →',
    inlineLinkPath: '/color-wheel',
  },
  fr: {
    howToTitle: '4. Étape par étape : réussir votre mélange de couleur en ligne',
    howToIntro: 'Suivez ces quatre étapes pour simuler des mélanges réalistes et exporter vos codes couleur :',
    steps: [
      {
        title: 'Choisir le mode de mélange',
        description: 'Sélectionnez « Peinture réelle (RYB) » pour l’optique soustractive Kubelka-Munk ou « Web moderne (OKLCH) » pour CSS color-mix().',
      },
      {
        title: 'Charger des pigments ou codes HEX',
        description: 'Ajoutez jusqu’à 6 couleurs, collez un code HEX ou cliquez sur des pigments d’artiste comme le Bleu Phtalo et le Jaune Cadmium.',
      },
      {
        title: 'Ajuster les proportions (1%–100%)',
        description: 'Faites glisser chaque curseur pour doser précisément chaque pigment en temps réel.',
      },
      {
        title: 'Vérifier le contraste WCAG et copier',
        description: 'Validez la lisibilité WCAG 2.1 AA/AAA et copiez instantanément les formats HEX, RGB, HSL, CMYK, OKLCH ou CSS.',
      },
    ],
    inlineLinkPrompt: 'Besoin de repérer les couleurs complémentaires exactes pour vos nuances ?',
    inlineLinkText: 'Explorer la roue chromatique de Johannes Itten →',
    inlineLinkPath: '/color-wheel',
  },
  pt: {
    howToTitle: '4. Passo a passo: como simular mistura de cores e gerar CSS',
    howToIntro: 'Veja como calcular proporções fiéis de tintas e códigos web em segundos:',
    steps: [
      {
        title: 'Escolha o modo de mistura',
        description: 'Selecione "Tinta Real (RYB)" para física subtrativa Kubelka-Munk ou "Web Moderna (OKLCH)" para CSS color-mix().',
      },
      {
        title: 'Adicione pigmentos ou códigos HEX',
        description: 'Use até 6 slots de cores, digite códigos HEX ou clique nos pigmentos clássicos como Azul Phthalo e Amarelo Cádmio.',
      },
      {
        title: 'Ajuste os controles de proporção',
        description: 'Deslize cada porcentagem de 1% a 100% para testar receitas exatas de mistura em tempo real.',
      },
      {
        title: 'Valide o contraste WCAG e exporte',
        description: 'Confira a prévia de componentes UI com pontuação WCAG 2.1 AA/AAA e copie HEX, RGB, HSL, CMYK, OKLCH ou CSS.',
      },
    ],
    inlineLinkPrompt: 'Quer encontrar cores complementares perfeitas para neutralizar ou harmonizar sua mistura?',
    inlineLinkText: 'Abrir o Círculo Cromático de Johannes Itten →',
    inlineLinkPath: '/color-wheel',
  },
  es: {
    howToTitle: '4. Paso a paso: cómo mezclar colores online con física real',
    howToIntro: 'Sigue estos cuatro pasos para simular pigmentos físicos y obtener códigos listos para producción:',
    steps: [
      {
        title: 'Selecciona el modo de mezcla',
        description: 'Elige «Pintura Real (RYB)» para óptica sustractiva Kubelka-Munk o «Web Moderna (OKLCH)» para CSS color-mix().',
      },
      {
        title: 'Carga pigmentos o códigos HEX',
        description: 'Añade hasta 6 colores, introduce valores HEX personalizados o haz clic en pigmentos clásicos como Azul Ftalocianina y Amarillo Cadmio.',
      },
      {
        title: 'Ajusta las proporciones (1%–100%)',
        description: 'Mueve los deslizadores para probar porcentajes exactos y ver la receta resultante en vivo.',
      },
      {
        title: 'Revisa el contraste WCAG y exporta',
        description: 'Comprueba la vista previa UI con notas WCAG 2.1 AA/AAA y copia HEX, RGB, HSL, CMYK, OKLCH o CSS.',
      },
    ],
    inlineLinkPrompt: '¿Necesitas encontrar el color complementario exacto para neutralizar tu mezcla?',
    inlineLinkText: 'Explorar la Rueda de Color de Johannes Itten →',
    inlineLinkPath: '/color-wheel',
  },
  ru: {
    howToTitle: '4. Пошаговая инструкция: как смешать цвета онлайн и получить код',
    howToIntro: 'Выполните четыре простых шага для точного физического смешивания красок:',
    steps: [
      {
        title: 'Выберите режим смешивания',
        description: 'Используйте «Краски (RYB)» для физической модели Кубелки-Мунка или «Web (OKLCH)» для генерации CSS color-mix().',
      },
      {
        title: 'Выберите пигменты или HEX-коды',
        description: 'Добавьте до 6 слотов, введите свой HEX-код или выберите готовые художественные пигменты из палитры.',
      },
      {
        title: 'Настройте пропорции (1%–100%)',
        description: 'Передвигайте ползунки процентного соотношения, чтобы подобрать идеальную формулу оттенка.',
      },
      {
        title: 'Проверьте контраст WCAG и скопируйте код',
        description: 'Оцените вид оттенка в UI-компонентах с рейтингом WCAG 2.1 и скопируйте HEX, RGB, HSL, CMYK, OKLCH или CSS.',
      },
    ],
    inlineLinkPrompt: 'Хотите подобрать точный комплементарный оттенок или гармоничную палитру?',
    inlineLinkText: 'Открыть цветовой круг Иоганнеса Иттена →',
    inlineLinkPath: '/color-wheel',
  },
  ja: {
    howToTitle: '4. ツールの使い方とCSSコード書き出し手順',
    howToIntro: '4つのステップで物理的な光吸収を計算し、Web用コードを生成できます:',
    steps: [
      {
        title: 'ブレンドモードを選択',
        description: '絵の具の光吸収を再現する「絵の具（RYB）」、CSS color-mix()用の「モダンWeb（OKLCH）」、RGBやCMYKから選択します。',
      },
      {
        title: '顔料またはHEXコードを指定',
        description: '最大6色までスロットを追加可能。お好みのHEXコードを入力するか、プルシャンブルーやカドミウムイエローなどの絵の具プリセットを選択します。',
      },
      {
        title: 'スライダーで配合比率を調整（1%〜100%）',
        description: '各スロットのスライダーを動かして比率を変更すると、結果のスウォッチと配合レシピがリアルタイムに更新されます。',
      },
      {
        title: 'WCAGコントラスト検証とコードコピー',
        description: 'UIコンポーネントプレビューで視認性を確認し、WCAG 2.1 AA/AAA判定をチェック。HEX、RGB、HSL、CMYK、OKLCH、CSSコードをコピーできます。',
      },
    ],
    inlineLinkPrompt: '調和する補色やカラーパレットもあわせて探したいですか？',
    inlineLinkText: 'ヨハネス・イッテン12色ホイールを開く →',
    inlineLinkPath: '/color-wheel',
  },
};

export const wheelModularGuide: Record<SupportedLanguage, ModularGuideCopy> = {
  de: {
    howToTitle: '5. Schritt-für-Schritt: Harmonie-Paletten im Farbkreis erstellen',
    howToIntro: 'So nutzen Sie den Johannes Itten Farbkreis für Design, Malerei und Barrierefreiheit:',
    steps: [
      {
        title: 'Farbkreis-Modell wählen (Itten RYB oder RGB)',
        description: 'Wechseln Sie per 1-Klick zwischen dem traditionellen Bauhaus-Künstlerkreis (Rot gegenüber Grün) und dem digitalen RGB-Farbrad.',
      },
      {
        title: 'Harmonieregel auswählen',
        description: 'Wählen Sie zwischen Komplementär, Analog, Triadisch, Tetradisch, Split-Komplementär oder Monochromatisch.',
      },
      {
        title: 'Basisfarbe am Rad drehen oder HEX eingeben',
        description: 'Ziehen Sie den Knoten direkt über das Farbrad oder stellen Sie Farbton, Sättigung, Helligkeit und Basis-HEX exakt ein.',
      },
      {
        title: 'Barrierefreiheit prüfen & Tokens exportieren',
        description: 'Testen Sie die Palette mit der WCAG 2.1 Kontrast-Matrix sowie dem Farbenblindheit-Simulator und exportieren Sie Tailwind v4, CSS oder SVG.',
      },
    ],
    inlineLinkPrompt: 'Sie möchten zwei Harmoniefarben aus dem Farbkreis physikalisch miteinander vermischen?',
    inlineLinkText: 'Im subtraktiven Farben-Mischen-Simulator testen →',
    inlineLinkPath: '/mix',
  },
  en: {
    howToTitle: '5. Step-by-Step: How to Build Accessible Color Wheel Palettes',
    howToIntro: 'Create balanced Bauhaus or digital palettes with verified contrast in four quick steps:',
    steps: [
      {
        title: 'Toggle Artist RYB or Digital RGB',
        description: 'Switch between Johannes Itten’s 12-hue Bauhaus artist wheel (Red opposite Green) and the standard digital RGB wheel.',
      },
      {
        title: 'Pick a Geometric Harmony Rule',
        description: 'Select Complementary, Analogous, Triadic, Tetradic, Split-Complementary, or Monochromatic palette angles.',
      },
      {
        title: 'Rotate the Wheel or Enter a Base HEX',
        description: 'Drag the interactive canvas marker or dial exact Hue, Saturation, Lightness, and Base HEX controls.',
      },
      {
        title: 'Audit Accessibility & Export Tokens',
        description: 'Check WCAG 2.1 contrast scores, preview Protanopia/Deuteranopia/Tritanopia vision, and export Tailwind CSS, CSS vars, or SVG.',
      },
    ],
    inlineLinkPrompt: 'Want to see how two complementary colors from your palette actually mix as real paint?',
    inlineLinkText: 'Test your palette in the Subtractive Color Mixer →',
    inlineLinkPath: '/mix',
  },
  fr: {
    howToTitle: '4. Étape par étape : créer une palette avec la roue chromatique',
    howToIntro: 'Composez des harmonies équilibrées et accessibles en quatre étapes simples :',
    steps: [
      {
        title: 'Choisir le modèle Itten (RYB) ou RGB',
        description: 'Basculez en 1 clic entre le cercle artistique du Bauhaus (Rouge opposé au Vert) et la roue numérique RVB.',
      },
      {
        title: 'Sélectionner une règle d’harmonie',
        description: 'Choisissez Complémentaire, Analogue, Triadique, Tétradique, Split-Complémentaire ou Monochromatique.',
      },
      {
        title: 'Ajuster la teinte sur le cercle',
        description: 'Faites pivoter le curseur sur le canevas interactif ou saisissez directement un code HEX de base.',
      },
      {
        title: 'Tester l’accessibilité et exporter',
        description: 'Vérifiez les ratios WCAG 2.1 et les simulations de daltonisme, puis exportez en Tailwind CSS, variables CSS ou SVG.',
      },
    ],
    inlineLinkPrompt: 'Vous souhaitez voir ce que donne le mélange physique de deux teintes de votre palette ?',
    inlineLinkText: 'Ouvrir le simulateur de mélange de couleurs →',
    inlineLinkPath: '/mix',
  },
  pt: {
    howToTitle: '4. Passo a passo: como montar paletas no círculo cromático',
    howToIntro: 'Crie combinações harmônicas e acessíveis em quatro passos rápidos:',
    steps: [
      {
        title: 'Alterne entre Itten RYB e RGB Digital',
        description: 'Escolha em 1 clique o círculo artístico de Johannes Itten (Vermelho oposto ao Verde) ou o modelo digital de tela.',
      },
      {
        title: 'Selecione a regra de harmonia',
        description: 'Combine cores Complementares, Análogas, Triádicas, Tetrádicas, Meio-Complementares ou Monocromáticas.',
      },
      {
        title: 'Gire o marcador ou insira o HEX',
        description: 'Arraste o ponto no círculo interativo ou ajuste matiz, saturação, luminosidade e código HEX base.',
      },
      {
        title: 'Valide contraste WCAG e exporte',
        description: 'Teste a leitura na matriz WCAG 2.1, simule daltonismo e baixe em SVG, variáveis CSS ou Tailwind.',
      },
    ],
    inlineLinkPrompt: 'Quer testar como as cores escolhidas no círculo se misturam como tinta real?',
    inlineLinkText: 'Abrir o Simulador de Mistura de Cores →',
    inlineLinkPath: '/mix',
  },
  es: {
    howToTitle: '4. Paso a paso: cómo crear paletas en la rueda de color',
    howToIntro: 'Calcula combinaciones equilibradas y accesibles en cuatro pasos:',
    steps: [
      {
        title: 'Elige entre modo Itten RYB o RGB',
        description: 'Cambia con 1 clic entre el círculo artístico de Johannes Itten (Rojo frente a Verde) y la rueda digital RGB.',
      },
      {
        title: 'Selecciona una regla de armonía',
        description: 'Elige esquemas Complementarios, Análogos, Triádicos, Tetrádicos, Complementarios Divididos o Monocromáticos.',
      },
      {
        title: 'Gira la rueda o introduce un HEX',
        description: 'Arrastra el nodo interactivo o ajusta matiz, saturación, luminosidad y código HEX base.',
      },
      {
        title: 'Audita accesibilidad y exporta',
        description: 'Verifica la matriz WCAG 2.1, simula daltonismo y exporta en Tailwind CSS, variables CSS o SVG.',
      },
    ],
    inlineLinkPrompt: '¿Quieres comprobar qué color resulta al mezclar físicamente los tonos de tu paleta?',
    inlineLinkText: 'Probar en el Simulador de Mezcla de Colores →',
    inlineLinkPath: '/mix',
  },
  ru: {
    howToTitle: '4. Пошаговая инструкция: как подобрать палитру на цветовом круге',
    howToIntro: 'Соберите сбалансированную и доступную цветовую схему за четыре шага:',
    steps: [
      {
        title: 'Выберите модель круга (Иттен RYB или RGB)',
        description: 'Переключайтесь в 1 клик между классическим художественным кругом Иттена (Красный напротив Зеленого) и экранным RGB.',
      },
      {
        title: 'Укажите правило цветовой гармонии',
        description: 'Выберите комплементарную, аналоговую, триадную, тетрадную, сплит-комплементарную или монохромную схему.',
      },
      {
        title: 'Поверните маркер или введите HEX',
        description: 'Вращайте точку на круге или точно задавайте оттенок, насыщенность, светлоту и базовый HEX-код.',
      },
      {
        title: 'Проверьте контрастность и экспортируйте',
        description: 'Оцените показатели WCAG 2.1, режим симуляции дальтонизма и скачайте код для Tailwind CSS, CSS-переменных или SVG.',
      },
    ],
    inlineLinkPrompt: 'Хотите проверить, как выбранные на круге цвета смешаются как реальные краски?',
    inlineLinkText: 'Перейти в симулятор смешивания цветов →',
    inlineLinkPath: '/mix',
  },
  ja: {
    howToTitle: '5. 配色パレットの作成手順',
    howToIntro: 'ヨハネス・イッテンの幾何学調和を使って、コントラスト検証済みの配色を作成する手順:',
    steps: [
      {
        title: 'カラーモデルを選択（イッテンRYBまたはRGB）',
        description: '赤の対面が緑になる伝統的なバウハウスRYBモデルと、デジタル画面用のRGBホイールを1クリックで切り替えられます。',
      },
      {
        title: '配色ルール（ハーモニー）を選択',
        description: '補色（対照色）、類似色、トライアド（3色）、テトラード（4色）、スプリット補色、モノクロマティックから選択します。',
      },
      {
        title: 'ノードをドラッグまたはHEX入力',
        description: 'キャンバス上のノードを回転させてベースカラーを決定するか、色相・彩度・明度スライダーやHEXコードで精密に指定します。',
      },
      {
        title: 'アクセシビリティ検証とトークン書き出し',
        description: 'WCAG 2.1コントラストマトリクスと色覚シミュレーターで可読性を確認し、Tailwind CSS v4、CSS変数、SVGパレットをエクスポートします。',
      },
    ],
    inlineLinkPrompt: '選んだ配色を、実際の絵の具のように物理的にブレンドして試したいですか？',
    inlineLinkText: '減法混色シミュレーターで試す →',
    inlineLinkPath: '/mix',
  },
};

export interface AboutPageCopy {
  problemHeading: string;
  problemSubheading: string;
  rgbBadge: string;
  rgbTitle: string;
  rgbBody: string;
  kmBadge: string;
  kmTitle: string;
  kmBody: string;
}

export const aboutBodyContent: Record<SupportedLanguage, AboutPageCopy> = {
  de: {
    problemHeading: 'Das Problem mit herkömmlichen Farbtools',
    problemSubheading: 'Warum wirken digitale Farbwähler im Vergleich zu echten Öl-, Gouache- und Acrylfarben so künstlich?',
    rgbBadge: '✕ Lineares RGB-Mitteln',
    rgbTitle: 'Monitore emittieren Photonen (Licht)',
    rgbBody: 'Standard-Monitore strahlen Licht aus. Wer Blau (0, 0, 255) und Gelb (255, 255, 0) in Standardsoftware mischt, erhält mathematisch grauen Schlamm (#808080).',
    kmBadge: '✓ PigmentLab Subtraktive Physik',
    kmTitle: 'Kubelka-Munk Spektralabsorption',
    kmBody: 'Echte Farbpigmente absorbieren (verschlucken) Lichtteilchen. PigmentLab simuliert diesen Vorgang exakt: Blau und Gelb ergeben strahlendes Grün!',
  },
  en: {
    problemHeading: 'The Problem with Standard Digital Color Tools',
    problemSubheading: 'Why do digital color pickers feel so artificial compared to real oils, gouache, and acrylics?',
    rgbBadge: '✕ Standard RGB Averaging',
    rgbTitle: 'Linear RGB Math (Light Emitted)',
    rgbBody: 'Standard computer monitors emit photons. When you mix Blue (0, 0, 255) and Yellow (255, 255, 0) in traditional software, the mathematical average lands on dull grey (#808080).',
    kmBadge: '✓ PigmentLab Subtractive Physics',
    kmTitle: 'Kubelka-Munk Spectral Absorption',
    kmBody: 'Physical pigments absorb specific wavelengths of light. PigmentLab simulates this subtractive behavior, producing luminous emerald green when blending Blue and Yellow.',
  },
  fr: {
    problemHeading: 'Le problème des outils couleur numériques classiques',
    problemSubheading: 'Pourquoi les sélecteurs numériques paraissent-ils artificiels face aux vraies peintures à l’huile, gouache ou acrylique ?',
    rgbBadge: '✕ Moyenne RVB linéaire',
    rgbTitle: 'Les écrans émettent de la lumière',
    rgbBody: 'Les moniteurs émettent des photons. En mélangeant Bleu (0, 0, 255) et Jaune (255, 255, 0) dans un logiciel classique, la moyenne arithmétique donne un gris terne (#808080).',
    kmBadge: '✓ Physique soustractive PigmentLab',
    kmTitle: 'Absorption spectrale de Kubelka-Munk',
    kmBody: 'Les pigments physiques absorbent certaines longueurs d’onde. PigmentLab modélise cette optique soustractive pour produire un vert émeraude éclatant à partir du Bleu et du Jaune.',
  },
  pt: {
    problemHeading: 'O problema das ferramentas digitais tradicionais de cor',
    problemSubheading: 'Por que os seletores digitais parecem artificiais quando comparados a tintas reais de óleo, guache ou acrílica?',
    rgbBadge: '✕ Média linear RGB',
    rgbTitle: 'Monitores emitem luz (modelo aditivo)',
    rgbBody: 'Telas de computador emitem fótons. Ao misturar Azul (0, 0, 255) e Amarelo (255, 255, 0) em editores comuns, a média matemática resulta em cinza opaco (#808080).',
    kmBadge: '✓ Física subtrativa PigmentLab',
    kmTitle: 'Absorção espectral de Kubelka-Munk',
    kmBody: 'Pigmentos físicos absorvem comprimentos de onda específicos da luz. A PigmentLab simula essa absorção subtrativa, gerando um verde esmeralda vivo ao unir Azul e Amarelo.',
  },
  es: {
    problemHeading: 'El problema de las herramientas digitales de color convencionales',
    problemSubheading: '¿Por qué los selectores digitales resultan artificiales frente a los óleos, acrílicos y acuarelas reales?',
    rgbBadge: '✕ Promedio lineal RGB',
    rgbTitle: 'Las pantallas emiten fotones (luz)',
    rgbBody: 'Los monitores convencionales suman luz. Cuando mezclas Azul (0, 0, 255) y Amarillo (255, 255, 0) en software tradicional, el promedio matemático produce un gris apagado (#808080).',
    kmBadge: '✓ Física sustractiva PigmentLab',
    kmTitle: 'Absorción espectral de Kubelka-Munk',
    kmBody: 'Los pigmentos físicos absorben longitudes de onda concretas. PigmentLab simula este comportamiento sustractivo para generar un verde esmeralda vibrante al mezclar Azul y Amarillo.',
  },
  ru: {
    problemHeading: 'В чем проблема обычных цифровых инструментов цвета',
    problemSubheading: 'Почему экранные палитры ведут себя неестественно по сравнению с настоящими масляными, гуашевыми и акриловыми красками?',
    rgbBadge: '✕ Линейное усреднение RGB',
    rgbTitle: 'Мониторы излучают свет (аддитивная модель)',
    rgbBody: 'Обычные дисплеи складывают световые каналы. При смешивании Синего (0, 0, 255) и Желтого (255, 255, 0) в стандартных редакторах математическое среднее дает тусклый серый (#808080).',
    kmBadge: '✓ Субтрактивная физика PigmentLab',
    kmTitle: 'Спектральное поглощение Кубелки-Мунка',
    kmBody: 'Реальные пигменты поглощают определенные длины волн света. PigmentLab точно моделирует этот процесс, позволяя получить чистый изумрудно-зеленый из Синего и Желтого.',
  },
  ja: {
    problemHeading: '従来のデジタル色彩ツールが抱える課題',
    problemSubheading: 'なぜ一般的な画面のカラーピッカーは、本物の油絵具やアクリル絵の具と違って不自然に見えるのか？',
    rgbBadge: '✕ 単純なRGB線形平均',
    rgbTitle: 'モニターは光（フォトン）を発光する',
    rgbBody: '一般的なディスプレイは光を加法混色します。標準的なソフトウェアで青（0, 0, 255）と黄（255, 255, 0）を混ぜると、数学的平均は濁った暗い灰色（#808080）になってしまいます。',
    kmBadge: '✓ PigmentLabの減法混色物理',
    kmTitle: 'クベルカ・ムンク分光吸収モデル',
    kmBody: '本物の絵の具の顔料は特定の光の波長を吸収（カット）します。PigmentLabはこの減法混色プロセスを正確に再現するため、青と黄色を混ぜると本物の絵の具と同じ鮮やかなエメラルドグリーンが生まれます。',
  },
};

