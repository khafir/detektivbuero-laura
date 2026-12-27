import type { DetectiveCase } from '../types';

export const case02: DetectiveCase = {
  id: 'case-02-tanzschuh',
  number: 2,
  emblem: 'slipper',
  title: { de: 'Der verschwundene Tanzschuh', en: 'The Missing Dance Slipper' },
  tagline: {
    de: 'Gleich geht der Vorhang auf. Aber wo steckt der silberne Glücksschuh?',
    en: 'The curtain is about to rise. But where is the lucky silver slipper?',
  },
  place: { de: 'Tanzschule Sternschritt', en: 'Starstep Dance School' },
  start: 'start',
  badge: {
    title: { de: 'Silberschuh-Abzeichen', en: 'Silver Slipper Badge' },
    description: {
      de: 'Finde das Meister-Ende in der Tanzschule.',
      en: 'Find the master ending at the dance school.',
    },
  },
  clues: [
    {
      id: 'puderspur',
      icon: 'footprint',
      title: { de: 'Winzige Puderspur', en: 'Tiny powder prints' },
      note: {
        de: 'Weiße Abdrücke aus Kolophonium. Viel kleiner als mein Fuß, und die Person ist gehüpft!',
        en: 'White rosin prints. Much smaller than my foot, and the person was hopping!',
      },
    },
    {
      id: 'spiegelzettel',
      icon: 'mirror',
      title: { de: 'Der Spiegel-Zettel', en: 'The mirror note' },
      note: {
        de: '„Ich leihe mir nur ein bisschen Glück.“ In Spiegelschrift, und als Punkt ein gemalter Marienkäfer.',
        en: '“I’m only borrowing a little luck.” In mirror writing, with a ladybird for a full stop.',
      },
    },
    {
      id: 'marienkaefer',
      icon: 'ladybird',
      title: { de: 'Sieben statt acht', en: 'Seven, not eight' },
      note: {
        de: 'In der Marienkäfer-Gruppe fehlt ein Kind: Lotte. Heute ist ihr allererster Auftritt.',
        en: 'One child is missing from the Ladybird group: Lotte. Today is her very first show.',
      },
    },
    {
      id: 'haarspange',
      icon: 'clip',
      title: { de: 'Rote Haarspange', en: 'Red hair clip' },
      note: {
        de: 'Lag im Requisitenraum, direkt vor der Wand, die so hohl klingt.',
        en: 'Found in the prop room, right in front of the wall that sounds hollow.',
      },
    },
  ],
  nodes: [
    {
      id: 'start',
      kind: 'scene',
      scene: 'stage-cushion',
      cast: ['laura', 'juri', 'valentina'],
      title: { de: 'Das leere Samtkissen', en: 'The Empty Velvet Cushion' },
      text: {
        de: [
          'Hinter der Bühne der Tanzschule Sternschritt kribbelt die Luft. In einer Stunde beginnt die Frühlingsaufführung. Du trägst schon dein grünes Kostüm, und Juri darf heute den Vorhang ziehen.',
          'Auf einem roten Samtkissen liegt sonst immer der silberne Glücksschuh. Frau Valentina hat ihn vor fünfzig Jahren bei ihrem allerersten Auftritt getragen. Vor jeder Aufführung tippen ihn alle einmal mit dem Finger an. Das bringt Glück!',
          'Doch jetzt ist das Kissen leer. „Ohne den Schuh traut sich niemand auf die Bühne“, seufzt Frau Valentina. „Und außer euch waren nur Carla, Herr Fröhlich und unsere Kleinsten hier.“ Du bindest deine Tanzschuhe fester. Jetzt wird ermittelt!',
        ],
        en: [
          'Backstage at the Starstep Dance School, the air is tingling. The spring recital begins in one hour. You are already wearing your green costume, and Juri is allowed to work the curtain today.',
          'The lucky silver slipper always sits on a red velvet cushion. Madame Valentina wore it fifty years ago, at her very first show. Before every performance, everyone taps it once with a finger. That brings good luck!',
          'But now the cushion is empty. “Without the slipper, nobody will dare go on stage,” sighs Madame Valentina. “And apart from you, only Carla, Mr Fröhlich and our youngest dancers were here.” You tie your dance shoes a little tighter. Time to investigate!',
        ],
      },
      choices: [
        {
          id: 'boden',
          label: { de: 'Den Boden rund um das Kissen absuchen', en: 'Search the floor around the cushion' },
          to: 'puderspur',
        },
        {
          id: 'garderobe',
          label: { de: 'In der Garderobe nachsehen', en: 'Look in the dressing room' },
          to: 'garderobe',
        },
      ],
    },
    {
      id: 'puderspur',
      kind: 'scene',
      scene: 'stage-dust',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      clue: 'puderspur',
      title: { de: 'Hüpfer im weißen Puder', en: 'Hops in the White Powder' },
      text: {
        de: [
          'Neben dem Kissen steht eine Kiste mit Kolophonium. Das ist ein helles Pulver aus Baumharz. Tänzer reiben es an ihre Schuhe, damit sie nicht rutschen. Und in diese Kiste ist jemand mitten hineingetreten!',
          'Weiße Abdrücke führen über den dunklen Bühnenboden. Sie sind winzig. Dein eigener Fuß ist viel größer.',
          '„Zwischen den Abdrücken ist immer wieder eine Lücke“, sagt Juri und hüpft zur Probe nebenher. „Genau so! Die Person ist gehüpft.“ Die Spur endet vor dem Requisitenraum.',
        ],
        en: [
          'Next to the cushion is a box of rosin. That is a pale powder made from tree resin. Dancers rub it on their shoes so they don’t slip. And someone has stepped right into the box!',
          'White prints lead across the dark stage floor. They are tiny. Your own foot is much bigger.',
          '“There are gaps between the prints,” says Juri, and he hops alongside to test it. “Just like this! The person was hopping.” The trail ends outside the prop room.',
        ],
      },
      choices: [
        {
          id: 'requisiten',
          label: { de: 'In den Requisitenraum gehen', en: 'Go into the prop room' },
          to: 'requisiten',
        },
        {
          id: 'carla',
          label: { de: 'Carla fragen, die sich gerade aufwärmt', en: 'Ask Carla, who is warming up' },
          to: 'carla',
        },
      ],
    },
    {
      id: 'garderobe',
      kind: 'scene',
      scene: 'dressing-room',
      cast: ['laura', 'juri', 'froehlich'],
      title: { de: 'Tüll, Federn und ein Zettel', en: 'Tulle, Feathers and a Note' },
      text: {
        de: [
          'In der Garderobe riecht es nach Haarspray und Pfefferminztee. Überall hängen Tüllröcke und Federn. Herr Fröhlich, der Kostümschneider, zählt etwas an seinen Fingern ab und schüttelt den Kopf.',
          'Dann siehst du ihn: Am großen Spiegel mit den runden Lampen klebt ein Zettel. „Der war vorhin noch nicht da“, flüstert Juri.',
        ],
        en: [
          'The dressing room smells of hairspray and peppermint tea. Tulle skirts and feathers hang everywhere. Mr Fröhlich, the costume maker, is counting something on his fingers and shaking his head.',
          'Then you see it: a note is stuck to the big mirror with the round lights. “That wasn’t there before,” whispers Juri.',
        ],
      },
      choices: [
        {
          id: 'spiegel',
          label: { de: 'Den Zettel am Spiegel lesen', en: 'Read the note on the mirror' },
          to: 'spiegel',
        },
        {
          id: 'froehlich',
          label: { de: 'Herrn Fröhlich fragen, was er zählt', en: 'Ask Mr Fröhlich what he is counting' },
          to: 'froehlich',
        },
        {
          id: 'carla',
          label: { de: 'Weiter zu Carla auf die Bühne', en: 'Go and see Carla on the stage' },
          to: 'carla',
        },
      ],
    },
    {
      id: 'spiegel',
      kind: 'scene',
      scene: 'dressing-room',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      clue: 'spiegelzettel',
      title: { de: 'Die verkehrte Schrift', en: 'Backwards Writing' },
      text: {
        de: [
          'Die Buchstaben auf dem Zettel sind krumm, und alle stehen verkehrt herum. Spiegelschrift! Du hältst den Zettel vor den Spiegel. Jetzt kannst du ihn lesen:',
          '„Ich leihe mir nur ein bisschen Glück. Ich bringe es zurück. Versprochen“',
          'Ein Name fehlt. Aber statt eines Punktes sitzt am Ende ein kleiner gemalter Marienkäfer. „Geliehen und nicht gestohlen“, sagst du. „Das ist ein großer Unterschied.“',
        ],
        en: [
          'The letters on the note are wobbly, and they are all the wrong way round. Mirror writing! You hold the note up to the mirror. Now you can read it:',
          '“I’m only borrowing a little luck. I’ll bring it back. I promise”',
          'There is no name. But instead of a full stop, there is a tiny painted ladybird at the end. “Borrowed, not stolen,” you say. “That’s a big difference.”',
        ],
      },
      choices: [
        {
          id: 'froehlich',
          label: { de: 'Herrn Fröhlich nach Marienkäfern fragen', en: 'Ask Mr Fröhlich about ladybirds' },
          to: 'froehlich',
        },
        {
          id: 'requisiten',
          label: { de: 'Den Requisitenraum durchsuchen', en: 'Search the prop room' },
          to: 'requisiten',
        },
      ],
    },
    {
      id: 'froehlich',
      kind: 'scene',
      scene: 'dressing-room',
      cast: ['laura', 'froehlich'],
      clue: 'marienkaefer',
      title: { de: 'Herr Fröhlich zählt Marienkäfer', en: 'Mr Fröhlich Counts Ladybirds' },
      text: {
        de: [
          '„Meine Marienkäfer!“, jammert Herr Fröhlich. „In der Gruppe der Kleinsten sind acht Kinder. Aber nebenan sitzen nur sieben und malen. Lotte fehlt! Dabei tanzt sie heute zum allerersten Mal.“',
          'Dann hält er ein Stück silbernen Stoff hoch. „Und wegen des Glücksschuhs: Ich könnte schnell einen Ersatz nähen. Fast so schön wie der echte. Soll ich?“',
        ],
        en: [
          '“My ladybirds!” wails Mr Fröhlich. “There are eight children in the youngest group. But only seven are next door, drawing pictures. Lotte is missing! And today is her very first show.”',
          'Then he holds up a piece of silver cloth. “As for the lucky slipper, I could quickly sew a new one. Almost as pretty as the real one. Shall I?”',
        ],
      },
      choices: [
        {
          id: 'echt',
          label: { de: '„Danke, aber ich finde den echten!“', en: '“Thank you, but I’ll find the real one!”' },
          to: 'requisiten',
        },
        {
          id: 'ersatz',
          label: { de: '„Au ja, wir nähen einen neuen Schuh!“', en: '“Oh yes, let’s sew a new slipper!”' },
          to: 'ende-ersatz',
        },
        {
          id: 'spiegel',
          label: { de: 'Den Zettel am Spiegel lesen', en: 'Read the note on the mirror' },
          to: 'spiegel',
          hiddenWith: 'spiegelzettel',
        },
      ],
    },
    {
      id: 'carla',
      kind: 'scene',
      scene: 'stage-dust',
      cast: ['laura', 'juri', 'carla'],
      title: { de: 'Carla hört Gespenster', en: 'Carla Hears Ghosts' },
      text: {
        de: [
          'Carla macht einen Spagat, als wäre das gar nichts. Sie tanzt heute das große Solo. „Glücksschuh? Brauche ich nicht“, sagt sie. Aber ihr Fuß wippt ganz schön nervös.',
          'Dann winkt sie dich näher heran. „Vorhin hat es hinter der Wand gesummt. Und jemand hat Schritte gezählt: links, links, rechts, klatsch! Immer wieder. Ich dachte schon, hier spukt es.“ Sie kichert.',
          '„Im Requisitenraum soll es ja eine Geheimtür geben. Aber die geht nur auf, wenn man den Sternschritt tanzt.“',
        ],
        en: [
          'Carla does the splits as if it were nothing. She is dancing the big solo today. “Lucky slipper? I don’t need it,” she says. But her foot is bouncing rather nervously.',
          'Then she waves you closer. “I heard humming behind the wall earlier. And someone was counting steps: left, left, right, clap! Over and over. I thought the place was haunted.” She giggles.',
          '“They say there’s a secret door in the prop room. But it only opens if you dance the Starstep.”',
        ],
      },
      choices: [
        {
          id: 'requisiten',
          label: { de: 'Die Geheimtür im Requisitenraum suchen', en: 'Look for the secret door in the prop room' },
          to: 'requisiten',
        },
        {
          id: 'garderobe',
          label: { de: 'In der Garderobe weitersuchen', en: 'Search the dressing room' },
          to: 'garderobe',
        },
      ],
    },
    {
      id: 'requisiten',
      kind: 'scene',
      scene: 'prop-room',
      mood: 'mystery',
      cast: ['juri', 'laura'],
      clue: 'haarspange',
      title: { de: 'Pappmond und Drachenschwanz', en: 'Cardboard Moon and Dragon’s Tail' },
      text: {
        de: [
          'Im Requisitenraum warten ein Mond aus Pappe, ein freundlicher Drache und ein ganzer Wald aus Sperrholz. Juri leuchtet mit der Taschenlampe in jede Ecke.',
          'Da blitzt etwas auf dem Boden: eine rote Haarspange mit schwarzen Punkten. Du klopfst an die Wand dahinter. Tock, tock. Sie klingt hohl!',
          'Im Boden sind vier runde Platten eingelassen. Auf jeder ist ein anderes Zeichen. Ob das die Geheimtür ist?',
        ],
        en: [
          'A cardboard moon, a friendly dragon and a whole plywood forest are waiting in the prop room. Juri shines his torch into every corner.',
          'Something flashes on the floor: a red hair clip with black dots. You knock on the wall behind it. Knock, knock. It sounds hollow!',
          'Four round plates are set into the floor. Each one has a different sign. Could this be the secret door?',
        ],
      },
      choices: [
        {
          id: 'platten',
          label: { de: 'Die vier Platten genauer ansehen', en: 'Take a closer look at the four plates' },
          to: 'schrittmuster',
        },
        {
          id: 'garderobe',
          label: { de: 'Zuerst noch in die Garderobe', en: 'Visit the dressing room first' },
          to: 'garderobe',
        },
      ],
    },
    {
      id: 'schrittmuster',
      kind: 'riddle',
      scene: 'prop-room',
      cast: ['laura', 'juri'],
      title: { de: 'Die tanzende Tür', en: 'The Dancing Door' },
      text: {
        de: [
          'An der Wand hängt ein altes Blatt: „Wer den Sternschritt tanzt, dem öffnet sich die Tür.“ Drei Takte kannst du gut lesen. Der vierte ist verblasst.',
          '„Tanzen und Rätseln gleichzeitig“, sagt Juri. „Das hat doch jemand extra für dich gebaut.“',
        ],
        en: [
          'An old sheet of paper hangs on the wall: “The door will open for whoever dances the Starstep.” Three bars are easy to read. The fourth has faded away.',
          '“Dancing and solving riddles at the same time,” says Juri. “Someone must have built this just for you.”',
        ],
      },
      riddle: {
        type: 'steps',
        solution: ['left', 'left', 'right', 'clap'],
        prompt: { de: 'Tanze den fehlenden vierten Takt!', en: 'Dance the missing fourth bar!' },
        exhibit: {
          title: { de: 'Der Sternschritt', en: 'The Starstep' },
          bars: [
            ['left', 'right', 'left', 'jump'],
            ['right', 'left', 'right', 'jump'],
            ['right', 'right', 'left', 'clap'],
          ],
          rule: {
            de: 'Jeder zweite Takt ist ein Spiegelbild: Aus links wird rechts, und aus rechts wird links. Springen und Klatschen bleiben gleich.',
            en: 'Every second bar is a mirror image: left becomes right, and right becomes left. Jumping and clapping stay the same.',
          },
        },
        hints: {
          de: [
            'Die Tür brummt nur. Vergleiche Takt 1 und Takt 2. Siehst du, wie links und rechts die Plätze tauschen?',
            'Fast! Schau auf Takt 3. Er beginnt mit rechts, rechts. Im Spiegel wird daraus links, links.',
            'Juri tanzt es dir vor: links, links, rechts … und zum Schluss einmal klatschen!',
          ],
          en: [
            'The door only grumbles. Compare bar 1 and bar 2. Can you see how left and right swap places?',
            'Nearly! Look at bar 3. It starts with right, right. In the mirror, that becomes left, left.',
            'Juri dances it for you: left, left, right … and one clap to finish!',
          ],
        },
        success: { de: 'Es rumpelt leise. Die Wand gleitet zur Seite!', en: 'A soft rumble. The wall slides aside!' },
      },
      onSolved: { label: { de: 'Die geheime Treppe hinuntergehen', en: 'Go down the secret stairs' }, to: 'treppe' },
      choices: [
        {
          id: 'carla',
          label: { de: 'Erst noch mit Carla sprechen', en: 'Talk to Carla first' },
          to: 'carla',
        },
      ],
    },
    {
      id: 'treppe',
      kind: 'scene',
      scene: 'under-stage',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      title: { de: 'Licht unter der Bühne', en: 'A Light Under the Stage' },
      text: {
        de: [
          'Eine schmale Treppe führt unter die Bühne. Unten brennt eine kleine Laterne. Zwischen alten Koffern schimmert etwas Silbernes. Der Glücksschuh!',
          'Dahinter bewegt sich ein Schatten. Jemand summt ganz leise und übt: links, links, rechts, klatsch.',
          'Juri hält den Atem an. Was jetzt?',
        ],
        en: [
          'A narrow staircase leads down under the stage. A little lantern is glowing at the bottom. Something silver shimmers between the old suitcases. The lucky slipper!',
          'Behind it, a shadow is moving. Someone is humming very quietly and practising: left, left, right, clap.',
          'Juri holds his breath. What now?',
        ],
      },
      choices: [
        {
          id: 'nachdenken',
          label: { de: 'Leise bleiben und überlegen, wer das ist', en: 'Stay quiet and work out who it is' },
          to: 'ueberlegen',
        },
        {
          id: 'rufen',
          label: { de: 'Laut rufen: „Hab ich dich!“', en: 'Shout: “Got you!”' },
          to: 'ende-laut',
        },
      ],
    },
    {
      id: 'ueberlegen',
      kind: 'scene',
      scene: 'under-stage',
      cast: ['juri', 'laura'],
      title: { de: 'Wer tanzt da im Dunkeln?', en: 'Who Is Dancing in the Dark?' },
      text: {
        de: [
          'Ihr setzt euch auf die unterste Stufe. Im Schein der Taschenlampe blätterst du durch dein Notizbuch. Wer leiht sich heimlich ein bisschen Glück?',
          '„Wenn wir den richtigen Namen rufen, erschrickt sich niemand“, flüstert Juri.',
        ],
        en: [
          'You both sit down on the bottom step. By the light of the torch, you leaf through your notebook. Who would secretly borrow a little luck?',
          '“If we call the right name, nobody will get a fright,” whispers Juri.',
        ],
      },
      choices: [
        {
          id: 'lotte',
          label: { de: 'Das ist Lotte.', en: 'It’s Lotte.' },
          to: 'lotte',
          requires: ['spiegelzettel', 'marienkaefer'],
        },
        { id: 'carla', label: { de: 'Das ist Carla.', en: 'It’s Carla.' }, to: 'falsche-faehrte' },
        { id: 'froehlich', label: { de: 'Das ist Herr Fröhlich.', en: 'It’s Mr Fröhlich.' }, to: 'falsche-faehrte' },
        {
          id: 'garderobe',
          label: { de: 'Mir fehlt noch etwas. Zurück in die Garderobe!', en: 'I’m missing something. Back to the dressing room!' },
          to: 'garderobe',
        },
      ],
    },
    {
      id: 'falsche-faehrte',
      kind: 'scene',
      scene: 'under-stage',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      title: { de: 'Das kann nicht stimmen', en: 'That Can’t Be Right' },
      text: {
        de: [
          'Du lauschst noch einmal. „Carla übt doch oben auf der Bühne“, flüstert Juri. „Und Herr Fröhlich würde sich hier unten ganz schön den Kopf stoßen.“ Du musst dir das Kichern verkneifen.',
          'Der Schatten ist klein. Viel kleiner als die beiden. Also noch einmal von vorn!',
        ],
        en: [
          'You listen again. “Carla is practising up on the stage,” whispers Juri. “And Mr Fröhlich would bump his head down here.” You have to hold back a giggle.',
          'The shadow is small. Much smaller than either of them. So let’s start again!',
        ],
      },
      choices: [
        {
          id: 'nochmal',
          label: { de: 'Noch einmal nachdenken', en: 'Think again' },
          to: 'ueberlegen',
        },
        {
          id: 'rufen',
          label: { de: 'Einfach laut rufen: „Hab ich dich!“', en: 'Just shout: “Got you!”' },
          to: 'ende-laut',
        },
      ],
    },
    {
      id: 'lotte',
      kind: 'scene',
      scene: 'under-stage',
      mood: 'warm',
      cast: ['juri', 'laura', 'lotte'],
      title: { de: 'Der kleinste Marienkäfer', en: 'The Smallest Ladybird' },
      text: {
        de: [
          '„Lotte?“, fragst du ganz sanft. Ein kleiner Marienkäfer kommt aus dem Schatten. Lotte drückt den silbernen Schuh fest an sich.',
          '„In meinem Bauch kribbelt es so“, flüstert sie. „Ich wollte mir das Glück nur ausleihen, bis ich mich traue.“',
          'Dieses Kribbeln kennst du. Du spürst es vor jedem Auftritt und auch vor jedem Startsprung im Schwimmbad.',
        ],
        en: [
          '“Lotte?” you ask very gently. A little ladybird steps out of the shadows. Lotte is hugging the silver slipper tightly.',
          '“My tummy is all tingly,” she whispers. “I only wanted to borrow the luck until I felt brave enough.”',
          'You know that tingle. You feel it before every show, and before every dive at the swimming pool too.',
        ],
      },
      choices: [
        {
          id: 'trick',
          label: { de: '„Ich zeige dir meinen Trick gegen Bauchkribbeln.“', en: '“I’ll show you my trick for a tingly tummy.”' },
          to: 'ende-meister',
        },
        {
          id: 'tanzen',
          label: { de: '„Komm, wir üben den Sternschritt zusammen!“', en: '“Come on, let’s practise the Starstep together!”' },
          to: 'ende-meister',
        },
      ],
    },
    {
      id: 'ende-meister',
      kind: 'ending',
      rank: 'master',
      scene: 'stage-show',
      mood: 'party',
      cast: ['juri', 'laura', 'lotte', 'valentina'],
      title: { de: 'Links, links, rechts, klatsch!', en: 'Left, Left, Right, Clap!' },
      text: {
        de: [
          'Ihr atmet dreimal so tief ein, dass eure Bäuche rund werden wie Bälle. Dann tanzt ihr den Sternschritt, bis Lotte lacht. Gemeinsam bringt ihr den Schuh zurück.',
          'Frau Valentina ist kein bisschen böse. „Weißt du, Lotte, vor meinem ersten Auftritt hat es bei mir auch gekribbelt. Darum ist er ja mein Glücksschuh.“ Dann geht der Vorhang auf, und Lotte winkt dir mitten im Tanz zu.',
          'Im großen Finale wirbelst du über die Bühne wie ein grünes Blatt im Wind. Der Applaus will gar nicht aufhören! Zum Schluss bekommst du eine Rose. An ihr hängt eine Karte: „Für Laura, unsere Meisterdetektivin mit Herz und Taktgefühl.“',
        ],
        en: [
          'You breathe in three times, so deeply that your tummies get as round as balls. Then you dance the Starstep until Lotte laughs. Together, you take the slipper back.',
          'Madame Valentina isn’t cross at all. “You know, Lotte, my tummy tingled before my first show too. That’s why this is my lucky slipper.” Then the curtain goes up, and Lotte waves to you in the middle of her dance.',
          'In the grand finale, you whirl across the stage like a green leaf in the wind. The clapping goes on and on! At the end, you are given a rose with a card: “For Laura, our Master Detective with a big heart and perfect rhythm.”',
        ],
      },
      teaser: {
        de: 'Wer übt da unter der Bühne? In der Garderobe warten zwei wichtige Spuren.',
        en: 'Who is practising under the stage? Two important clues are waiting in the dressing room.',
      },
    },
    {
      id: 'ende-ersatz',
      kind: 'ending',
      rank: 'alternate',
      scene: 'stage-slipper',
      mood: 'warm',
      cast: ['laura', 'juri', 'froehlich'],
      title: { de: 'Der Schuh aus Silberstoff', en: 'The Silver Cloth Slipper' },
      text: {
        de: [
          'Herr Fröhlich näht schneller, als du gucken kannst. Juri hält das Garn, und du klebst kleine Sterne auf. Zehn Minuten später liegt ein neuer silberner Schuh auf dem Samtkissen.',
          'Alle tippen ihn an und flitzen auf die Bühne. Die Aufführung wird wunderbar! „Siehst du?“, sagt Frau Valentina. „Das Glück steckt gar nicht im Schuh. Es steckt in euch.“',
          'Nach dem Schlussapplaus liegt plötzlich auch der echte Schuh wieder da. Daneben findest du einen Zettel mit einem gemalten Marienkäfer: „Danke fürs Ausleihen!“ Wer das wohl war?',
        ],
        en: [
          'Mr Fröhlich sews faster than you can blink. Juri holds the thread, and you stick on little stars. Ten minutes later, a new silver slipper is lying on the velvet cushion.',
          'Everyone taps it and rushes on stage. The show is wonderful! “You see?” says Madame Valentina. “The luck isn’t in the slipper at all. It’s in you.”',
          'After the final applause, the real slipper is suddenly back as well. Next to it, you find a note with a painted ladybird: “Thank you for lending it to me!” Who could that have been?',
        ],
      },
      teaser: {
        de: 'Herr Fröhlich hat silbernen Stoff. Was wird daraus, wenn du Ja sagst?',
        en: 'Mr Fröhlich has some silver cloth. What will it turn into if you say yes?',
      },
    },
    {
      id: 'ende-laut',
      kind: 'ending',
      rank: 'alternate',
      scene: 'under-stage',
      mood: 'warm',
      cast: ['juri', 'laura'],
      title: { de: 'Ein lauter Fund', en: 'A Noisy Discovery' },
      text: {
        de: [
          '„Hab ich dich!“, rufst du. Es poltert. Jemand Kleines flitzt an euch vorbei die Treppe hinauf und ist verschwunden. Zurück bleibt nur der silberne Glücksschuh.',
          'Du bringst ihn nach oben, und alle jubeln. Die Aufführung ist gerettet! Nur ein kleiner Marienkäfer schaut heute lieber vom Rand aus zu.',
          'Nach der Show setzt du dich neben ihn, und ihr teilt euch deine Kekse. „Nächstes Mal tanzen wir zusammen“, versprichst du. Da lächelt der Marienkäfer. Manchmal kommt man leise eben weiter als laut.',
        ],
        en: [
          '“Got you!” you shout. Something clatters. Somebody small darts past you up the stairs and is gone. Only the lucky silver slipper is left behind.',
          'You carry it upstairs, and everyone cheers. The show is saved! But one little ladybird decides to watch from the side today.',
          'After the show, you sit down beside her and share your biscuits. “Next time, we’ll dance together,” you promise. The ladybird smiles. Sometimes being quiet gets you further than being loud.',
        ],
      },
      teaser: {
        de: 'Unter der Bühne bewegt sich ein Schatten. Was passiert, wenn du laut rufst?',
        en: 'A shadow is moving under the stage. What happens if you shout?',
      },
    },
  ],
};
