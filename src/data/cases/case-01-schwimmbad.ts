import type { DetectiveCase } from '../types';

export const case01: DetectiveCase = {
  id: 'case-01-schwimmbad',
  number: 1,
  emblem: 'dolphin',
  title: { de: 'Das Rätsel im Schwimmbad', en: 'The Mystery at the Swim Club' },
  tagline: {
    de: 'Der Goldene Delfin ist weg, und in einer Stunde beginnt das große Schwimmfest!',
    en: 'The Golden Dolphin is gone, and the big swim meet starts in one hour!',
  },
  place: { de: 'Schwimmhalle am Kastanienufer', en: 'Chestnut Bank Swimming Pool' },
  start: 'start',
  badge: {
    title: { de: 'Delfin-Abzeichen', en: 'Dolphin Badge' },
    description: {
      de: 'Finde das Meister-Ende im Schwimmbad.',
      en: 'Find the master ending at the swim club.',
    },
  },
  clues: [
    {
      id: 'flossenspur',
      icon: 'flipper',
      title: { de: 'Flossenspur', en: 'Flipper prints' },
      note: {
        de: 'Nasse Abdrücke von kleinen Schwimmflossen. Die rechte Flosse hat vorne eine Kerbe.',
        en: 'Wet prints from small flippers. The right one has a nick at the front.',
      },
    },
    {
      id: 'poliertuch',
      icon: 'cloth',
      title: { de: 'Glitzerndes Putztuch', en: 'Glittery polishing cloth' },
      note: {
        de: 'Riecht nach Zitrone und glänzt golden. Auf dem Namensschild steht nur noch ein T.',
        en: 'Smells of lemon and shines gold. The name tag has faded. Only a T is left.',
      },
    },
    {
      id: 'handtuch',
      icon: 'towel',
      title: { de: 'Das gelbe Bündel', en: 'The yellow bundle' },
      note: {
        de: 'Nele hat jemanden gesehen: mit einem gelben Handtuch-Bündel, auf dem Weg zum Geräteschuppen.',
        en: 'Nele saw someone carrying a yellow towel bundle to the equipment shed.',
      },
    },
    {
      id: 'ausleihliste',
      icon: 'list',
      title: { de: 'Die Ausleihliste', en: 'The flipper list' },
      note: {
        de: 'Flossen ausgeliehen: Nele (Größe 37), Timo (Größe 36), Herr Pawlak (Größe 46).',
        en: 'Flippers borrowed by Nele (size 37), Timo (size 36) and Mr Pawlak (size 46).',
      },
    },
  ],
  nodes: [
    {
      id: 'start',
      kind: 'scene',
      scene: 'pool-vitrine',
      cast: ['laura', 'juri', 'kemal'],
      title: { de: 'Die leere Vitrine', en: 'The Empty Cabinet' },
      text: {
        de: [
          'Es riecht nach Chlor und Pommes, und überall glitzert das Wasser. In einer Stunde beginnt das große Schwimmfest in der Schwimmhalle am Kastanienufer. Deinen grünen Badeanzug hast du schon unter der Jacke an.',
          'Da ruft Trainer Kemal quer durch die Halle: „Der Goldene Delfin ist weg!“ Die Glastür der Vitrine steht offen. Auf dem blauen Samt sieht man nur noch einen runden Abdruck.',
          'Dein bester Freund Juri lässt fast sein Käsebrötchen fallen. „Ein Pokal schwimmt doch nicht einfach davon, auch wenn er Flossen hat“, flüstert er. Du ziehst dein grünes Notizbuch heraus. Das ist ein Fall für das Detektivbüro Laura!',
        ],
        en: [
          'The air smells of chlorine and chips, and the water glitters everywhere you look. In one hour, the big swim meet begins at the Chestnut Bank pool. You are already wearing your green swimsuit under your jacket.',
          'Suddenly Coach Kemal shouts right across the hall: “The Golden Dolphin is gone!” The glass door of the trophy cabinet is wide open. All that is left on the blue velvet is a round dent.',
          'Your best friend Juri nearly drops his cheese roll. “A trophy can’t just swim away, even if it has fins,” he whispers. You pull out your green notebook. This is a case for the Detective Agency Laura!',
        ],
      },
      choices: [
        {
          id: 'boden',
          label: { de: 'Den Boden vor der Vitrine untersuchen', en: 'Examine the floor by the cabinet' },
          to: 'spuren',
        },
        {
          id: 'leute',
          label: { de: 'Die Leute am Becken befragen', en: 'Question the people by the pool' },
          to: 'nele',
        },
      ],
    },
    {
      id: 'spuren',
      kind: 'scene',
      scene: 'pool-prints',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      clue: 'flossenspur',
      title: { de: 'Platsch, platsch, platsch', en: 'Splish, Splash, Splosh' },
      text: {
        de: [
          'Du gehst in die Hocke. Auf den Fliesen glänzen nasse Abdrücke, breit wie Pfannkuchen. Das sind keine Füße. Das sind Schwimmflossen!',
          'Juri stellt seinen Schuh daneben. „Kaum größer als meiner“, sagt er. „Das war bestimmt kein Riese.“ Und dir fällt noch etwas auf: Jeder rechte Abdruck hat vorne eine kleine Kerbe, als hätte jemand ein Stück herausgeknabbert.',
          'Die Spur watschelt an der Vitrine vorbei und verschwindet in der Umkleide.',
        ],
        en: [
          'You crouch down. Wet prints are shining on the tiles, as wide as pancakes. Those aren’t feet. Those are flippers!',
          'Juri puts his shoe next to one. “Hardly bigger than mine,” he says. “So it wasn’t a giant.” Then you notice something else: every right print has a little nick at the front, as if somebody had nibbled a piece off.',
          'The trail waddles past the cabinet and disappears into the changing room.',
        ],
      },
      choices: [
        {
          id: 'umkleide',
          label: { de: 'Der Spur in die Umkleide folgen', en: 'Follow the trail into the changing room' },
          to: 'umkleide',
        },
        {
          id: 'pawlak',
          label: { de: 'Hausmeister Pawlak nach den Flossen fragen', en: 'Ask Mr Pawlak, the caretaker, about flippers' },
          to: 'pawlak',
        },
      ],
    },
    {
      id: 'nele',
      kind: 'scene',
      scene: 'pool-lanes',
      cast: ['laura', 'juri', 'nele'],
      title: { de: 'Nele hat ein Geheimnis', en: 'Nele Has a Secret' },
      text: {
        de: [
          'Am Beckenrand dehnt sich Nele, die Kapitänin der Seeotter. Letztes Jahr hat ihre Mannschaft den Pokal nur ganz knapp verpasst. Als du näher kommst, versteckt sie schnell etwas hinter ihrem Rücken.',
          '„Der Goldene Delfin? Keine Ahnung!“, sagt sie und wird rot. Juri stupst dich an. „Die verheimlicht was“, raunt er.',
          'Das stimmt wohl. Aber ist es wirklich der Pokal?',
        ],
        en: [
          'Nele, captain of the Sea Otters, is stretching at the edge of the pool. Last year her team missed the trophy by a whisker. As you come closer, she quickly hides something behind her back.',
          '“The Golden Dolphin? No idea!” she says, and her cheeks turn red. Juri nudges you. “She’s hiding something,” he mutters.',
          'He is probably right. But is it really the trophy?',
        ],
      },
      choices: [
        {
          id: 'fragen',
          label: { de: '„Hast du etwas Ungewöhnliches gesehen?“', en: '“Have you seen anything unusual?”' },
          to: 'nele-tipp',
        },
        {
          id: 'beschuldigen',
          label: { de: '„Du hast den Pokal, gib es zu!“', en: '“You’ve got the trophy, admit it!”' },
          to: 'ende-otter',
        },
      ],
    },
    {
      id: 'nele-tipp',
      kind: 'scene',
      scene: 'pool-lanes',
      mood: 'warm',
      cast: ['laura', 'nele'],
      clue: 'handtuch',
      title: { de: 'Ein Otter umarmt einen Delfin', en: 'An Otter Hugs a Dolphin' },
      text: {
        de: [
          'Nele atmet auf und zeigt dir ihr Geheimnis: eine selbst gemalte Karte für Trainer Kemal. Darauf umarmt ein Otter einen Delfin. „Das soll eine Überraschung werden. Verrätst du mich?“ Du legst den Finger auf die Lippen. Ehrensache!',
          '„Aber etwas war wirklich komisch“, erzählt Nele. „Vorhin ist jemand mit einem dicken gelben Handtuch-Bündel zum Geräteschuppen gewatschelt. Platsch, platsch, platsch! Das Gesicht konnte ich nicht sehen.“',
          'Ein Bündel, so groß wie ein Pokal? Das schreibst du sofort auf.',
        ],
        en: [
          'Nele breathes out and shows you her secret: a card she has painted for Coach Kemal. On it, an otter is hugging a dolphin. “It’s meant to be a surprise. Will you tell on me?” You put a finger to your lips. Detective’s honour!',
          '“But something really was strange,” says Nele. “Someone waddled off to the equipment shed with a fat yellow towel bundle. Splish, splash, splosh! I couldn’t see their face.”',
          'A bundle as big as a trophy? You write that down at once.',
        ],
      },
      choices: [
        {
          id: 'umkleide',
          label: { de: 'In der Umkleide nach Spuren suchen', en: 'Look for clues in the changing room' },
          to: 'umkleide',
        },
        {
          id: 'pawlak',
          label: { de: 'Hausmeister Pawlak nach dem Schuppen fragen', en: 'Ask Mr Pawlak, the caretaker, about the shed' },
          to: 'pawlak',
        },
        {
          id: 'schuppen',
          label: { de: 'Direkt zum Geräteschuppen laufen', en: 'Run straight to the equipment shed' },
          to: 'bahnenplan',
        },
      ],
    },
    {
      id: 'umkleide',
      kind: 'scene',
      scene: 'pool-lockers',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      title: { de: 'Es tropft in der Umkleide', en: 'Drip-Drop in the Changing Room' },
      text: {
        de: [
          'Plitsch. Plitsch. Irgendwo tropft ein Wasserhahn. Vor einer langen Holzbank glänzt eine große Pfütze.',
          '„Hier hat jemand eine Pause gemacht“, sagst du. Von der Pfütze führt eine nasse Spur weiter zur Hintertür. Dahinter liegt der Hof mit dem Geräteschuppen.',
          'Juri beugt sich hinunter. „Du, Laura? Unter der Bank liegt etwas Blaues.“',
        ],
        en: [
          'Drip. Drop. Somewhere a tap is leaking. A big puddle is shining in front of a long wooden bench.',
          '“Someone took a break here,” you say. From the puddle, a wet trail leads on to the back door. Behind it is the yard with the equipment shed.',
          'Juri bends down. “Laura? There’s something blue under the bench.”',
        ],
      },
      choices: [
        {
          id: 'bank',
          label: { de: 'Unter die Bank krabbeln', en: 'Crawl under the bench' },
          to: 'bank',
        },
        {
          id: 'hintertuer',
          label: { de: 'Der Spur durch die Hintertür folgen', en: 'Follow the trail through the back door' },
          to: 'bahnenplan',
        },
        {
          id: 'pawlak',
          label: { de: 'Hausmeister Pawlak suchen', en: 'Look for Mr Pawlak, the caretaker' },
          to: 'pawlak',
        },
      ],
    },
    {
      id: 'bank',
      kind: 'scene',
      scene: 'pool-lockers',
      cast: ['juri', 'laura'],
      clue: 'poliertuch',
      title: { de: 'Gold im Putztuch', en: 'Gold in the Cloth' },
      text: {
        de: [
          'Du angelst ein blaues Tuch unter der Bank hervor. Es riecht nach Zitrone. Als du es ins Licht hältst, glitzert es golden!',
          '„Ist das Goldstaub?“, fragt Juri mit großen Augen. Du schüttelst den Kopf. „Das ist Politur. Damit hat jemand den Pokal geputzt.“ Seltsam! Wer etwas stehlen will, putzt es doch nicht vorher.',
          'In einer Ecke ist ein Namensschild eingenäht. Die Schrift ist verwaschen. Nur den ersten Buchstaben kannst du noch lesen: ein T.',
        ],
        en: [
          'You fish a blue cloth out from under the bench. It smells of lemon. When you hold it up to the light, it glitters like gold!',
          '“Is that gold dust?” asks Juri, his eyes wide. You shake your head. “It’s polish. Someone used this to clean the trophy.” How odd! A thief wouldn’t polish something before stealing it.',
          'A name tag is sewn into one corner. The writing has washed out. You can only read the first letter: a T.',
        ],
      },
      choices: [
        {
          id: 'hintertuer',
          label: { de: 'Durch die Hintertür zum Geräteschuppen', en: 'Through the back door to the equipment shed' },
          to: 'bahnenplan',
        },
        {
          id: 'pawlak',
          label: { de: 'Hausmeister Pawlak das Tuch zeigen', en: 'Show the cloth to Mr Pawlak, the caretaker' },
          to: 'pawlak',
        },
        {
          id: 'becken',
          label: { de: 'Nele am Becken befragen', en: 'Question Nele by the pool' },
          to: 'nele',
          hiddenWith: 'handtuch',
        },
      ],
    },
    {
      id: 'pawlak',
      kind: 'scene',
      scene: 'pool-lanes',
      cast: ['laura', 'juri', 'pawlak'],
      clue: 'ausleihliste',
      title: { de: 'Herr Pawlak führt Liste', en: 'Mr Pawlak Keeps a List' },
      text: {
        de: [
          'Hausmeister Pawlak hängt gerade bunte Wimpel auf. „Schwimmflossen?“, brummt er freundlich. „Die leihe ich aus. Und alles kommt auf meine Liste.“',
          'Du liest: Nele, Größe 37. Timo, Größe 36. Pawlak, Größe 46. „Mit meinen putze ich den Beckenboden“, sagt er stolz. „Ich tauche wie ein Seehund!“',
          'Dann zeigt er zum Hof. „Im Geräteschuppen liegen noch mehr. Den Code für das Schloss vergesse ich ständig. Deshalb hängt ein Merkzettel an der Tür. Aber verschlüsselt! Den versteht nur, wer den Bahnenplan lesen kann.“',
        ],
        en: [
          'Mr Pawlak, the caretaker, is hanging up colourful bunting. “Flippers?” he says in his friendly, rumbling voice. “I lend them out. And everything goes on my list.”',
          'You read: Nele, size 37. Timo, size 36. Pawlak, size 46. “I use mine to clean the bottom of the pool,” he says proudly. “I dive like a seal!”',
          'Then he points to the yard. “There are more in the equipment shed. I keep forgetting the code for the lock, so there’s a note on the door. But it’s in code! You can only solve it if you can read the lane plan.”',
        ],
      },
      choices: [
        {
          id: 'schuppen',
          label: { de: 'Zum Geräteschuppen gehen', en: 'Go to the equipment shed' },
          to: 'bahnenplan',
        },
        {
          id: 'umkleide',
          label: { de: 'In der Umkleide weitersuchen', en: 'Search the changing room' },
          to: 'umkleide',
        },
      ],
    },
    {
      id: 'bahnenplan',
      kind: 'riddle',
      scene: 'pool-shed-door',
      cast: ['laura', 'juri'],
      title: { de: 'Das Schloss am Geräteschuppen', en: 'The Lock on the Equipment Shed' },
      text: {
        de: [
          'Vor dem Geräteschuppen glänzt eine frische Pfütze. Hier war gerade jemand! An der Tür hängt ein Schloss mit drei Zahlenrädern. Darüber kleben der Bahnenplan und ein Merkzettel.',
          '„Zahlen, die sich hinter Tieren verstecken“, murmelt Juri. „Das ist deine Abteilung, Laura.“',
        ],
        en: [
          'There is a fresh puddle in front of the equipment shed. Somebody was here just now! A lock with three number wheels hangs on the door. Above it are the lane plan and a note.',
          '“Numbers hiding behind animals,” mumbles Juri. “That’s your department, Laura.”',
        ],
      },
      riddle: {
        type: 'code',
        solution: '354',
        prompt: {
          de: 'Lies den Plan und den Merkzettel. Welche drei Zahlen öffnen das Schloss?',
          en: 'Read the plan and the note. Which three numbers open the lock?',
        },
        exhibit: {
          title: { de: 'Bahnenplan', en: 'Lane plan' },
          rows: [
            { label: { de: 'Bahn 1', en: 'Lane 1' }, value: { de: 'Delfine', en: 'Dolphins' } },
            { label: { de: 'Bahn 2', en: 'Lane 2' }, value: { de: 'Frösche', en: 'Frogs' } },
            { label: { de: 'Bahn 3', en: 'Lane 3' }, value: { de: 'Seepferdchen', en: 'Seahorses' } },
            { label: { de: 'Bahn 4', en: 'Lane 4' }, value: { de: 'Delfine', en: 'Dolphins' } },
            { label: { de: 'Bahn 5', en: 'Lane 5' }, value: { de: 'Haie', en: 'Sharks' } },
            { label: { de: 'Bahn 6', en: 'Lane 6' }, value: { de: 'Frösche', en: 'Frogs' } },
          ],
          noteTitle: { de: 'Merkzettel', en: 'Note' },
          notes: {
            de: [
              'Auf welcher Bahn schwimmen die Seepferdchen?',
              'Auf welcher Bahn schwimmen die Haie?',
              'Wie viele Bahnen haben Delfine und Frösche zusammen?',
            ],
            en: [
              'Which lane do the Seahorses swim in?',
              'Which lane do the Sharks swim in?',
              'How many lanes do the Dolphins and Frogs have altogether?',
            ],
          },
        },
        hints: {
          de: [
            'Noch klemmt das Schloss. Such zuerst die Seepferdchen im Plan. Ihre Bahn ist deine erste Zahl.',
            'Guter Versuch! Bei der dritten Zahl musst du zählen: Die Delfine haben zwei Bahnen. Und die Frösche?',
            'Juri hilft dir: Seepferdchen auf Bahn 3, Haie auf Bahn 5. Und 2 Delfin-Bahnen plus 2 Frosch-Bahnen sind …?',
          ],
          en: [
            'The lock won’t budge yet. Find the Seahorses in the plan first. Their lane is your first number.',
            'Good try! You need to count for the third number: the Dolphins have two lanes. What about the Frogs?',
            'Juri helps you: Seahorses in lane 3, Sharks in lane 5. And 2 Dolphin lanes plus 2 Frog lanes make …?',
          ],
        },
        success: { de: 'Klick! Das Schloss springt auf.', en: 'Click! The lock springs open.' },
      },
      onSolved: { label: { de: 'Leise in den Schuppen schleichen', en: 'Sneak into the shed' }, to: 'schuppen' },
      choices: [
        {
          id: 'umkleide',
          label: { de: 'Lieber noch in der Umkleide suchen', en: 'Search the changing room first' },
          to: 'umkleide',
        },
      ],
    },
    {
      id: 'schuppen',
      kind: 'scene',
      scene: 'pool-shed',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      title: { de: 'Unter dem gelben Handtuch', en: 'Under the Yellow Towel' },
      text: {
        de: [
          'Im Schuppen ist es dämmrig und riecht nach Gummi. Bunte Schwimmnudeln stehen in einer Tonne wie Riesen-Spaghetti. Auf einer Kiste liegt ein gelbes Handtuch, und darunter ist etwas Rundes.',
          'Du hebst eine Ecke an. Der Goldene Delfin! Er glänzt wie neu. Aber seine Schwanzflosse liegt lose daneben, zusammen mit einer Tube Kleber.',
          'Da raschelt es hinter den Schwimmbrettern. Dann ist es wieder mucksmäuschenstill.',
        ],
        en: [
          'It is dim in the shed and smells of rubber. Colourful pool noodles stand in a barrel like giant spaghetti. A yellow towel is lying on a crate, and there is something round underneath.',
          'You lift one corner. The Golden Dolphin! It shines like new. But its tail fin has come off and is lying next to it, beside a tube of glue.',
          'Something rustles behind the kickboards. Then it is as quiet as a mouse again.',
        ],
      },
      choices: [
        {
          id: 'nachdenken',
          label: { de: 'Nachdenken: Wer hat ihn hierhergebracht?', en: 'Think: who brought it here?' },
          to: 'ueberlegen',
        },
        {
          id: 'zurueck',
          label: { de: 'Den Pokal sofort zurückbringen', en: 'Take the trophy back right away' },
          to: 'ende-pokal',
        },
      ],
    },
    {
      id: 'ueberlegen',
      kind: 'scene',
      scene: 'pool-shed',
      cast: ['juri', 'laura'],
      title: { de: 'Alle Spuren auf den Tisch', en: 'Time to Put the Clues Together' },
      text: {
        de: [
          'Du setzt dich auf einen Stapel Schwimmbretter und schlägst dein Notizbuch auf. Wer hat den Pokal hierhergebracht? Und warum liegt da Kleber?',
          '„Jede Spur zählt“, flüstert Juri. „Lies alles noch einmal ganz genau.“',
        ],
        en: [
          'You sit down on a pile of kickboards and open your notebook. Who brought the trophy here? And why is there glue?',
          '“Every clue counts,” whispers Juri. “Read everything again, very carefully.”',
        ],
      },
      choices: [
        {
          id: 'timo',
          label: { de: 'Es war Timo.', en: 'It was Timo.' },
          to: 'timo',
          requires: ['poliertuch', 'ausleihliste'],
        },
        { id: 'nele', label: { de: 'Es war Nele.', en: 'It was Nele.' }, to: 'falsche-faehrte' },
        { id: 'pawlak', label: { de: 'Es war Herr Pawlak.', en: 'It was Mr Pawlak.' }, to: 'falsche-faehrte' },
        {
          id: 'zurueck',
          label: { de: 'Mir fehlt noch etwas. Zurück in die Umkleide!', en: 'I’m missing something. Back to the changing room!' },
          to: 'umkleide',
        },
      ],
    },
    {
      id: 'falsche-faehrte',
      kind: 'scene',
      scene: 'pool-shed',
      mood: 'mystery',
      cast: ['laura', 'juri'],
      title: { de: 'Eine falsche Fährte', en: 'A False Trail' },
      text: {
        de: [
          'Du denkst laut nach. Aber irgendetwas passt nicht. „Herr Pawlak hat eine ganze Werkstatt“, sagt Juri. „Der muss doch nichts heimlich kleben. Und Nele, die Kapitänin der Seeotter, will den Pokal doch gewinnen und nicht verstecken.“',
          'Du streichst beide Namen durch. Halb so schlimm! Jede falsche Fährte bringt dich ein Stück näher an die richtige.',
        ],
        en: [
          'You think out loud. But something doesn’t fit. “Mr Pawlak has a whole workshop,” says Juri. “He wouldn’t need to glue things in secret. And Nele, the captain of the Sea Otters, wants to win the trophy, not hide it.”',
          'You cross out both names. Never mind! Every false trail brings you a little closer to the right one.',
        ],
      },
      choices: [
        {
          id: 'nochmal',
          label: { de: 'Noch einmal nachdenken', en: 'Think again' },
          to: 'ueberlegen',
        },
        {
          id: 'pokal',
          label: { de: 'Den Pokal einfach zurückbringen', en: 'Just take the trophy back' },
          to: 'ende-pokal',
        },
      ],
    },
    {
      id: 'timo',
      kind: 'scene',
      scene: 'pool-shed',
      mood: 'warm',
      cast: ['juri', 'laura', 'timo'],
      title: { de: 'Hinter den Schwimmbrettern', en: 'Behind the Kickboards' },
      text: {
        de: [
          '„Timo?“, sagst du leise. „Du kannst rauskommen. Wir sind nicht böse.“ Die Schwimmbretter wackeln. Dahinter hockt Timo aus deiner Schwimmgruppe. Seine rechte Flosse hat vorne eine Kerbe.',
          '„Ich wollte den Pokal nur putzen“, schnieft er. „Als Überraschung für Trainer Kemal. Dann war plötzlich die Schwanzflosse ab, und ich habe mich nicht getraut, es zu sagen.“',
          'Du schaust auf die Uhr. Noch zwanzig Minuten bis zum Start.',
        ],
        en: [
          '“Timo?” you say softly. “You can come out. We’re not cross.” The kickboards wobble. Behind them sits Timo from your swimming group. His right flipper has a nick at the front.',
          '“I only wanted to polish the trophy,” he sniffs. “As a surprise for Coach Kemal. Then the tail fin suddenly came off, and I didn’t dare tell anyone.”',
          'You look at the clock. Twenty minutes until the start.',
        ],
      },
      choices: [
        {
          id: 'zusammen',
          label: { de: '„Komm, wir reparieren ihn zusammen!“', en: '“Come on, let’s fix it together!”' },
          to: 'ende-meister',
        },
        {
          id: 'mut',
          label: { de: '„Wir kommen mit, wenn du es Kemal erzählst.“', en: '“We’ll come with you when you tell Kemal.”' },
          to: 'ende-meister',
        },
      ],
    },
    {
      id: 'ende-meister',
      kind: 'ending',
      rank: 'master',
      scene: 'pool-podium',
      mood: 'party',
      cast: ['timo', 'laura', 'juri', 'kemal'],
      title: { de: 'Der Goldene Delfin springt wieder', en: 'The Golden Dolphin Leaps Again' },
      text: {
        de: [
          'Zu dritt lauft ihr in Herrn Pawlaks Werkstatt. Ein Tropfen Spezialkleber, einmal kräftig pusten, und die Schwanzflosse sitzt fester als je zuvor. Dann erzählt Timo Trainer Kemal alles, und du stehst direkt neben ihm.',
          'Kemal legt ihm die Hand auf die Schulter. „Den Pokal zu putzen war lieb von dir. Und die Wahrheit zu sagen war richtig mutig.“ Timo strahlt fast so hell wie der Delfin.',
          'Dann springst du ins Wasser und schwimmst so schnell wie noch nie. Aus dem Lautsprecher schallt es durch die ganze Halle: „Applaus für unsere Meisterdetektivin Laura!“',
        ],
        en: [
          'The three of you run to Mr Pawlak’s workshop. One drop of special glue, one big puff of air, and the tail fin sits tighter than ever. Then Timo tells Coach Kemal everything, with you standing right beside him.',
          'Kemal puts a hand on his shoulder. “Polishing the trophy was kind. And telling the truth was really brave.” Timo beams almost as brightly as the dolphin.',
          'Then you dive into the water and swim faster than ever before. A voice rings out from the loudspeaker: “A big round of applause for our Master Detective, Laura!”',
        ],
      },
      teaser: {
        de: 'Wer hat den Pokal versteckt? Mit genug Spuren im Notizbuch findest du es heraus.',
        en: 'Who hid the trophy? Collect enough clues in your notebook and you’ll find out.',
      },
    },
    {
      id: 'ende-pokal',
      kind: 'ending',
      rank: 'alternate',
      scene: 'pool-podium',
      mood: 'warm',
      cast: ['laura', 'juri', 'kemal'],
      title: { de: 'Der Pokal ist zurück', en: 'The Trophy Is Back' },
      text: {
        de: [
          'Vorsichtig trägst du den Goldenen Delfin zurück in die Halle. Alle jubeln! Trainer Kemal bindet die lose Flosse mit einem grünen Band fest. „Sieht sogar schicker aus als vorher“, findet er. Das Schwimmfest kann beginnen.',
          'Am Abend entdeckst du in deiner Schwimmtasche einen Zettel: „Danke, dass du ihn gefunden hast. Es tut mir leid.“ Ein Name steht nicht darunter.',
          'Wer das wohl geschrieben hat? In deinem Notizbuch bleibt ein großes Fragezeichen.',
        ],
        en: [
          'Very carefully, you carry the Golden Dolphin back into the hall. Everybody cheers! Coach Kemal ties the loose fin on with a green ribbon. “It looks even smarter than before,” he decides. The swim meet can begin.',
          'That evening you find a note in your swimming bag: “Thank you for finding it. I’m sorry.” There is no name on it.',
          'Who could have written that? A big question mark stays in your notebook.',
        ],
      },
      teaser: {
        de: 'Was passiert, wenn du den Pokal im Schuppen gleich zurückbringst?',
        en: 'What happens if you take the trophy straight back from the shed?',
      },
    },
    {
      id: 'ende-otter',
      kind: 'ending',
      rank: 'alternate',
      scene: 'pool-lanes',
      mood: 'warm',
      cast: ['juri', 'laura', 'nele'],
      title: { de: 'Die Otter-Überraschung', en: 'The Otter Surprise' },
      text: {
        de: [
          'Plötzlich ist es ganz still. Langsam holt Nele hervor, was sie versteckt hat: eine selbst gemalte Karte für Trainer Kemal. Darauf umarmt ein Otter einen Delfin. Du wirst rot bis zu den Ohren.',
          '„Entschuldigung, Nele. Ich habe geraten, statt Beweise zu sammeln.“ Nele grinst. „Schon gut. Dann suchen wir jetzt zusammen!“ Seeotter und Delfine durchkämmen die ganze Halle.',
          'Als ihr zurückkommt, steht der Pokal wieder in der Vitrine, blitzblank geputzt. Niemand weiß, wer ihn gebracht hat. Du hast eine neue Freundin gewonnen. Aber der Fall bleibt rätselhaft.',
        ],
        en: [
          'Suddenly it is very quiet. Slowly, Nele shows you what she was hiding: a card she has painted for Coach Kemal. On it, an otter is hugging a dolphin. You blush right up to your ears.',
          '“I’m sorry, Nele. I was guessing instead of collecting evidence.” Nele grins. “That’s all right. Let’s search together!” Sea Otters and Dolphins comb the whole building.',
          'When you come back, the trophy is standing in the cabinet again, polished and gleaming. Nobody knows who brought it. You have made a new friend. But the case is still a puzzle.',
        ],
      },
      teaser: {
        de: 'Nele versteckt etwas. Was passiert, wenn du sie einfach beschuldigst?',
        en: 'Nele is hiding something. What happens if you simply accuse her?',
      },
    },
  ],
};
