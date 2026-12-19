import type { SupportedLanguage } from './ui';

export interface JumpLinkItem {
  href: string;
  label: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface ModularGuideCopy {
  howToTitle: string;
  howToIntro: string;
  steps: StepItem[];
  inlineLinkPrompt: string;
  inlineLinkText: string;
  inlineLinkPath: '/color-wheel' | '/mix';
}

export interface HarmonyGuideCopy {
  heading: string;
  body: string;
}

export const aboutJumpLinks: Record<SupportedLanguage, JumpLinkItem[]> = {
  de: [
    { href: '#our-story', label: 'Unsere Geschichte' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#our-principles', label: 'Grundsätze' },
    { href: '#our-team', label: 'Unser Team' },
    { href: '#scientific-references', label: 'Wissenschaftliche Quellen' },
  ],
  en: [
    { href: '#our-story', label: 'Our Story' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#our-principles', label: 'Principles' },
    { href: '#our-team', label: 'Our Team' },
    { href: '#scientific-references', label: 'References' },
  ],
  fr: [
    { href: '#our-story', label: 'Notre histoire' },
    { href: '#rgb-vs-kubelka-munk', label: 'RVB vs Kubelka-Munk' },
    { href: '#our-principles', label: 'Nos principes' },
    { href: '#our-team', label: 'Notre équipe' },
    { href: '#scientific-references', label: 'Sources' },
  ],
  pt: [
    { href: '#our-story', label: 'Nossa história' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#our-principles', label: 'Princípios' },
    { href: '#our-team', label: 'Nossa equipe' },
    { href: '#scientific-references', label: 'Fontes' },
  ],
  es: [
    { href: '#our-story', label: 'Nuestra historia' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs Kubelka-Munk' },
    { href: '#our-principles', label: 'Principios' },
    { href: '#our-team', label: 'Nuestro equipo' },
    { href: '#scientific-references', label: 'Referencias' },
  ],
  ru: [
    { href: '#our-story', label: 'Наша история' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB и Кубелка-Мунк' },
    { href: '#our-principles', label: 'Принципы' },
    { href: '#our-team', label: 'Наша команда' },
    { href: '#scientific-references', label: 'Источники' },
  ],
  ja: [
    { href: '#our-story', label: '開発の背景' },
    { href: '#rgb-vs-kubelka-munk', label: 'RGB vs クベルカ・ムンク' },
    { href: '#our-principles', label: '私たちの原則' },
    { href: '#our-team', label: 'チームについて' },
    { href: '#scientific-references', label: '参考文献' },
  ],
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
    howToTitle: '3. Schritt-für-Schritt: Farben realistisch mischen & CSS exportieren',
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
    howToTitle: '3. Étape par étape : réussir votre mélange de couleur en ligne',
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
    howToTitle: '3. Passo a passo: como simular mistura de cores e gerar CSS',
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
    howToTitle: '3. Paso a paso: cómo mezclar colores online con física real',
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
    howToTitle: '3. Пошаговая инструкция: как смешать цвета онлайн и получить код',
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
    howToTitle: '3. 配色パレットの作成手順',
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

export interface AboutPrincipleItem {
  title: string;
  description: string;
}

export interface AboutPageCopy {
  storyEyebrow: string;
  storyHeading: string;
  storyParagraphs: string[];
  problemHeading: string;
  problemSubheading: string;
  rgbBadge: string;
  rgbTitle: string;
  rgbBody: string;
  kmBadge: string;
  kmTitle: string;
  kmBody: string;
  principlesEyebrow: string;
  principlesHeading: string;
  principles: AboutPrincipleItem[];
  teamEyebrow: string;
  teamHeading: string;
  teamBody: string[];
  teamCtaLabel: string;
  teamEmailLabel: string;
}

export const aboutBodyContent: Record<SupportedLanguage, AboutPageCopy> = {
  de: {
    storyEyebrow: 'Warum PigmentLab existiert',
    storyHeading: 'Unsere Geschichte',
    storyParagraphs: [
      'PigmentLab entstand aus einem einfachen Ziel: ein durchdachtes, physikalisch glaubwürdiges Farbwerkzeug zu schaffen, das die Privatsphäre respektiert. Wer am Bildschirm Farben mischt, merkt schnell, dass klassische RGB-Werkzeuge aus Blau und Gelb trübes Grau machen und für echte Palettenarbeit oft Konten, Abonnements oder umständliche Editoren verlangen.',
      'Deshalb haben wir PigmentLab so aufgebaut, dass die gesamte Berechnung direkt in Ihrem Browser läuft — kostenlos, ohne Anmeldung und basierend auf dokumentierter Kubelka-Munk-Optik, dem 12-teiligen Itten-Farbkreis und modernen W3C-Standards wie OKLCH und WCAG 2.1.',
    ],
    problemHeading: 'Das Problem mit herkömmlichen Farbtools',
    problemSubheading: 'Warum wirken digitale Farbwähler im Vergleich zu echten Öl-, Gouache- und Acrylfarben so künstlich?',
    rgbBadge: '✕ Lineares RGB-Mitteln',
    rgbTitle: 'Monitore emittieren Photonen (Licht)',
    rgbBody: 'Standard-Monitore strahlen Licht aus. Wer Blau (0, 0, 255) und Gelb (255, 255, 0) in Standardsoftware mischt, erhält mathematisch grauen Schlamm (#808080).',
    kmBadge: '✓ PigmentLab Subtraktive Physik',
    kmTitle: 'Kubelka-Munk Spektralabsorption',
    kmBody: 'Echte Farbpigmente absorbieren (verschlucken) Lichtteilchen. PigmentLab simuliert diesen Vorgang exakt: Blau und Gelb ergeben strahlendes Grün!',
    principlesEyebrow: 'Wofür wir stehen',
    principlesHeading: 'Unsere Grundsätze',
    principles: [
      {
        title: 'Datenschutz durch Architektur',
        description: 'Alle Farbberechnungen, Mischrezepte und Paletten bleiben lokal auf Ihrem Gerät. Keine Benutzerkonten, keine Cloud-Speicherung Ihrer Farbdaten.',
      },
      {
        title: 'Physik- & theorietreu',
        description: 'Jedes Werkzeug folgt etablierten Grundlagen: Kubelka-Munk-Absorption, Johannes Ittens RYB-Farbkreis sowie W3C OKLCH und WCAG 2.1.',
      },
      {
        title: '100 % kostenlos',
        description: 'Keine Abonnements, keine Paywalls und keine Pflichtanmeldung. Alle erzeugten Paletten und CSS-Codes gehören Ihnen für private und kommerzielle Projekte.',
      },
      {
        title: 'Offen & transparent',
        description: 'Wir benennen die wissenschaftlichen Quellen hinter den Modellen und weisen offen auf Farbraumgrenzen von Bildschirmen und Herstellerunterschiede realer Farben hin.',
      },
    ],
    teamEyebrow: 'Unabhängiges Projekt',
    teamHeading: 'Unser Team',
    teamBody: [
      'PigmentLab wird von einem kleinen, unabhängigen Team entwickelt, das sich für Farbwissenschaft, digitale Barrierefreiheit und datenschutzfreundliche Webwerkzeuge begeistert.',
      'Wir nutzen den Farbmischer und den Itten-Farbkreis selbst in der täglichen Gestaltungsarbeit und entwickeln die Plattform laufend anhand von Rückmeldungen aus Kunst, Design und Webentwicklung weiter.',
    ],
    teamCtaLabel: 'Kontakt aufnehmen →',
    teamEmailLabel: 'Direkt per E-Mail:',
  },
  en: {
    storyEyebrow: 'Why PigmentLab Exists',
    storyHeading: 'Our Story',
    storyParagraphs: [
      'PigmentLab started with a straightforward goal: to build a well-crafted, physics-faithful color studio that respects your privacy. Most digital color pickers average RGB light into murky grey when you try to mix paints, and many palette apps hide basic features behind accounts, tracking, or subscriptions.',
      'We built PigmentLab to remove those barriers. Every calculation runs directly in your browser—free, without logins, and grounded in documented Kubelka-Munk pigment optics, Johannes Itten’s 12-hue Bauhaus circle, and modern W3C standards like OKLCH and WCAG 2.1.',
    ],
    problemHeading: 'The Problem with Standard Digital Color Tools',
    problemSubheading: 'Why do digital color pickers feel so artificial compared to real oils, gouache, and acrylics?',
    rgbBadge: '✕ Standard RGB Averaging',
    rgbTitle: 'Linear RGB Math (Light Emitted)',
    rgbBody: 'Standard computer monitors emit photons. When you mix Blue (0, 0, 255) and Yellow (255, 255, 0) in traditional software, the mathematical average lands on dull grey (#808080).',
    kmBadge: '✓ PigmentLab Subtractive Physics',
    kmTitle: 'Kubelka-Munk Spectral Absorption',
    kmBody: 'Physical pigments absorb specific wavelengths of light. PigmentLab simulates this subtractive behavior, producing luminous emerald green when blending Blue and Yellow.',
    principlesEyebrow: 'How We Build',
    principlesHeading: 'Our Principles',
    principles: [
      {
        title: 'Privacy by Design',
        description: 'All color calculations, saved presets, and workspace state stay locally in your browser. No accounts and no server-side storage of your palettes.',
      },
      {
        title: 'Science-Faithful',
        description: 'Every studio follows established models—Kubelka-Munk absorption optics, Johannes Itten’s classical RYB wheel, W3C OKLCH, and WCAG 2.1 contrast math.',
      },
      {
        title: '100% Free',
        description: 'No subscriptions, no paywalls, and no premium tiers. Every color formula, palette, and CSS snippet you create is yours for personal or commercial use.',
      },
      {
        title: 'Open & Transparent',
        description: 'We cite the academic papers and web standards behind our formulas and openly note the limits of digital display gamuts compared with physical paint.',
      },
    ],
    teamEyebrow: 'Independent Project',
    teamHeading: 'Our Team',
    teamBody: [
      'PigmentLab is built by a small, independent team passionate about color physics, accessible UI design, and privacy-respecting creative tools.',
      'We use both the mixer and the Itten color wheel in our own design work and keep refining the tools based on feedback from artists, developers, and educators.',
    ],
    teamCtaLabel: 'Get in Touch →',
    teamEmailLabel: 'Email us directly:',
  },
  fr: {
    storyEyebrow: 'Pourquoi PigmentLab existe',
    storyHeading: 'Notre histoire',
    storyParagraphs: [
      'PigmentLab est né d’un objectif simple : offrir un outil chromatique précis, fidèle à la physique des pigments et respectueux de la vie privée. La plupart des sélecteurs numériques transforment les mélanges en gris terne via la moyenne RVB, et beaucoup de plateformes imposent comptes, traceurs ou abonnements.',
      'Nous avons conçu PigmentLab pour lever ces obstacles. Tous les calculs s’exécutent directement dans votre navigateur — gratuitement, sans inscription, sur la base de l’optique de Kubelka-Munk, du cercle à 12 teintes de Johannes Itten et des standards W3C OKLCH et WCAG 2.1.',
    ],
    problemHeading: 'Le problème des outils couleur numériques classiques',
    problemSubheading: 'Pourquoi les sélecteurs numériques paraissent-ils artificiels face aux vraies peintures à l’huile, gouache ou acrylique ?',
    rgbBadge: '✕ Moyenne RVB linéaire',
    rgbTitle: 'Les écrans émettent de la lumière',
    rgbBody: 'Les moniteurs émettent des photons. En mélangeant Bleu (0, 0, 255) et Jaune (255, 255, 0) dans un logiciel classique, la moyenne arithmétique donne un gris terne (#808080).',
    kmBadge: '✓ Physique soustractive PigmentLab',
    kmTitle: 'Absorption spectrale de Kubelka-Munk',
    kmBody: 'Les pigments physiques absorbent certaines longueurs d’onde. PigmentLab modélise cette optique soustractive pour produire un vert émeraude éclatant à partir du Bleu et du Jaune.',
    principlesEyebrow: 'Ce qui nous guide',
    principlesHeading: 'Nos principes',
    principles: [
      {
        title: 'Confidentialité dès la conception',
        description: 'Tous les calculs, préréglages et palettes restent stockés localement sur votre appareil. Aucun compte requis et aucune donnée de couleur envoyée sur nos serveurs.',
      },
      {
        title: 'Fidélité scientifique',
        description: 'Chaque studio suit des modèles reconnus : optique de Kubelka-Munk, roue RYB classique de Johannes Itten, OKLCH du W3C et contraste WCAG 2.1.',
      },
      {
        title: '100 % gratuit',
        description: 'Sans abonnement, sans paywall ni niveau premium. Toutes les palettes et le code CSS générés vous appartiennent pour un usage personnel ou commercial.',
      },
      {
        title: 'Ouvert et transparent',
        description: 'Nous citons nos références académiques et normes W3C, et précisons honnêtement les limites des gamuts d’écran face aux pigments physiques.',
      },
    ],
    teamEyebrow: 'Projet indépendant',
    teamHeading: 'Notre équipe',
    teamBody: [
      'PigmentLab est développé par une petite équipe indépendante passionnée par la physique des couleurs, l’accessibilité numérique et les outils créatifs respectueux de la vie privée.',
      'Nous utilisons ces outils au quotidien dans nos propres projets et améliorons continuellement la plateforme grâce aux retours d’artistes, de designers et de développeurs.',
    ],
    teamCtaLabel: 'Nous contacter →',
    teamEmailLabel: 'Écrire directement :',
  },
  pt: {
    storyEyebrow: 'Por que o PigmentLab existe',
    storyHeading: 'Nossa história',
    storyParagraphs: [
      'O PigmentLab nasceu com uma visão simples: oferecer uma ferramenta de cores bem-feita, fiel à física dos pigmentos e que respeite a sua privacidade. A maioria dos seletores digitais faz a média linear RGB, deixando misturas acinzentadas, além de exigir cadastro, rastreamento ou assinaturas.',
      'Criamos o PigmentLab para remover essas barreiras. Todos os cálculos rodam diretamente no seu navegador — de graça, sem login e baseados na óptica de Kubelka-Munk, no círculo cromático de 12 matizes de Johannes Itten e nos padrões W3C OKLCH e WCAG 2.1.',
    ],
    problemHeading: 'O problema das ferramentas digitais tradicionais de cor',
    problemSubheading: 'Por que os seletores digitais parecem artificiais quando comparados a tintas reais de óleo, guache ou acrílica?',
    rgbBadge: '✕ Média linear RGB',
    rgbTitle: 'Monitores emitem luz (modelo aditivo)',
    rgbBody: 'Telas de computador emitem fótons. Ao misturar Azul (0, 0, 255) e Amarelo (255, 255, 0) em editores comuns, a média matemática resulta em cinza opaco (#808080).',
    kmBadge: '✓ Física subtrativa PigmentLab',
    kmTitle: 'Absorção espectral de Kubelka-Munk',
    kmBody: 'Pigmentos físicos absorvem comprimentos de onda específicos da luz. A PigmentLab simula essa absorção subtrativa, gerando um verde esmeralda vivo ao unir Azul e Amarelo.',
    principlesEyebrow: 'Como construímos',
    principlesHeading: 'Nossos princípios',
    principles: [
      {
        title: 'Privacidade desde a base',
        description: 'Todos os cálculos, receitas salvas e preferências ficam apenas no armazenamento local do seu navegador. Sem contas e sem envio de paletas para servidores.',
      },
      {
        title: 'Fidelidade científica',
        description: 'Cada estúdio segue modelos consolidados: absorção Kubelka-Munk, círculo RYB clássico de Johannes Itten, espaço W3C OKLCH e contraste WCAG 2.1.',
      },
      {
        title: '100% gratuito',
        description: 'Sem assinaturas, paywalls ou planos pagos. Todas as paletas, códigos HEX e trechos CSS gerados são seus para uso pessoal ou comercial.',
      },
      {
        title: 'Aberto e transparente',
        description: 'Citamos os artigos científicos e especificações W3C que embasam o projeto e explicamos com clareza os limites das telas frente às tintas físicas.',
      },
    ],
    teamEyebrow: 'Projeto independente',
    teamHeading: 'Nossa equipe',
    teamBody: [
      'O PigmentLab é mantido por uma pequena equipe independente apaixonada por física das cores, acessibilidade digital e ferramentas criativas que respeitam a privacidade.',
      'Usamos o misturador e o círculo de Itten no nosso próprio trabalho e evoluímos continuamente a plataforma a partir do feedback de artistas, designers e desenvolvedores.',
    ],
    teamCtaLabel: 'Entrar em contato →',
    teamEmailLabel: 'E-mail direto:',
  },
  es: {
    storyEyebrow: 'Por qué existe PigmentLab',
    storyHeading: 'Nuestra historia',
    storyParagraphs: [
      'PigmentLab nació con una idea clara: crear una herramienta de color bien diseñada, fiel a la física de los pigmentos y respetuosa con tu privacidad. La mayoría de los editores digitales promedian luz RGB generando tonos grisáceos, y muchas aplicaciones exigen registro, rastreo o suscripciones.',
      'Creamos PigmentLab para eliminar esas barreras. Todos los cálculos se ejecutan directamente en tu navegador: gratis, sin cuentas y basados en la óptica de Kubelka-Munk, el círculo de 12 tonos de Johannes Itten y estándares W3C como OKLCH y WCAG 2.1.',
    ],
    problemHeading: 'El problema de las herramientas digitales de color convencionales',
    problemSubheading: '¿Por qué los selectores digitales resultan artificiales frente a los óleos, acrílicos y acuarelas reales?',
    rgbBadge: '✕ Promedio lineal RGB',
    rgbTitle: 'Las pantallas emiten fotones (luz)',
    rgbBody: 'Los monitores convencionales suman luz. Cuando mezclas Azul (0, 0, 255) y Amarillo (255, 255, 0) en software tradicional, el promedio matemático produce un gris apagado (#808080).',
    kmBadge: '✓ Física sustractiva PigmentLab',
    kmTitle: 'Absorción espectral de Kubelka-Munk',
    kmBody: 'Los pigmentos físicos absorben longitudes de onda concretas. PigmentLab simula este comportamiento sustractivo para generar un verde esmeralda vibrante al mezclar Azul y Amarillo.',
    principlesEyebrow: 'Cómo trabajamos',
    principlesHeading: 'Nuestros principios',
    principles: [
      {
        title: 'Privacidad por diseño',
        description: 'Todos los cálculos, ajustes guardados y paletas permanecen localmente en tu navegador. Sin cuentas y sin almacenar tus mezclas en servidores externos.',
      },
      {
        title: 'Rigor científico',
        description: 'Cada estudio sigue modelos establecidos: absorción Kubelka-Munk, rueda RYB clásica de Johannes Itten, W3C OKLCH y verificación WCAG 2.1.',
      },
      {
        title: '100 % gratuito',
        description: 'Sin suscripciones, muros de pago ni planes premium. Todas las combinaciones y el código CSS que creas te pertenecen para uso personal o comercial.',
      },
      {
        title: 'Abierto y transparente',
        description: 'Citamos las fuentes académicas y normas W3C detrás de nuestras fórmulas, e indicamos con honestidad los límites de las pantallas frente a la pintura física.',
      },
    ],
    teamEyebrow: 'Proyecto independiente',
    teamHeading: 'Nuestro equipo',
    teamBody: [
      'PigmentLab está desarrollado por un pequeño equipo independiente apasionado por la física del color, el diseño accesible y las herramientas creativas que respetan la privacidad.',
      'Utilizamos el mezclador y la rueda de Itten en nuestro propio trabajo diario y mejoramos constantemente la plataforma gracias a los comentarios de artistas, diseñadores y desarrolladores.',
    ],
    teamCtaLabel: 'Contactar →',
    teamEmailLabel: 'Correo directo:',
  },
  ru: {
    storyEyebrow: 'Зачем создан PigmentLab',
    storyHeading: 'Наша история',
    storyParagraphs: [
      'PigmentLab появился из простой идеи: сделать продуманный инструмент работы с цветом, верный физике пигментов и бережный к приватности. Большинство цифровых редакторов усредняют свет RGB, превращая смеси в серый оттенок, и часто требуют аккаунты, трекеры или платные подписки.',
      'Мы создали PigmentLab, чтобы убрать эти барьеры. Все расчёты выполняются прямо в вашем браузере — бесплатно, без регистрации и на основе документированной оптики Кубелки-Мунка, 12-частного круга Иттена и стандартов W3C OKLCH и WCAG 2.1.',
    ],
    problemHeading: 'В чем проблема обычных цифровых инструментов цвета',
    problemSubheading: 'Почему экранные палитры ведут себя неестественно по сравнению с настоящими масляными, гуашевыми и акриловыми красками?',
    rgbBadge: '✕ Линейное усреднение RGB',
    rgbTitle: 'Мониторы излучают свет (аддитивная модель)',
    rgbBody: 'Обычные дисплеи складывают световые каналы. При смешивании Синего (0, 0, 255) и Желтого (255, 255, 0) в стандартных редакторах математическое среднее дает тусклый серый (#808080).',
    kmBadge: '✓ Субтрактивная физика PigmentLab',
    kmTitle: 'Спектральное поглощение Кубелки-Мунка',
    kmBody: 'Реальные пигменты поглощают определенные длины волн света. PigmentLab точно моделирует этот процесс, позволяя получить чистый изумрудно-зеленый из Синего и Желтого.',
    principlesEyebrow: 'Наши ориентиры',
    principlesHeading: 'Наши принципы',
    principles: [
      {
        title: 'Приватность по умолчанию',
        description: 'Все вычисления, сохранённые рецепты и палитры остаются локально в вашем браузере. Никаких аккаунтов и хранения ваших цветовых данных на сервере.',
      },
      {
        title: 'Научная достоверность',
        description: 'Каждый инструмент опирается на проверенные модели: оптику Кубелки-Мунка, классический круг RYB Иоганнеса Иттена, W3C OKLCH и стандарты контраста WCAG 2.1.',
      },
      {
        title: '100 % бесплатно',
        description: 'Без подписок, пейволлов и премиум-тарифов. Все созданные палитры и CSS-код полностью принадлежат вам для личных и коммерческих проектов.',
      },
      {
        title: 'Открытость и прозрачность',
        description: 'Мы указываем научные публикации и спецификации W3C, лежащие в основе расчётов, и честно говорим об ограничениях экранного цветового охвата.',
      },
    ],
    teamEyebrow: 'Независимый проект',
    teamHeading: 'Наша команда',
    teamBody: [
      'PigmentLab создаётся небольшой независимой командой, увлечённой физикой цвета, доступностью интерфейсов и приватными веб-инструментами для творческих задач.',
      'Мы сами ежедневно используем симулятор смешивания и круг Иттена в работе и регулярно улучшаем платформу по отзывам художников, дизайнеров и разработчиков.',
    ],
    teamCtaLabel: 'Связаться с нами →',
    teamEmailLabel: 'Написать напрямую:',
  },
  ja: {
    storyEyebrow: 'PigmentLabが生まれた理由',
    storyHeading: '私たちのストーリー',
    storyParagraphs: [
      'PigmentLabは、「プライバシーを尊重しながら、本物の絵の具に近い感覚で色を扱えるツールを作りたい」というシンプルな思いから生まれました。従来のデジタルツールの多くはRGBの光を単純平均するため混色が濁りやすく、保存や高度な機能にはアカウント登録やサブスクリプションが求められることも少なくありません。',
      '私たちはこうした障壁をなくすため、すべての計算をお使いのブラウザ内で完結させました。登録不要・完全無料で、クベルカ・ムンク理論、ヨハネス・イッテンの12色相環、そしてOKLCHやWCAG 2.1といったW3C標準規格に基づいています。',
    ],
    problemHeading: '従来のデジタル色彩ツールが抱える課題',
    problemSubheading: 'なぜ一般的な画面のカラーピッカーは、本物の油絵具やアクリル絵の具と違って不自然に見えるのか？',
    rgbBadge: '✕ 単純なRGB線形平均',
    rgbTitle: 'モニターは光（フォトン）を発光する',
    rgbBody: '一般的なディスプレイは光を加法混色します。標準的なソフトウェアで青（0, 0, 255）と黄（255, 255, 0）を混ぜると、数学的平均は濁った暗い灰色（#808080）になってしまいます。',
    kmBadge: '✓ PigmentLabの減法混色物理',
    kmTitle: 'クベルカ・ムンク分光吸収モデル',
    kmBody: '本物の絵の具の顔料は特定の光の波長を吸収（カット）します。PigmentLabはこの減法混色プロセスを正確に再現するため、青と黄色を混ぜると本物の絵の具と同じ鮮やかなエメラルドグリーンが生まれます。',
    principlesEyebrow: '私たちが大切にしていること',
    principlesHeading: '4つの原則',
    principles: [
      {
        title: 'プライバシー重視の設計',
        description: '色彩計算、保存したプリセット、作業状態はすべてブラウザ内にローカル保存されます。アカウント登録やサーバーへの配色データ送信はありません。',
      },
      {
        title: '科学・理論への忠実さ',
        description: 'クベルカ・ムンク分光吸収モデル、ヨハネス・イッテンの古典的RYB色相環、W3C OKLCH、WCAG 2.1コントラスト基準に準拠して設計しています。',
      },
      {
        title: '完全無料',
        description: 'サブスクリプションや課金プランはありません。生成されたカラーパレットやCSSコードは、個人・商用を問わず自由にお使いいただけます。',
      },
      {
        title: '透明性と誠実さ',
        description: '計算モデルの根拠となる学術文献やW3C仕様を明記するとともに、ディスプレイ色域と実物顔料の差異についても正直にお伝えしています。',
      },
    ],
    teamEyebrow: '独立系プロジェクト',
    teamHeading: '運営チームについて',
    teamBody: [
      'PigmentLabは、色彩物理、アクセシビリティ設計、プライバシーを尊重したクリエイティブツールに関心を持つ小さな独立系チームによって開発・運営されています。',
      '私たち自身も日々の制作や開発で混色スタジオとイッテン色相環を活用しながら、アーティスト・デザイナー・開発者の皆さまからのフィードバックをもとに継続的な改善を行っています。',
    ],
    teamCtaLabel: 'お問い合わせ →',
    teamEmailLabel: '直接メール：',
  },
};

