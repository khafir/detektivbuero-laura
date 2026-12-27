import type { DetectiveCase } from '../types';

export const case03: DetectiveCase = {
  id: 'case-03-buchhandlung',
  number: 3,
  emblem: 'owl',
  title: { de: 'Das Geheimnis der alten Buchhandlung', en: 'The Secret of the Old Bookshop' },
  tagline: {
    de: 'Aus einem alten Krimi fällt ein grünes Lesezeichen. Und es steckt voller Geheimnisse!',
    en: 'A green bookmark falls out of an old detective novel. And it is full of secrets!',
  },
  place: { de: 'Buchhandlung Eselsohr', en: 'The Dog-Ear Bookshop' },
  start: 'start',
  badge: {
    title: { de: 'Eulen-Abzeichen', en: 'Owl Badge' },
    description: {
      de: 'Finde das Meister-Ende in der Buchhandlung.',
      en: 'Find the master ending at the bookshop.',
    },
  },
  clues: [
    {
      id: 'lesezeichen',
      icon: 'bookmark',
      title: { de: 'Das grüne Lesezeichen', en: 'The green bookmark' },
      note: {
        de: 'Eine Bücherliste, eine gemalte Eule und ein Satz in grüner Tinte: „Achte auf das, was zuerst kommt.“',
        en: 'A list of books, a painted owl and a sentence in green ink: “Watch for what comes first.”',
      },
    },
    {
      id: 'foto',
      icon: 'photo',
      title: { de: 'Foto von 1986', en: 'Photo from 1986' },
      note: {
        de: 'Konrad Abendroth am Brunnen, mit einem Füller in der Hand. Er schrieb immer mit grüner Tinte!',
        en: 'Konrad Abendroth by the fountain, holding a pen. He always wrote in green ink!',
      },
    },
    {
      id: 'schatzsuche',
      icon: 'hat',
      title: { de: 'Herr Specht erinnert sich', en: 'Mr Specht remembers' },
      note: {
        de: 'Vor vierzig Jahren gab es hier eine Schatzsuche. Er war dabei, hat sie aber nie gelöst.',
        en: 'There was a treasure hunt here forty years ago. He joined in, but he never solved it.',
      },
    },
    {
      id: 'schluessel',
      icon: 'key',
      title: { de: 'Der Eulenschlüssel', en: 'The owl key' },
      note: {
        de: 'Lag im Bauch der Eulenuhr. Auf dem Band steht: „Ich öffne, was am Wasser wartet.“',
        en: 'Hidden in the owl clock’s tummy. The ribbon says: “I open what waits by the water.”',
      },
    },
  ],
  nodes: [
    {
      id: 'start',
      kind: 'scene',
      scene: 'shop',
      mood: 'warm',
      cast: ['laura', 'juri', 'specht'],
      title: { de: 'Etwas segelt aus dem Buch', en: 'Something Flutters Out of the Book' },
      text: {
        de: [
          'Draußen trommelt der Regen auf das Berliner Kopfsteinpflaster. Drinnen in der Buchhandlung Eselsohr ist es warm und duftet nach Papier und Kakao. Du hast dir den dicksten Krimi im ganzen Regal geschnappt: „Die flüsternde Uhr“.',
          'Gerade wird es spannend, da rutscht etwas zwischen den Seiten heraus und segelt auf den Teppich. Ein Lesezeichen! Es ist grün, deine Lieblingsfarbe, und mit winziger Schrift bedeckt.',
          '„Das ist eine Botschaft“, flüstert Juri. Hinter dem Regal mit den Landkarten schaut ein Mann mit Hut herüber. Als du hinsiehst, guckt er schnell weg.',
        ],
        en: [
          'Outside, the rain is drumming on the cobblestones of Berlin. Inside the Dog-Ear Bookshop it is warm and smells of paper and cocoa. You have grabbed the thickest detective novel on the shelf: “The Whispering Clock”.',
          'It is just getting exciting when something slips out from between the pages and flutters onto the carpet. A bookmark! It is green, your favourite colour, and covered in tiny writing.',
          '“That’s a message,” whispers Juri. Behind the shelf of maps, a man in a hat is watching you. When you look at him, he quickly turns away.',
        ],
      },
      choices: [
        {
          id: 'lesezeichen',
          label: { de: 'Das grüne Lesezeichen untersuchen', en: 'Examine the green bookmark' },
          to: 'lesezeichen',
        },
        {
          id: 'abendroth',
          label: { de: 'Es der Buchhändlerin Frau Abendroth zeigen', en: 'Show it to Mrs Abendroth, the bookseller' },
          to: 'abendroth',
        },
      ],
    },
    {
      id: 'lesezeichen',
      kind: 'scene',
      scene: 'bookmark',
      cast: [],
      clue: 'lesezeichen',
      title: { de: 'Grüne Tinte', en: 'Green Ink' },
      text: {
        de: [
          'Auf der Vorderseite steht eine Liste mit Büchern. Auf der Rückseite sitzt eine kleine gemalte Eule. Darunter steht in grüner Tinte: „Achte auf das, was zuerst kommt.“',
          'Du suchst die Bücher im Regal. Kein einziges ist da. „Vielleicht gibt es sie gar nicht“, überlegst du. „Vielleicht sind sie ein Code!“',
          'Juri zeigt auf die gemalte Eule. „So eine habe ich hier schon mal gesehen. In der Leseecke!“',
        ],
        en: [
          'On the front is a list of books. On the back sits a little painted owl. Underneath, in green ink, it says: “Watch for what comes first.”',
          'You look for the books on the shelves. Not a single one is there. “Maybe they don’t exist,” you wonder. “Maybe they’re a code!”',
          'Juri points at the painted owl. “I’ve seen one like that in here before. In the reading nook!”',
        ],
      },
      choices: [
        {
          id: 'liste',
          label: { de: 'Die Bücherliste entschlüsseln', en: 'Crack the code in the book list' },
          to: 'buecherliste',
        },
        {
          id: 'leseecke',
          label: { de: 'In der Leseecke nach der Eule suchen', en: 'Look for the owl in the reading nook' },
          to: 'leseecke',
        },
        {
          id: 'specht',
          label: { de: 'Den Mann mit dem Hut ansprechen', en: 'Talk to the man in the hat' },
          to: 'specht',
        },
      ],
    },
    {
      id: 'abendroth',
      kind: 'scene',
      scene: 'shop',
      cast: ['laura', 'juri', 'abendroth'],
      title: { de: 'Frau Abendroth wird ganz still', en: 'Mrs Abendroth Goes Quiet' },
      text: {
        de: [
          'Frau Abendroth stempelt gerade Bücher. Als sie das grüne Lesezeichen sieht, bleibt ihr Stempel in der Luft stehen. „So eines habe ich seit vierzig Jahren nicht mehr gesehen“, sagt sie leise.',
          'Dann lächelt sie. „Setzt euch! Ich koche Kakao, und dann erzähle ich euch eine lange Geschichte.“',
          'Hinter ihr an der Wand hängt ein altes Foto in einem goldenen Rahmen.',
        ],
        en: [
          'Mrs Abendroth is busy stamping books. When she sees the green bookmark, her stamp stops in mid-air. “I haven’t seen one of those for forty years,” she says softly.',
          'Then she smiles. “Sit down! I’ll make some cocoa, and then I’ll tell you a long story.”',
          'On the wall behind her hangs an old photo in a golden frame.',
        ],
      },
      choices: [
        {
          id: 'foto',
          label: { de: 'Das alte Foto genauer ansehen', en: 'Take a closer look at the old photo' },
          to: 'foto',
        },
        {
          id: 'raetseln',
          label: { de: 'Erst mal selbst das Lesezeichen untersuchen', en: 'Examine the bookmark yourself first' },
          to: 'lesezeichen',
        },
        {
          id: 'kakao',
          label: { de: 'Kakao trinken und zuhören', en: 'Drink cocoa and listen' },
          to: 'ende-kakao',
        },
      ],
    },
    {
      id: 'foto',
      kind: 'scene',
      scene: 'photo',
      cast: [],
      clue: 'foto',
      title: { de: 'Der Mann mit dem Füller', en: 'The Man with the Pen' },
      text: {
        de: [
          'Das Foto zeigt einen Mann mit Schnurrbart im Hinterhof. Er sitzt am Brunnen, hält einen Füller in der Hand und zwinkert in die Kamera. Darunter steht: „Konrad Abendroth, 1986“.',
          '„Mein Vater“, sagt Frau Abendroth. „Er hat diesen Laden gegründet, und er liebte Rätsel. Geschrieben hat er immer mit grüner Tinte. Er sagte immer: Grün ist die Farbe der Abenteuer.“',
          'Du und Juri, ihr seht euch an. Grün!',
        ],
        en: [
          'The photo shows a man with a moustache in the courtyard. He is sitting by the fountain, holding a pen and winking at the camera. Underneath it says: “Konrad Abendroth, 1986”.',
          '“My father,” says Mrs Abendroth. “He opened this shop, and he loved riddles. He always wrote in green ink. He said green was the colour of adventure.”',
          'You and Juri look at each other. Green!',
        ],
      },
      choices: [
        {
          id: 'liste',
          label: { de: 'Die Bücherliste auf dem Lesezeichen entschlüsseln', en: 'Crack the code on the bookmark' },
          to: 'buecherliste',
        },
        {
          id: 'leseecke',
          label: { de: 'In die Leseecke gehen', en: 'Go to the reading nook' },
          to: 'leseecke',
        },
        {
          id: 'specht',
          label: { de: 'Den Mann mit dem Hut ansprechen', en: 'Talk to the man in the hat' },
          to: 'specht',
          hiddenWith: 'schatzsuche',
        },
      ],
    },
    {
      id: 'specht',
      kind: 'scene',
      scene: 'shop',
      cast: ['laura', 'juri', 'specht'],
      clue: 'schatzsuche',
      title: { de: 'Der Mann mit dem Hut', en: 'The Man in the Hat' },
      text: {
        de: [
          '„Entschuldigung, beobachten Sie uns?“, fragst du höflich. Der Mann nimmt den Hut ab und wird ein bisschen rot. „Erwischt! Ich heiße Specht.“',
          '„Als ich so alt war wie ihr, gab es hier im Laden eine Schatzsuche. Vierzig Jahre ist das her. Aber ich war viel zu ungeduldig und habe sie nie gelöst. Und jetzt haltet ihr das grüne Lesezeichen in der Hand!“',
          'Er beugt sich vor. „Ein Tipp von einem alten Rätselfreund: Die Eule in der Leseecke bewacht etwas.“',
        ],
        en: [
          '“Excuse me, are you watching us?” you ask politely. The man takes off his hat and blushes a little. “You caught me! My name is Mr Specht.”',
          '“When I was your age, there was a treasure hunt in this shop. That was forty years ago. But I was far too impatient, and I never solved it. And now you are holding the green bookmark!”',
          'He leans forward. “A tip from an old puzzle fan: the owl in the reading nook is guarding something.”',
        ],
      },
      choices: [
        {
          id: 'leseecke',
          label: { de: 'Zur Eule in die Leseecke gehen', en: 'Go to the owl in the reading nook' },
          to: 'leseecke',
        },
        {
          id: 'abendroth',
          label: { de: 'Mit Frau Abendroth sprechen', en: 'Talk to Mrs Abendroth' },
          to: 'abendroth',
        },
        {
          id: 'liste',
          label: { de: 'Die Bücherliste entschlüsseln', en: 'Crack the code in the book list' },
          to: 'buecherliste',
        },
      ],
    },
    {
      id: 'leseecke',
      kind: 'scene',
      scene: 'nook',
      cast: ['laura', 'juri'],
      title: { de: 'Die Eule in der Leseecke', en: 'The Owl in the Reading Nook' },
      text: {
        de: [
          'In der Leseecke stehen ein weicher Ohrensessel und eine Lampe mit grünem Schirm. Auf dem Sessel schläft Komma, die Ladenkatze. Sie hat sich zusammengerollt und sieht genauso aus, wie sie heißt.',
          'An der Wand hängt eine Uhr in Form einer Eule. Sie ist um halb fünf stehen geblieben. Seltsam: Ihre Augen schauen nicht nach vorn. Sie schauen nach unten auf ihren eigenen Bauch.',
        ],
        en: [
          'In the reading nook there is a soft wing chair and a lamp with a green shade. Comma, the shop cat, is asleep on the chair. She is curled up and looks exactly like her name.',
          'A clock shaped like an owl hangs on the wall. It stopped at half past four. How strange: its eyes aren’t looking straight ahead. They are looking down at its own tummy.',
        ],
      },
      choices: [
        {
          id: 'uhr',
          label: { de: 'Den Bauch der Eulenuhr untersuchen', en: 'Examine the owl clock’s tummy' },
          to: 'eulenuhr',
        },
        {
          id: 'liste',
          label: { de: 'Unter der Lampe die Bücherliste entschlüsseln', en: 'Crack the book list code under the lamp' },
          to: 'buecherliste',
        },
        {
          id: 'abendroth',
          label: { de: 'Mit Frau Abendroth sprechen', en: 'Talk to Mrs Abendroth' },
          to: 'abendroth',
        },
      ],
    },
    {
      id: 'eulenuhr',
      kind: 'scene',
      scene: 'nook',
      mood: 'mystery',
      cast: ['juri', 'laura'],
      clue: 'schluessel',
      title: { de: 'Klack, macht die Eule', en: 'Click, Goes the Owl' },
      text: {
        de: [
          'Du steigst auf einen Hocker, und Juri hält ihn gut fest. Im Bauch der Eule ist eine kleine Klappe. Du drückst vorsichtig darauf. Klack!',
          'Drinnen liegt ein Schlüssel aus Messing. An ihm hängt ein grünes Band, und darauf steht: „Ich öffne, was am Wasser wartet.“',
          'Komma macht ein Auge auf, gähnt und macht es wieder zu. Bestimmt hat sie es die ganze Zeit gewusst.',
        ],
        en: [
          'You climb onto a stool while Juri holds it steady. There is a little flap in the owl’s tummy. You press it carefully. Click!',
          'Inside is a brass key. A green ribbon is tied to it, and on the ribbon it says: “I open what waits by the water.”',
          'Comma opens one eye, yawns and closes it again. She probably knew all along.',
        ],
      },
      choices: [
        {
          id: 'liste',
          label: { de: 'Herausfinden, wo das Wasser ist: die Bücherliste!', en: 'Find out where the water is: the book list!' },
          to: 'buecherliste',
        },
        {
          id: 'abendroth',
          label: { de: 'Frau Abendroth den Schlüssel zeigen', en: 'Show Mrs Abendroth the key' },
          to: 'abendroth',
        },
        {
          id: 'specht',
          label: { de: 'Den Mann mit dem Hut ansprechen', en: 'Talk to the man in the hat' },
          to: 'specht',
          hiddenWith: 'schatzsuche',
        },
      ],
    },
    {
      id: 'buecherliste',
      kind: 'riddle',
      scene: 'bookmark',
      cast: [],
      title: { de: 'Bücher, die es nicht gibt', en: 'Books That Don’t Exist' },
      text: {
        de: [
          'Du legst das Lesezeichen unter die Lampe. Die Liste ist sauber untereinander geschrieben, in grüner Tinte. Unten steht: „Achte auf das, was zuerst kommt.“',
          '„Was kommt bei einem Buch denn zuerst?“, grübelt Juri. „Der Titel? Und beim Titel …?“',
        ],
        en: [
          'You put the bookmark under the lamp. The list is written neatly, one title below the other, in green ink. At the bottom it says: “Watch for what comes first.”',
          '“What comes first in a book?” ponders Juri. “The title? And what comes first in the title …?”',
        ],
      },
      riddle: {
        type: 'word',
        solution: { de: 'BRUNNEN', en: 'FOUNTAIN' },
        tiles: { de: 'ABENRSTU', en: 'AEFINOTU' },
        prompt: {
          de: 'Welcher Ort versteckt sich in der Liste? Tippe das Wort!',
          en: 'Which place is hidden in the list? Spell the word!',
        },
        exhibit: {
          title: { de: 'Bücherliste', en: 'Book list' },
          lines: {
            de: [
              'Bärenspuren im Schnee',
              'Rätsel um Mitternacht',
              'Unter der alten Brücke',
              'Nebel über dem See',
              'Neun kleine Schlüssel',
              'Eulen schlafen nie',
              'Nur Mut, Nora!',
            ],
            en: [
              'Footprints in the Snow',
              'Owls Never Sleep',
              'Under the Old Bridge',
              'Nine Little Keys',
              'The Midnight Riddle',
              'A Bear in the Attic',
              'Island of Lanterns',
              'Nora Is Not Afraid',
            ],
          },
          rule: { de: 'Achte auf das, was zuerst kommt.', en: 'Watch for what comes first.' },
        },
        hints: {
          de: [
            'Noch ergibt das keinen Ort. Schau dir bei jedem Titel nur den allerersten Buchstaben an.',
            'Du bist ganz nah dran! Lies die ersten Buchstaben von oben nach unten: B, R, U … Wie geht es weiter?',
            'Juri liest dir alle Anfangsbuchstaben vor: B – R – U – N – N – E – N. Dort plätschert Wasser!',
          ],
          en: [
            'That isn’t a place yet. Look at just the very first letter of every title.',
            'You’re so close! Read the first letters from top to bottom: F, O, U … What comes next?',
            'Juri reads all the first letters to you: F – O – U – N – T – A – I – N. Water splashes there!',
          ],
        },
        success: {
          de: 'BRUNNEN! Im Hinterhof der Buchhandlung steht doch einer!',
          en: 'FOUNTAIN! There’s one in the courtyard behind the shop!',
        },
      },
      onSolved: { label: { de: 'Schnell in den Hinterhof!', en: 'Quick, into the courtyard!' }, to: 'hinterhof' },
      choices: [
        {
          id: 'leseecke',
          label: { de: 'Erst noch in der Leseecke umsehen', en: 'Look around the reading nook first' },
          to: 'leseecke',
        },
      ],
    },
    {
      id: 'hinterhof',
      kind: 'scene',
      scene: 'courtyard',
      cast: ['laura', 'juri'],
      title: { de: 'Der Frosch mit der Eule', en: 'The Frog with the Owl' },
      text: {
        de: [
          'Der Regen hat aufgehört. Im Hinterhof glänzen die Pflastersteine, und der alte Brunnen gluckst vor sich hin. Auf seinem Rand sitzt ein Frosch aus Stein. In seinen Bauch ist eine winzige Eule geritzt!',
          'Du drehst vorsichtig an dem Frosch. Er bewegt sich! Darunter ist ein Hohlraum, und darin steht eine grüne Blechdose mit einem kleinen Schloss.',
        ],
        en: [
          'The rain has stopped. The cobblestones shine in the courtyard, and the old fountain gurgles to itself. A stone frog sits on its edge. A tiny owl is carved into its tummy!',
          'You turn the frog carefully. It moves! Underneath is a hollow space, and inside is a green tin with a little lock.',
        ],
      },
      choices: [
        {
          id: 'oeffnen',
          label: { de: 'Die Dose mit dem Eulenschlüssel öffnen', en: 'Open the tin with the owl key' },
          to: 'ueberlegen',
          requires: ['schluessel'],
        },
        {
          id: 'leseecke',
          label: { de: 'In der Leseecke nach einem Schlüssel suchen', en: 'Look for a key in the reading nook' },
          to: 'leseecke',
          hiddenWith: 'schluessel',
        },
        {
          id: 'abendroth',
          label: { de: 'Erst mit Frau Abendroth sprechen', en: 'Talk to Mrs Abendroth first' },
          to: 'abendroth',
        },
      ],
    },
    {
      id: 'ueberlegen',
      kind: 'scene',
      scene: 'courtyard',
      mood: 'mystery',
      cast: ['juri', 'laura'],
      title: { de: 'Die Frage auf dem Umschlag', en: 'The Question on the Envelope' },
      text: {
        de: [
          'Der Schlüssel passt! In der Dose liegt ein dicker Umschlag mit einem grünen Siegel. Darauf steht: „Öffne mich erst, wenn du weißt, wer ich bin.“',
          '„Wer hat das alles hier versteckt?“, fragt Juri. Du schlägst dein Notizbuch auf. Die Antwort muss in deinen Spuren stecken.',
        ],
        en: [
          'The key fits! In the tin lies a thick envelope with a green seal. On it is written: “Only open me once you know who I am.”',
          '“Who hid all of this?” asks Juri. You open your notebook. The answer must be somewhere in your clues.',
        ],
      },
      choices: [
        {
          id: 'konrad',
          label: { de: 'Es war Konrad Abendroth.', en: 'It was Konrad Abendroth.' },
          to: 'letztes-kapitel',
          requires: ['lesezeichen', 'foto'],
        },
        { id: 'specht', label: { de: 'Es war der Mann mit dem Hut.', en: 'It was the man in the hat.' }, to: 'falsche-faehrte' },
        { id: 'abendroth', label: { de: 'Es war Frau Abendroth.', en: 'It was Mrs Abendroth.' }, to: 'falsche-faehrte' },
        {
          id: 'laden',
          label: { de: 'Mir fehlt noch etwas. Zurück in den Laden!', en: 'I’m missing something. Back to the shop!' },
          to: 'abendroth',
        },
      ],
    },
    {
      id: 'falsche-faehrte',
      kind: 'scene',
      scene: 'courtyard',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      title: { de: 'Hm, das passt nicht', en: 'Hmm, That Doesn’t Fit' },
      text: {
        de: [
          'Juri kratzt sich am Kopf. „Der Mann mit dem Hut sieht eher aus, als würde er selbst etwas suchen. Und Frau Abendroth hätte uns das Versteck doch einfach zeigen können.“',
          'Du hältst den Umschlag ins Licht. Die Schrift ist schnörkelig und alt. Wer das geschrieben hat, liebte diesen Laden, lange bevor du geboren wurdest.',
        ],
        en: [
          'Juri scratches his head. “The man in the hat looks more like he’s searching for something himself. And Mrs Abendroth could simply have shown us the hiding place.”',
          'You hold the envelope up to the light. The writing is old and curly. Whoever wrote this loved the shop long before you were born.',
        ],
      },
      choices: [
        {
          id: 'nochmal',
          label: { de: 'Noch einmal nachdenken', en: 'Think again' },
          to: 'ueberlegen',
        },
        {
          id: 'laden',
          label: { de: 'Frau Abendroth um Rat fragen', en: 'Ask Mrs Abendroth for advice' },
          to: 'abendroth',
        },
      ],
    },
    {
      id: 'letztes-kapitel',
      kind: 'scene',
      scene: 'manuscript',
      mood: 'warm',
      cast: [],
      title: { de: 'Das letzte Kapitel fehlt', en: 'The Last Chapter Is Missing' },
      text: {
        de: [
          '„Konrad Abendroth!“, sagst du laut und brichst das Siegel. Im Umschlag steckt ein Heft: „Der Fall der grünen Eule. Eine Detektivgeschichte von Konrad Abendroth“.',
          'Ihr lest, bis die Straßenlaternen angehen. Die Geschichte ist wunderbar! Aber die letzten Seiten sind leer. Nur ein Satz steht dort: „Liebe Finderin, lieber Finder, dieses Ende gehört dir.“',
          'Dein Herz klopft. Was machst du mit diesem Schatz?',
        ],
        en: [
          '“Konrad Abendroth!” you say out loud, and you break the seal. Inside the envelope is a booklet: “The Case of the Green Owl. A Detective Story by Konrad Abendroth”.',
          'You both read until the street lamps come on. The story is wonderful! But the last pages are blank. There is just one sentence: “Dear finder, this ending belongs to you.”',
          'Your heart is thumping. What will you do with this treasure?',
        ],
      },
      choices: [
        {
          id: 'schreiben',
          label: { de: 'Das Ende schreiben und allen vorlesen', en: 'Write the ending and read it to everyone' },
          to: 'ende-meister',
        },
        {
          id: 'verstecken',
          label: { de: 'Alles wieder verstecken, mit einem neuen Rätsel', en: 'Hide it all again, with a brand-new riddle' },
          to: 'ende-geheim',
        },
      ],
    },
    {
      id: 'ende-meister',
      kind: 'ending',
      rank: 'master',
      scene: 'reading',
      mood: 'party',
      cast: ['juri', 'laura', 'abendroth', 'specht'],
      title: { de: 'Ein Ende von Laura', en: 'An Ending by Laura' },
      text: {
        de: [
          'Drei Nachmittage lang schreibst du, natürlich mit grüner Tinte. Dann ist die Buchhandlung Eselsohr voller Menschen. Herr Specht sitzt in der ersten Reihe und hält seinen Hut auf den Knien.',
          'Du liest vor. Beim letzten Satz ist es mucksmäuschenstill, und dann klatschen alle! Frau Abendroth wischt sich eine Träne von der Wange. „Das hätte meinem Vater gefallen“, sagt sie.',
          'Am nächsten Tag hängt ein neues Schild über dem Krimi-Regal: „Lauras Ecke. Empfohlen von der Meisterdetektivin“. Komma liegt schon davor und schnurrt.',
        ],
        en: [
          'You write for three whole afternoons, in green ink of course. Then the Dog-Ear Bookshop fills up with people. Mr Specht sits in the front row with his hat on his knees.',
          'You read aloud. At the last sentence it is as quiet as can be, and then everybody claps! Mrs Abendroth wipes a tear from her cheek. “My father would have loved that,” she says.',
          'The next day, a new sign hangs above the detective stories: “Laura’s Corner. Recommended by the Master Detective”. Comma is already lying in front of it, purring.',
        ],
      },
      teaser: {
        de: 'Eine Geschichte ohne Ende wartet am Brunnen. Weißt du, wer sie versteckt hat?',
        en: 'A story without an ending is waiting by the fountain. Do you know who hid it?',
      },
    },
    {
      id: 'ende-geheim',
      kind: 'ending',
      rank: 'alternate',
      scene: 'nook',
      mood: 'warm',
      cast: ['laura', 'juri'],
      title: { de: 'Das neue Geheimnis', en: 'The New Secret' },
      text: {
        de: [
          'Eine Woche lang tüftelst du an einer neuen Bücherliste. Dann kommt das Heft zurück in die Dose, der Schlüssel zurück in die Eule und das grüne Lesezeichen in einen brandneuen Krimi.',
          'Nur du, Juri und Komma kennen das Geheimnis. Und Komma verrät nichts.',
          'Manchmal sitzt du jetzt im Ohrensessel und schaust über den Rand deines Buches. Da! Ein Kind zieht den Krimi aus dem Regal. Etwas Grünes segelt auf den Teppich. Du grinst und blätterst ganz leise um.',
        ],
        en: [
          'For a whole week, you work on a new book list. Then the booklet goes back into the tin, the key goes back into the owl, and the green bookmark goes into a brand-new detective novel.',
          'Only you, Juri and Comma know the secret. And Comma never tells.',
          'Sometimes you sit in the wing chair and peek over the top of your book. There! A child pulls the novel off the shelf. Something green flutters onto the carpet. You grin and turn your page very quietly.',
        ],
      },
      teaser: {
        de: 'Muss ein Schatz immer gezeigt werden? Vielleicht kannst du selbst ein Rätsel verstecken.',
        en: 'Does a treasure always have to be shown? Perhaps you could hide a riddle of your own.',
      },
    },
    {
      id: 'ende-kakao',
      kind: 'ending',
      rank: 'alternate',
      scene: 'shop',
      mood: 'warm',
      cast: ['juri', 'laura', 'abendroth'],
      title: { de: 'Kakao und eine alte Geschichte', en: 'Cocoa and an Old Story' },
      text: {
        de: [
          'Der Kakao dampft in dicken Tassen. Frau Abendroth erzählt von ihrem Vater. Vor vierzig Jahren hat er für die Kinder im Kiez eine Schatzsuche versteckt. Bis heute hat niemand sie zu Ende gelöst.',
          '„Und euer Lesezeichen gehört dazu“, sagt sie. Draußen wird es dunkel, und der Laden schließt. Zum Abschied schenkt sie dir „Die flüsternde Uhr“, mit dem grünen Lesezeichen darin.',
          'Auf dem Heimweg hüpfst du über die Pfützen. Es war ein gemütlicher Nachmittag. Aber du weißt genau: Dieser Fall ist noch nicht zu Ende.',
        ],
        en: [
          'The cocoa steams in chunky mugs. Mrs Abendroth tells you about her father. Forty years ago, he hid a treasure hunt for the children of the neighbourhood. To this day, nobody has solved it to the end.',
          '“And your bookmark is part of it,” she says. It is getting dark outside, and the shop is closing. As a goodbye present she gives you “The Whispering Clock”, with the green bookmark inside.',
          'On the way home, you hop over the puddles. It was a cosy afternoon. But you know one thing for sure: this case isn’t over yet.',
        ],
      },
      teaser: {
        de: 'Frau Abendroth kocht Kakao. Hast du Zeit für eine lange Geschichte?',
        en: 'Mrs Abendroth is making cocoa. Do you have time for a long story?',
      },
    },
  ],
};
