const g3 = `# Changelog

Lo que va cambiando en Rune Survivors. Los jugadores lo ven en el juego (botón «Novedades» de la portada, una pestaña
por publicación), así que solo van cosas del juego en sí (clases, skills, stages, jefes, equipo, equilibrio, sistemas,
arreglos) contadas para quien juega; nada de cambios internos ni de la web. La versión en inglés está en
CHANGELOG.en.md (mismas secciones).

Cómo se usa:
- «Sin publicar» es el borrador del próximo bloque: ahí se apunta según se va haciendo y los jugadores no lo ven.
- «Para el siguiente push» guarda lo que ya está hecho pero apagado en producción hasta el push de después
  (game/src/nextrelease.ts); tampoco se ve. Al encenderlo, sus líneas pasan a «Sin publicar».
- Al subir el bloque a live, esa sección se renombra a su versión y fecha (\`## Beta 0.2 — 20 de noviembre de 2026\`; la 1.0 queda para cuando salga de beta), se
  abre otra «Sin publicar» vacía encima y en el juego sale la pestaña nueva con el aviso de novedades.
- Dentro de cada versión: \`### Nuevo\`, \`### Clases\`, \`### Equilibrio\`, \`### Mejoras\`, \`### Arreglos\` (los que hagan
- [Arreglo] Merchant: Zeny Rain ya no gasta una carga de Crazy Uproar (no le daba un enemigo más: es una zona). La carga queda para la siguiente skill que sí la aprovecha.
  falta). Una línea suelta bajo el título de la versión sale como entradilla.
- Desde la Beta 0.2 los apartados van por tema (Stages, Jefes, Equipo y cartas...) y cada punto empieza con su
  etiqueta: \`[Nuevo]\`, \`[Cambio]\`, \`[Mejora]\` o \`[Arreglo]\` (en inglés \`[New]\`, \`[Change]\`, \`[Improvement]\`, \`[Fix]\`);
  en el juego sale como una chapita de color.

## 1.0 «The Last Ride» — 1 de diciembre de 2026

### Evento

- [Nuevo] Desafío de Ms008: habla con Ms008 en el centro de la plaza de Prontera. Primero, 45 segundos de porings con porings élite que sueltan cofres de 1 z; al minuto salen a la vez todos los MVP y jefes del juego, repartidos por el mapa, y vienen a por ti. Sin límite de tiempo ni dificultad, solo o en grupo, con las subidas al momento o acumuladas.
- [Nuevo] Si caen todos los jefes, cada jugador recibe una Baphomet Card [Premio] por el Cartero (una por cuenta). En el Desafío no hay botín ni EXP de personaje.

## Beta 0.9.1 — 30 de noviembre de 2026

### Tier 3: Geffen
- [Cambio] Equipo de tier 3: menos dagas, mazas y espadas de una mano (fuera Gladius, Dirk, Flail, Rapier, Mace, Stiletto y Chain). En su lugar, con la misma probabilidad, Two-Handed Sword, Tjungkuletti, Guisarme, Eagle Eyes, Glove y Gangster Mask.
- [Cambio] Todas las piezas que caen en los stages de tier 3 traen su ★.
- [Cambio] El Goblin King (también el del Trono) pasa a ser de Viento y de tamaño mediano, y dos de los goblins normales se intercambian el elemento (Veneno y Tierra), como en RO. La ficha del stage enseña el elemento sin nivel.
- [Cambio] La carta del Goblin Steamrider la suelta ahora el Goblin Steamrider normal del Campamento goblin (el jefe ya no salía en ningún stage).
- [Mejora] Shamanistic Totem y Shamanistic Caster: llevan barra lila de minijefe bajo los pies y ya no salen en lo alto de montículos a los que no se puede subir. Los arrastres (Shield Bash, remolinos) ya no los mueven y ya no reaparecen cerca de ti.
- [Arreglo] Trono goblin: tras vencer al Goblin King sale siempre la pantalla final; «Continuará...» va encima solo como aviso (si lo cerrabas con Esc o con el mando, la partida se quedaba parada).
- [Arreglo] Trono goblin: al seguir una partida guardada o al cambiar de anfitrión en grupo, siguen saliendo oleadas y el Goblin King retoma sus bajadas donde iba.
- [Arreglo] Trono goblin: en grupo, el Goblin King también es intocable en su trono para los compañeros, y los rayos (cadena de rayos y Deity) ya no dañan ni saltan a un jefe intocable, tampoco a los que se meten bajo tierra.

### Pets
- [Nuevo] Dos pets del tier 3: el Petite verde (Campos de Geffen y Trono goblin; +2 AGI y +2 de Celeridad, con su Stellar Hairpin) y el Goblin Leader (Campamento goblin; +5% de daño, con su Beautiful Badges). Su huevo cae como los de los demás pets. El logro Zoológico de Rune-Midgard sigue pidiendo 24 pets.

### Merchant
- [Nuevo] Comercio: talento Premio doble, donde estaba Carga eficiente: el doble casteo afecta a las cápsulas de Vending y cada una puede salir dos veces.
- [Cambio] Comercio: Carga eficiente pasa justo debajo de Premio doble y da un +5% de doble casteo a las cápsulas de Vending por punto (3 puntos), en vez de radio de recogida. Si tenías puntos en ella, se te devuelven.
- [Cambio] Cart Rush tarda 8 s en recargarse (antes 7 s).

### Clases
- [Cambio] Las marcas de daño recibido (Provoke, Llamas de Magnum...) ya no se pisan: cada habilidad pone la suya, se suman y cada una dura lo suyo. Antes valía solo la más alta y la última en llegar reiniciaba el tiempo.
- [Cambio] Thief: con arco, Envenom dispara una flecha morada de veneno en vez de apuñalar, con el mismo daño, veneno y enfriamiento (cada objetivo de más es otra flecha).
- [Cambio] Thief: el Flee de Shadowstep (hasta un 50%) va en una tirada aparte de tu Flee: esquivas si sale cualquiera de las dos, como mucho un 80%. Ya no tiene cartas de duración. Antes se sumaba al Flee y, encadenándolo, se podía esquivar todo.
- [Cambio] Mage: con daga, el tajo infusionado crece con el alcance cuerpo a cuerpo y tiene cartas de Alcance y Objetivos en vez de Área.
- [Arreglo] Mage: en grupo, el Estallido helado de cada jugador solo hace reventar lo que mata él (salían dos estallidos del mismo monstruo, o reventaban también los del compañero).

### Estadísticas y equipo
- [Cambio] Legendarias: el daño de ataques básicos sale como una skill más de la pieza (antes, un 25% fijo).
- [Cambio] Joyero: el rubí del ataque básico vale para cualquier job, también los ya crafteados (antes solo en el del que lo crafteó y salía «No es de tu job»).
- [Cambio] Joyero: ya no se craftea el citrino de perforación de Shield Bash ni de Arrow Repel, que ya atraviesan a todos. Los que tienes se pueden romper por gem dust.

### Mejoras
- [Mejora] Minimapa: los compañeros del grupo salen marcados (en gris si han caído y pegados al borde si están lejos), y los jefes, los Shamanistic Totem y los Caster se ven más grandes y por encima de cofres e imanes.
- [Mejora] Medidor de daño: el daño extra que reciben los monstruos provocados sale en la fila de Provoke.
- [Mejora] Las armas a dos manos llevan la chapita «Dos manos» en su ficha.
- [Mejora] Cartas de mejora: los botones de debajo (Reroll, Banish +, Banish) son más pequeños y, si no caben, pasan a dos líneas.

### Arreglos
- [Arreglo] Los empujones fuertes ya no sacan a los monstruos del mapa ni los meten en las paredes.

## Beta 0.9 — 29 de noviembre de 2026

Llega el tier 3: Geffen.

### Tier 3: Geffen
- [Nuevo] Tres stages de tier 3: Campos de Geffen, Campamento goblin y Trono goblin, con sus monstruos, su equipo y una carta por cada goblin y kobold. Se juegan siempre a x1.
- [Nuevo] Jefes nuevos: Argiope, el trío kobold y el Kobold Leader en los Campos; el Goblin Leader y el Goblin King en el Campamento. En el Trono goblin, el Goblin King baja tres veces de su trono y en cada bajada suma una skill nueva.
- [Nuevo] Checks de dificultad en los stages de tier 3: Jefes más fuertes, Venganza, Shamanistic Totem y Shamanistic Caster. Cada check hace la legendaria un 25 % más probable y pide más Gearscore (+20 % del mínimo del stage por check). En grupo cuenta el Gearscore más bajo del grupo.
- [Nuevo] Calidad Relic: con los cuatro checks puestos, un 1 % del equipo de tier 3 sale Relic, por encima de la legendaria y con dos huecos de gema.
- [Nuevo] Joyero, en la plaza: los jefes y minijefes de los stages de tier 3 sueltan esmeraldas (una para cada jugador en grupo) y el equipo de tier 3 tiene un hueco de gema aparte de los de cartas (las Relic, dos). En el Joyero rompes gemas por gem dust, crafteas gemas de cinco colores (stat principal, daño o utilidad de una skill, stats de daño o de defensa) y las engarzas. Una pieza con gema queda ligada a tu cuenta. Todo está en la wiki, sección Gemas.
- [Nuevo] Cronista › Logros: 16 logros del tier 3.

### Clases
- [Cambio] Swordman: con Tajos encadenados, Sword Dance usa el alcance del ataque básico cuerpo a cuerpo y no salen sus cartas de +área. Sword Dance pega con todo su poder también en Knight y Crusader. El Deity de Magnum Break da Arma encendida: 5 s tras cada Magnum Break en que los básicos y las otras skills queman. Auto Berserk con espada a dos manos da +25 % de alcance (antes +50 %). Provoke tiene carta de duración de la provocación.
- [Cambio] Archer: la carta de daño del arco trae también velocidad, Double Strafe tiene cartas de Tormenta de salvas y el Deity de Improve Concentration da +5 % de crítico mientras dura.
- [Cambio] Mage: Frost Diver con cartas de +objetivo (hasta +2), Firestorm +10 % de daño y Napalm Beat +15 % de área.
- [Cambio] Acolyte: Golpe sagrado bendice 8 ataques básicos (tope 15), y Bendición fugaz da +2 % de crítico por rango con Blessing.
- [Cambio] Merchant: la salpicadura de Maximize Power crece con el alcance y tiene su carta de daño. Meltdown, nuevo: el ataque básico funde al enemigo para Mammonite y Mammonite para el básico.
- [Cambio] Thief: Throw Stone abre sus piedras en abanico, con cartas de hasta +3 piedras y +1 objetivo. Con daga, el último salto de Sombra errante cae donde hay más enemigos.

### Estadísticas y equipo
- [Cambio] STR, INT y DEX pasado 50: siguen sumando cada vez menos, ahora sin techo.
- [Cambio] El área, el alcance y la velocidad que traes de fuera (equipo, cartas, talentos, pet) cuentan enteros y no gastan la curva de lo que ganas en la partida.
- [Cambio] Artefactos: Hugin da casteo, Munin suma daño al siguiente objetivo tras perforar y Loki's Nail da daño tras esquivar.
- [Cambio] Gearscore: las armas a dos manos cuentan más, porque no dejan llevar escudo.

### Mejoras
- [Mejora] Vendedor: filtro por tier (varios a la vez) y botón «Marcar todo». Inventario: filtro por tier.
- [Mejora] Jugando solo, botón «Acabar partida» mientras esperas el botín tras vencer al último jefe.
- [Mejora] La ventana de estadísticas de la partida suma los buffs activos (Blessing, Endure, Celeridad...).
- [Mejora] Relámpagos suaves y opción «Lluvia y relámpagos».
- [Mejora] Cronista: Banish card improvement (quita una mejora de una skill el resto de la partida), y Reroll deck y Focus con más rangos.

### Arreglos
- [Arreglo] Tras jugar solo a x2 o x3, la siguiente partida en grupo, de historia o de la torre empieza a x1.
- [Arreglo] Festival: al caer White Lady la cuenta atrás se para mientras se decide el jefe raro (caían los meteoritos sin victoria).
- [Arreglo] Reparto en grupo: ya no se pierde el botín de una partida que sigue en marcha.

## Beta 0.8.6 — 27 de noviembre de 2026

### Stages
- [Nuevo] Modo fácil en cada stage: monstruos a la mitad de vida y de daño, con menos botín (menos piezas épicas y legendarias, los jefes sin carta y la carta de los normales a la mitad). Superarlo también abre el siguiente stage.
- [Nuevo] Velocidad x2 y x3 también en el modo normal: jugando solo se elige al salir en la ventana de dificultad y no cambia en toda la partida. El botín va dividido por ella (x2, la mitad; x3, un tercio), así que por minuto real sacas lo mismo que a x1. En grupo y en las historias, x1.
- [Cambio] En una esquina o pegado a una pared o al borde, los monstruos que tocaba que salieran fuera del mapa o tras la pared salen en el trozo de suelo más cercano a ese sitio, aunque sea a tu lado (con una nube de humo si se ve). Antes salían todos lejos por el único hueco abierto.
- [Nuevo] Festival de los Faroles: los monstruos sueltan equipo del Festival como en los demás stages: 33 de sus piezas, repartidas entre los normales y los jefes. Los normales sueltan además su carta, con la misma probabilidad que en los demás stages. En grupo, el equipo y las cartas se reparten al final de la partida con Need / Greed, como el botín de los demás stages; las bolas son de cada uno.
- [Cambio] Bolas del Festival: ya no dan equipo ni las cartas de los monstruos normales. Cada bola da un cosmético de su colección y, muy pocas veces, la carta de un jefe: las de los minis en la Bola del Festival y la de White Lady y la de Evil Snake Lord en sus bolas. Las piezas del Festival que ya tienes no cambian.
- [Nuevo] Festival de los Faroles: modo fácil y velocidad x1/x2/x3 jugando solo. Las bolas salen siempre al 100 %, sin dividir por la velocidad.

### Equipo y cartas
- [Nuevo] Personaje › Cosméticos: los cascos, las armas y los escudos que sueltan los monstruos también son cosméticos. Se desbloquean al conseguir la pieza y se quedan aunque la vendas; las que ya tienes cuentan. Las que te faltan salen con candado y quién las suelta.
- [Nuevo] Legendarios: uno de cada cuatro trae, en lugar del daño a una skill, +5 % de daño de los ataques básicos por tier del mapa (+5 % en el tier 1, +10 % en el 2...). Vale para cualquier job.
- [Cambio] Ganancia decreciente: cada carta de cofre y cada pasiva va por su lado, con su propia curva, en lugar de frenarse todas juntas. La cifra que enseña cada carta es la que da de verdad. La EXP de la partida tiene un techo más alto.
- [Nuevo] Equipo: botón «Quitar todas las cartas» sobre el avatar. Con un aviso antes, las cartas de todo lo que llevas puesto vuelven al álbum.
- [Arreglo] Presets: una carta que pasas de una pieza a otra entre presets se mueve a la pieza del preset en vez de dar «Te falta».
- [Mejora] Reroll deck y Reroll card: salen cartas distintas de las que tenías siempre que se pueda.
- [Cambio] Cofres: con un arma a distancia (arco, vara, pistola, huuma, instrumento) ya no salen la Poción ni la Bendición de alcance.

### General
- [Cambio] Deity del ataque básico: la racha también sube sola cada 3 s y se tiñe de rojo en los stacks 8-10.
- [Mejora] Selección de personaje: tiempo jugado de cada personaje.
- [Mejora] Estadísticas de la partida: la fila «Perforación del básico» enseña la perforación de verdad del ataque básico a distancia.

### Jefes
- [Cambio] Bash les llega al 65 % (antes 35 %). Envenom, Throw Stone y Mammonite, también al 65 %.
- [Cambio] Arco: las flechas de más del ataque básico (todas menos la primera de cada objetivo) les pegan un 25 % menos.

### Clases
- [Cambio] Bash: ya no tiene cartas de aturdir; sus cartas de daño aturden del 1 % (blanca) al 5 % (legendaria) cada una, con tope del 40 %.
- [Cambio] Endure: tope del 50 %.
- [Cambio] Shield Bash: sin Deity; hace +40 % al jefe al que apunta.
- [Cambio] Vending: a los jefes de su círculo les tira una cápsula cada 0,5 s aunque no golpeen la máquina.

## Beta 0.8.5 — 26 de noviembre de 2026

### Estadísticas
- [Cambio] STR, INT y DEX cuentan enteras para el ATK y el MATK hasta 50; a partir de ahí cada punto suma cada vez menos.
- [Cambio] Las cartas de skill, los cofres y las pasivas rinden cada vez menos pasado un umbral.
- [Cambio] Artefactos: las estadísticas que salían demasiado altas tienen su propio rango por tirada.
- [Cambio] Skills de 1st job: más daño para compensar los cambios de STR, INT, DEX y Artefactos.

### General
- [Nuevo] Deity del ataque básico, igual para todas las armas y clases: los ataques seguidos forman una racha que da Celeridad y multiplica el daño (+5 % por ataque, hasta ×1,5 a los 10, y +1 % más por ataque con cada rango). La racha sale en la barra de buffs con su contador.
- [Cambio] Ataque básico cuerpo a cuerpo: el objetivo principal del cono recibe un +60 % de daño, y las cartas dan como mucho +3 objetivos (antes +4).
- [Cambio] Talentos: 30 talentos de los 1st job te dan además su skill al empezar la partida.
- [Cambio] Si tus talentos ya no caben en el árbol, se vuelven a colocar punto a punto con las reglas de ahora en vez de devolverse todos.
- [Mejora] La Deity de skill se puede elegir siempre a mano, también con «Auto skills» o «Auto cofres».
- [Mejora] Las cartas de cofre y de pasivas enseñan lo que tienes y cómo queda, como las mejoras de skill. El % de las cartas de mejora cuenta solo las cartas de la partida.
- [Mejora] Cuando las cartas de área de una skill llegan a su tope (+200 %), la skill lo marca.
- [Mejora] Ventana de estadísticas de la partida: los nombres ya no se aplastan y en el móvil apaisado va a dos columnas.
- [Mejora] Kafra de presets: los presets se pueden renombrar con el lápiz junto al nombre.

### Jefes
- [Cambio] El ataque básico de la línea del Archer les llega al 65 %, como el del Swordsman.

### Clases
- [Cambio] Swordsman: el ataque básico a dos manos baja de +125 % a +91,5 %. La primera columna de Armas queda Filo templado → Tajo profundo → Sword Mastery.
- [Cambio] Knight y Crusader: sus skills aprovechan ×0,8 del poder por ATK; el ataque básico no cambia.
- [Cambio] Sword Dance: los pulsos repetidos sobre un mismo enemigo pegan al 80 %.
- [Cambio] Shield Bash: los escudos repetidos pegan al 25 % y alcanza como mucho 3 objetivos. Magnum Break: su Deity hace +15 %, y la quemadura de Magnum infernal arde en 5 s en vez de 10, con el mismo daño total.
- [Cambio] Bastión (Deity de Endure): el estallido crece con el área (1,5 m de base) y devuelve el doble de lo absorbido.
- [Cambio] Archer: el ataque básico del arco hace +20 % y Double Strafe, −15 %.
- [Cambio] Acolyte: Holy Light hace +15 % (también Judex), y Judex sale también en las columnas de Juicio divino.
- [Cambio] Merchant: Vending rehecho. La máquina atrae 40 monstruos de base (sus cartas suman de +5 a +15) y va rellenando con los que entran en su círculo. El reventón pega entero hasta un tercio del círculo y baja al 50 % en el borde; con la Deity se ve su área. Las cápsulas pegan al 30 % (a los jefes, al 25 %).
- [Cambio] Merchant y Thief: Deities rehechas (rebotes al 60 % y al 30 %, Herida sin cerrar y Abanico mayor). Cart Termination da +50 % de velocidad del carro en vez de +20 % de área.

## Beta 0.8.4 — 25 de noviembre de 2026

### Prontera
- [Nuevo] Kafra de presets: 3 huecos por personaje para guardar y cargar de una vez stats, talentos, equipo con cartas, cosméticos, tinte y pet. Lo que ya no se pueda poner te lo avisa al cargar.

### General
- [Cambio] Área de las skills: el área de la skill (talentos, cartas, Deity) y la global se suman en una sola curva, como la Celeridad, y el radio no pasa de ×3.
- [Arreglo] Deity de Nv 20: con «Auto skills» o «Auto cofres» ya no se queda sin poner; va sola a la skill con más mejoras.
- [Arreglo] Deity de Nv 20: el «!» del hueco se puede pulsar siempre que falte la Deity, también en el móvil.
- [Mejora] Comparación de equipo: solo enseña lo que ganas y lo que pierdes entre las dos piezas.
- [Mejora] Los números de curación salen en verde claro y más grandes.

### Jefes
- [Cambio] Los minijefes y MVP resisten más: el grupo del 50 % pasa al 35 %, el del 60 % al 40 % y Holy Light al 65 %. Las áreas de pulso les llegan al 40 %, los ataques básicos de la línea del Swordsman al 65 % (con Sombra errante, al 20 %) y todo veneno al 65 %. La tabla está en la wiki.

### Clases
- [Cambio] Mage: Fire Bolt, Cold Bolt y Lightning Bolt tienen menos alcance (380 px; 520 al buscar más lejos).
- [Cambio] Flecha ígnea: la quemadura pasa del 150 % al 200 % del golpe. Contagio (Deity): estalla el que mata la Flecha ígnea, en 1 m, con un 15 % de su vida máxima (+5 % por nivel), y prende a todos los que alcanza.
- [Cambio] Merchant: Gran comerciante rehecho. Las cápsulas de Vending hacen +50 % de daño y marcan 10 s; el marcado que muere suelta zeny de más.

### Stages
- [Cambio] En una esquina o pegado a un borde, si casi todo el sitio por donde salen los monstruos queda fuera del mapa, salen donde quepan: también por detrás de ti y, si hace falta, más cerca (hasta a 4 m).

## Beta 0.8.3 — 25 de noviembre de 2026

### General
- [Arreglo] Partida retomada en un stage: si la guardada era de antes de la Beta 0.8.2, ya no trae una Deity de skill en el hueco de los Artefactos.
- [Mejora] Cartas de la subida de nivel: la misma frase de siempre, ahora con lo que ya tienes y cómo queda («+30% → +50% de daño»).

### Grupo
- [Arreglo] Cofres: si el anfitrión no abre uno que ha tocado un compañero, se vuelve a pedir al rato en vez de quedarse sin abrir.
- [Arreglo] Un cofre abierto por el grupo ya no te quita la carta que estás eligiendo: sale cuando terminas.

### Stages
- [Cambio] Cueva de Payon con menos dagas: la Sohee suelta el Stiletto [4] y el Poporing el Main Gauche.

## Beta 0.8.2 — 24 de noviembre de 2026

### General
- [Cambio] Deity: ya no salen en los cofres. Al llegar a Nv 20 eliges la Deity de una de tus skills (todas las que llevas) y sube un rango cada 10 niveles (Nv 30, 40, 50…), sin tope. Tiene su propio hueco en la lista de objetos, cerrado hasta el Nv 20. Con «Auto skills» la elección no se salta: el hueco se marca con «!» y la eliges al pulsarlo. En la Endless Tower no cambia nada.
- [Cambio] Las antiguas Deity de stats (Brisingamen, Mjolnir, Valkyrie Armor…) pasan a llamarse Artefactos. Siguen saliendo en los cofres, en su hueco.
- [Cambio] Cronista: se quita la mejora «Deity cambiante», que ya no tenía sentido. Si la tenías, recuperas sus puntos.
- [Cambio] Jefes: fuera el tope del 5 % de vida por lanzamiento. En su lugar, los minijefes y MVP resisten parte del daño de algunas skills: la mitad de Bash, Double Strafe, Holy Smite, Ruwach, Envenom, Throw Stone, Mammonite, Heel Drop, Triple Action y Tracking; un 40 % de Fire Bolt, Cold Bolt, Lightning Bolt, Soul Strike y Sight, y un 20 % de Holy Light. La lista está en la wiki.
- [Cambio] Deity de Bash: sin sangrado; da +1 objetivo y otro cada 3 rangos (aparte del tope de las cartas).
- [Cambio] Deity de Mammonite: sin Golpe de fortuna; da +1 objetivo y otro cada 3 rangos.
- [Cambio] Deity de Sword Dance: el rayo del arma cargada hace un 60 % más de daño eléctrico (+5 % por rango).
- [Cambio] Deity de Shield Bash: lanza todos sus escudos a la vez en círculo a tu alrededor, repartidos por igual y sin apuntar (escudos por cada objetivo); +10 % de daño por rango y sin rastro sagrado.
- [Cambio] Deity de Endure: al estallar, el Bastión lanza también un Demoralizing Shout y un Provoke gratis.
- [Cambio] Deity de Fire Bolt (Brasas): cada lanzamiento sube un 1 % el daño de tus quemaduras durante 4 s, acumulable hasta un 20 %. Sustituye a la bola de fuego.
- [Cambio] Deity de Cold Bolt (Frío intenso): cada golpe tiene un 20 % de probabilidad (+10 % por rango) de pegar como Deep Freeze al 100 %, el doble de daño, aunque el enemigo no esté congelado. Sustituye a la escarcha acumulada.
- [Cambio] Sharp Shooting (Deity de Double Strafe): la flecha recta hace siempre el 60 % del daño de una flecha; contra los jefes, sin el crítico extra.
- [Cambio] Deity de Fire Arrow: el Contagio prende como mucho a 2 enemigos en cada estallido.
- [Cambio] Deity de Decrease AGI: con Silentium, los ralentizados también reciben un 15 % más de daño.
- [Cambio] Deity de Sand Attack: la Tormenta de arena también ralentiza un 50 % durante 3 s.
- [Cambio] Deity de Shadowstep: la onda de sombra ya no hace daño; sigue aturdiendo.
- [Cambio] Deity de Caltrops: +50 % de área y los que los pisan sangran un 22 % del golpe.
- [Cambio] Artefactos de la avaricia y de la sabiduría: además de zeny o EXP, dan un 4–12 % de descubrimiento por tirada, según la calidad.
- [Cambio] Artefactos rehechos (por tirada, según la calidad): Memoria (Munin), 3–5 DEX y 1–3 % de perforación (con el tope del 75 % de perforación, sigue sumando DEX); Pensamiento (Hugin), 3–5 INT y 3–5 de rapidez de casteo; Fuerza (Megingjord), 3–5 STR y 3–5 % de doble casteo; Baluarte (Valkyrie Armor), 1 de armadura y 5–10 % de vida máxima; Vida (Odin's Blessing), 2–6 de vida cada 5 s y 5–10 % de vida máxima.
- [Cambio] Ataque con arco: más del doble de daño por flecha (13 → 30). Desde que escala con la raíz del ATK pegaba la mitad que la daga o la espada. Sube igual a Archer, Hunter, Bard/Dancer y al Thief o Rogue que lleven arco.
- [Cambio] Thief con arco: sus proyectiles tienen un 20 % de probabilidad de perforar de serie, como los del Archer.
- [Mejora] Acolyte: los orbes que suma Holy Smite giran en el mismo círculo que tu Ruwach, entre sus orbes, en vez de en un círculo aparte.
- [Cambio] Fan of Knives, Sword Dance y Arrow Shower: el tope de abanicos, pulsos y andanadas (3, 4 y 5) solo limita lo que dan las cartas. Lo que suman la torre, los talentos, la Deity o Crazy Uproar va por encima y ya no se pierde al llegar al tope. Arrow Shower sigue sin pasar de 5 andanadas por niveles.

### Equipo y cartas

- [Cambio] Cartas: las de los monstruos normales vuelven a dar lo de antes de la Beta 0.8 (por ejemplo, Wolf +3% de daño y +2% de crítico, Kobold +5% de crítico y Goblin +8% de daño), con sus efectos de siempre. Las cartas que ya tienes cambian solas.

### Stages
- [Cambio] Pegarse a una pared, al borde del mapa o a una esquina ya no deja lados sin monstruos: los que tocaba que salieran por ahí salen a lo largo de la pared, y siguen saliendo igual de seguido.

### Mage
- [Cambio] Cold Bolt: ya no salen mejoras de ralentización ni de probabilidad de congelar. Ralentiza siempre 1,7 s y solo congela con el talento Congelación.
- [Cambio] Sight: las llamas giran pegadas a ti y el área ya no las aleja: ahora hace que la oleada llegue más lejos. La oleada sale y vuelve a velocidad constante y se queda un momento en su punto más lejano.

### Thief
- [Cambio] Sand Attack: más daño (14 → 18) y más alcance (150 → 180).
- [Cambio] Envenom: el veneno hace un 10 % más de daño.
- [Cambio] Poison Bomb: un 10 % más de veneno en total, y lo hace en 4,5 s en vez de 6. La Nube tóxica (su Deity) envenena un 10 % más.
- [Cambio] Assassin: Enchant Poison, Venom Dust y Venom Knife envenenan un 10 % más.

### Archer
- [Cambio] Arrow Shower: cada andanada pega un 90 % de la anterior (antes un 80 %).
- [Cambio] Arrow Rain: un 15 % más de daño.

### Merchant
- [Cambio] Cart Revolution: enfriamiento de 11 a 9 s y un 50 % más de área.
- [Cambio] Zeny Rain: un 10 % más de daño y un 15 % más de área.
- [Cambio] Cart Rush: el doble de daño, más ancha, llega más lejos y el enfriamiento baja de 9 a 7 s. Eres inmune al daño mientras cargas y, al frenar, aturdes 1 s a los que tienes a 3 m.
- [Cambio] Arrollar (talento): en vez de aturdir, Cart Rush tiene un 20 % por rango de lanzar Cart Revolution al frenar, con sus mejoras si la llevas. Sigue llegando más lejos.
- [Cambio] Vending: un 25 % más de daño, se queda 3,5 s en vez de 2 y el enfriamiento baja de 16 a 13 s. El reventón llega hasta el círculo que se ve, que es un 15 % más grande y crece con el área.
- [Cambio] Enlarge Weight Limit: al saltar te cura un 20 % de la vida máxima y solo te frena un 25 % (antes un 80 %).

## Beta 0.8.1 — 23 de noviembre de 2026

### General
- [Cambio] En todos los stages, todos los monstruos tienen un 5% menos de vida, también los jefes y los MVP. La Endless Tower no cambia.

### Festival de los Faroles
- [Cambio] Los monstruos del Festival tienen menos vida: a mitad de partida, un 25% menos, y al final, un 30% menos. Pegan igual y los jefes no cambian.

### Equipo y cartas
- [Cambio] Las cartas de los minis y de los MVP vuelven a dar lo mismo que antes de la Beta 0.8: ya no bajan con el tier.
- [Mejora] Equipo: botón «Quitar cartas» para sacar de una vez todas las cartas de una pieza; vuelven al álbum. En la ventana de encajar cartas, «Quitar todas» hace lo mismo.

## Beta 0.8 — 23 de noviembre de 2026

Parche de equilibrio de clases: casi todas las skills cambian, los 2nd jobs pegan un 25 % más que su 1st job y llegan el daño elemental y las cartas con tier.

### General
- [Cambio] 2nd jobs: el ATK y el MATK dan menos poder a las skills. El 2nd job usa la misma curva que el 1st y pega un 25% más que su 1st job con las mismas stats, también con el ataque básico (antes, una curva más empinada, como mínimo ×1,5). Los 1st jobs no cambian.
- [Nuevo] Daño elemental: el elemento de cada skill cuenta contra el del monstruo. Contra su debilidad hace x1,5 (Agua > Fuego > Tierra > Viento > Agua; Sagrado > Sombra y No muerto; Fantasma > Fantasma) y contra su mismo elemento x0,75; lo neutro, igual que siempre. El número de daño sale naranja si es eficaz y gris si lo resiste, y el tooltip de cada monstruo en el selector de stages dice a qué es débil y qué resiste.
- [Cambio] Las skills sagradas (Acolyte, Priest y Crusader) y Soul Strike ya no hacen x2 a los no-muertos: ahora cuenta el elemento (sagrado: x1,5 a no-muertos y sombra; Soul Strike: x1,5 a fantasmas). Aspersio sigue igual.
- [Cambio] Jefes: cada lanzamiento de una skill les quita como mucho el 5% de su vida, sumando todo lo que hace ese lanzamiento (pulsos, cada piedra o cuchillo, sus zonas, el doble casteo, sangrados, venenos y quemaduras). El ataque básico no tiene tope.
- [Cambio] Todas las skills sacan como mucho +4 objetivos de las cartas de la partida, y las de pulsos o andanadas (Arrow Shower, Arrow Rain, Zeny Rain, Thunderstorm…) como mucho +4 pulsos; en las que es su mejora principal, de uno en uno y en carta blanca. Los talentos, el Deity, el equipo y las mejoras de la Endless Tower suman aparte.
- [Cambio] Los topes de Golpe de fortuna (Mammonite: solo con el golpe de Mammonite y a 4 monstruos como mucho), del Vórtice de Arrow Repel (8 como mucho) y de Oratio (Signum Crucis: 3 por estallido, cada uno al 30% del anterior) valen siempre, no solo con 2nd job.
- [Arreglo] Oratio, Golpe de fortuna, Emboscada, la onda sagrada, Duple Light, las esquirlas y el rebote de Throw Stone, la Zona de los finales de 2nd job y la Estela fantasma volvían a sumar el daño, el crítico y las marcas sobre un golpe que ya los llevaba. Ahora reparten el daño de ese golpe tal cual.
- [Cambio] Cartas: ahora tienen tier, el del stage donde cae su monstruo. Lo que da cada carta sale de una base que sube con el tier; con dos efectos, cada uno da algo menos. Casi todas bajan: por ejemplo, Wolf da +2,4% de daño y +0,9% de crítico, y Kobold +2,3% de crítico. Las de los minis y los MVP no cambian. Algunas que repetían efecto dan otro distinto: Mandragora, Familiar y Poison Spore, daño de venenos, quemaduras y sangrados; Hydra, perforación; Skeleton Archer, crítico y daño crítico; Drainliar, daño con poca vida; Rocker y Baby Desert Wolf, rapidez de casteo; Horong, doble casteo; Roda Frog, regeneración estando quieto; Condor, descubrimiento. Las cartas que ya tienes cambian solas.

### Swordsman
- [Cambio] Bash hace un 39% menos de daño. Bash demoledor ya no da +30% de daño y los enemigos de alrededor del objetivo reciben el 35% del golpe (antes el 60%).
- [Nuevo] Bash tiene Deity propio (ya no lleva la salpicadura de los Deity genéricos): además de +daño y sangrado, cada enemigo que golpea te da 0,5 s de un 10% menos de daño recibido (los de un mismo Bash se suman).
- [Cambio] Berserk da +20% de daño (antes +40%) y la cura de su sangrado tiene tope: como mucho un 10% de la vida máxima por segundo. Sed de sangre hace sangrar un 15% del golpe por rango (antes 30%).
- [Cambio] Con Magnum infernal, Magnum Break pega un 35% de su daño al golpear (antes un 15%); la quemadura sigue igual. Al lanzarse, Magnum Break marca un momento en el suelo el área que cubre.
- [Cambio] Sword Dance hace un 35% menos de daño y llega como mucho a 4 pulsos.
- [Cambio] Increase HP Recovery cura un 1% de tu vida máxima por segundo durante 10 s y solo se lanza con menos del 80% de vida. Sus cartas suben esa curación (de un 0,1% a un 0,5% según su calidad) o su duración.
- [Cambio] Shield Bash es el doble de grande y golpea en el doble de ancho, con más contundencia: al lanzarlo tiembla la pantalla y revienta una onda en el suelo, cada impacto empuja más del doble de lejos y al acabar golpea el suelo. Con varios escudos se ven todos (hasta 6, 3 en el móvil) y el rastro de su Deity se dibuja una sola vez con el ancho de todos. Como mucho 2 cartas de +escudo por partida; los +objetivos siguen hasta 4.

### Mage
- [Cambio] Fire Bolt, Cold Bolt y Lightning Bolt hacen un 44% menos de daño, suman un bolt más sobre cada objetivo cada 4 mejoras (antes con cada una) y ya no salen cartas de daño para ellos. Cada «+objetivo» de los bolts y de Soul Strike vale 1 (antes el doble). Apuntan igual los tres: al azar entre los enemigos a su alcance y sin caer sobre los mismos. Con Escarcha persistente, los bolts hacen un 40% menos de daño.
- [Cambio] Deity de Fire Bolt: Fire Ball salpica un 15% (+1% por nivel; antes 30% +2%). Deity de Lightning Bolt: cada salto de Chain Lightning hace un 25% (+2% por nivel; antes 50% +3%).
- [Cambio] Thunderstorm hace un 64% más de daño. Lord of Vermilion (su Deity) hace un 15% (+1% por nivel) del daño de un pulso por cada pulso de la tormenta (antes, 1,5 veces un solo pulso).
- [Arreglo] Lord of Vermilion sortea la ceguera por cada monstruo que alcanza; antes se sorteaba una vez por lanzamiento y casi nunca cegaba.
- [Cambio] Napalm Beat hace un 25% más de daño, tiene un 35% más de área y deja un eco fantasma un instante después de cada golpe que aturde 0,8 s a los de la zona (salvo jefes).
- [Cambio] Fire Wall hace un 25% más de daño, sus llamas son un 50% más grandes y los monstruos que están dentro van un 25% más lentos. Cada carta de +llama da 2 llamas, una en cada extremo del muro, hasta 4 cartas por partida. Su Deity cambia: el muro gira despacio sobre su centro mientras dura (45° por segundo); antes, Fire Pillar hacía estallar cada llama al apagarse.
- [Cambio] Sight rehecho: sus llamas giran a tu alrededor 10 s (antes 8), un 25% más lejos y un 50% más rápido, son el doble de grandes y cada 3 s salen disparadas hasta media distancia y vuelven, quemando todo lo que cruzan. Tiene 20 s de enfriamiento (antes 14), que empieza a contar al lanzarla. Hace un 50% más de daño, puede tener cartas de +llama (hasta 4) y ya no tiene cartas de duración. Sightrasher, su Deity: cada 2 s, cada llama suelta un pulso de fuego de 1,5 m con un 35% de su daño; con Combustión, también quema.
- [Cambio] Combustión quema un 22,5% del golpe por rango (antes un 10%).
- [Cambio] Rework de la rama de Hielo. Deep Freeze pasa al sitio de Lluvia de hielo (fila 5, con los mismos puntos): 5 rangos de +20% de daño de tus hechizos de hielo a los enemigos congelados o helados (ralentizados por un hechizo de hielo, también los jefes). Lluvia de hielo desaparece. El talento final es Estallido helado: cuando muere un enemigo congelado, revienta y hace un 10% de su vida máxima a los que tiene a 1,5 m (crece con el área).
- [Cambio] El Deity de Frost Diver cambia: al congelar a su objetivo principal, le lanza un Cold Bolt gratis (el tuyo, con sus mejoras; si no lo llevas, uno de nivel 1).
- [Arreglo] La petrificación de Stone Curse ya no acorta una congelación más larga: ahora solo la alarga.
- [Arreglo] Al reanudar una partida con Escarcha persistente, Fire Bolt y Lightning Bolt siguen siendo Cold Bolt, cada uno con su elemento.
- [Mejora] La ficha de los bolts enseña todo lo que les llega por los Conductos y por Escarcha persistente.

### Acolyte
- [Cambio] Ruwach rehecho: sus orbes ya no estallan; giran a tu alrededor 10 s como un escudo, a 100 px (antes 84), un 25% más grandes y un 67% más rápido, y dañan y apartan a los que tocan. Tiene 20 s de enfriamiento, que empieza a contar al lanzarla (10 s encendido y 10 s apagado; con Celeridad, menos). Las mejoras de la partida dan más orbes (hasta 4 cartas), más área y más giro; ya no tiene cartas de duración. Orbes veloces: los orbes giran un 15% más rápido (antes reducía el enfriamiento).
- [Cambio] Adoramus, el Deity de Ruwach, ciega y cura con cada toque: un 0,2% de tu vida máxima por cada enemigo que tocan los orbes, como mucho un 1% por segundo, sin depender del MATK.
- [Cambio] El talento final de Retribution pasa a ser «Orbes centinela» (antes Golpe de luz): empiezas con Golpe sagrado y cada enemigo que golpea añade un orbe que gira a tu alrededor en su propio anillo durante 6 s (como mucho 4 a la vez) y pega un 50% más que uno de Ruwach. No hace falta llevar Ruwach.
- [Cambio] Golpe sagrado hace un 15% más de daño, y la onda sagrada de los ataques básicos bendecidos hace un 75% del golpe a los de alrededor (antes 60%).
- [Cambio] El ataque básico con maza, nudillos o libro hace un 25% más de daño y llega un 25% más lejos (también Priest y Monk). Ritmo sagrado da además +6% de daño de los ataques básicos por rango.
- [Cambio] Holy Light: los de alrededor del objetivo reciben un 35% del golpe (antes un 60%); el golpe principal queda casi igual. Las columnas de Juicio divino también salpican un 35%, la principal pega un 14% menos y ahora caen siempre 2, lleves o no Holy Light. Judex baja con Holy Light.
- [Cambio] Talentos de Holy Light más flojos: Luz cegadora da +4% de daño por rango (antes +6%), Lex Aeterna +5% a los marcados por rango (antes +8%) y Doble luz tiene 1 rango (antes 2). Si tenías 2 rangos en Doble luz, te queda un punto libre.
- [Cambio] Signum Crucis ya no hace x3 a los no-muertos: como Holy Light, hace x1,5 a no-muertos y sombra por ser sagrado.
- [Cambio] Purificación tiene 2 rangos (antes 3), sigue dando un 10% por rango y ahora también vale para tus ataques básicos contra los ralentizados.
- [Cambio] Decrease AGI tarda 1,5 s en lanzarse (antes 5 s); la DEX lo sigue acortando.
- [Cambio] Los charcos de Aqua Benedicta ya no suman su curación: pisando varios a la vez (los de Fuente de vida), solo te cura uno por segundo. El daño a los enemigos sigue igual.

### Thief
- [Cambio] La INT sube el veneno: cada punto de INT repartido da +2% al veneno de las skills físicas (Envenom, Poison Bomb, Venom Dust, Enchant Poison, Venom Knife...), que sigue saliendo de su daño y tu ATK; la INT del equipo no cuenta. Si no tienes puntos en INT, nada cambia.
- [Cambio] Fan of Knives: cada abanico hace un 25% menos de daño, lanza como mucho 3 abanicos sumando cartas, talentos, Deity y mejoras de la Endless Tower, y cada abanico pega un 20% menos que el anterior. Solo empuja el primer abanico. También al salir de Hiding.
- [Cambio] Envenom hace un 15% más de daño, en el golpe y en el veneno.
- [Cambio] Throw Stone hace un 35% más de daño de base. Piedra certera da +30% de daño por rango (antes +75%) y sus esquirlas se llevan un 20% del golpe por rango (antes 30%): con sus talentos, la piedra pega en total un 14% menos.
- [Cambio] Sombra errante ya no lanza ataques básicos al 1000%, 1500% y 2000% en los saltos: cada salto deja un círculo de Caltrops donde apareces, aunque no tengas la skill. Tras el último salto, tus ataques básicos hacen el 600% durante 2 s (antes el 2000% durante 3 s).
- [Cambio] Caltrops: los abrojos caen en un círculo en vez de en una hilera, el círculo es un 20% más grande de base y crece entero con las cartas de área. Su Deity hace sangrar en vez de envenenar, con el mismo daño por segundo.
- [Cambio] Caltrops ya no saca cartas de +abrojo; sus cartas son de daño, área, enfriamiento y duración.
- [Cambio] Venom Splasher salta al morir: cuando muere un enemigo envenenado, sus venenos pasan a otro enemigo a 2 m o menos que no esté envenenado, con la misma potencia y la duración entera.
- [Mejora] Poison Bomb marca al reventar hasta dónde llega, con un anillo fino que se abre desde el centro.
- [Cambio] Emboscada (Rogue): tus críticos salpican solo a los 2 enemigos más cercanos al golpeado (a 2 m o menos), con un 30% del golpe.

### Archer
- [Cambio] Arrow Shower dispara como mucho 5 andanadas sumando todo (cartas, talentos y mejoras de la torre; antes hasta 10) y cada una pega un 20% menos que la anterior. Las mejoras de área lo alargan cada vez menos.
- [Cambio] Galerna (Deity de Arrow Shower): cada andanada suelta un eco de viento que llega un 15% más lejos, hace un 20% del daño de esa andanada (+2% por refinado) y ralentiza 1,5 s. Antes, la última andanada dejaba una corriente de viento de 3 s que golpeaba 10 veces.
- [Cambio] Arrow Repel hace un 20% menos de daño, y si dispara varias flechas, a cada enemigo solo le hace el daño entero la primera que le alcanza; las demás de ese disparo le hacen un 50%.
- [Cambio] El ataque básico con arco escala con la raíz de tu poder de ataque, como el resto de ataques básicos (antes con el poder entero). Hace unas 3 veces menos daño.
- [Cambio] Arcane Shot puede tener hasta 3 cartas de +objetivo. Cada objetivo de más es otro disparo a otro grupo, con su propio pulso.
- [Cambio] El Contagio de Flecha ígnea (Deity) estalla con su parte de la vida máxima del que muere tal cual, sin sumarle tu daño, el crítico ni las marcas.

### Merchant
- [Cambio] Zeny Rain aturde a cada monstruo una sola vez por lanzamiento, con el primer pulso que le toca. Su Deity ya no da pulsos de más; se queda con «Pago por adelantado».
- [Nuevo] Talento «Lluvia a tus pies» (Comercio, junto a Marca duradera): Zeny Rain cae sobre ti en vez de sobre un grupo de enemigos, con un 20% menos de daño y un 15% más de área.
- [Cambio] Mammonite hace un 5% menos de daño. Maximize Power (Blacksmith): la salpicadura de Mammonite hace un 15% de su daño (antes un 50%) y llega a 1,5 m de su objetivo (antes 3 m).
- [Cambio] Cart Termination da +400% de daño a Cart Revolution cuando solo alcanza a un enemigo (antes +35% siempre) y sigue dando +20% de área.
- [Cambio] Vending hace un 25% más de daño y un 10% más por cada segundo que la máquina está plantada, y su enfriamiento baja de 18 s a 16 s. Las cápsulas, que antes eran de su Deity, salen siempre. Su Deity ahora es Clientela: los monstruos van el doble de rápido hacia la máquina y los atrae desde un 50% más lejos.
- [Cambio] El ataque básico cuerpo a cuerpo hace un 10% más de daño y tiene +5 de Celeridad. Weapon Research da un +10% de daño a los ataques básicos por rango (antes un +6%).

### Endless Tower
- [Nuevo] Modo por pisos, para subir con calma. Empiezas en el piso en el que te quedaste, con tu Deity y las cartas que ya llevabas (antes de entrar puedes volver a elegirlas todas), y sigues piso a piso como siempre. Si caes o sales, la próxima vez vuelves a ese piso. No da puntuación ni cuenta para el ladder, pero cada piso superado da sus puntos de la torre y cuenta para tu mejor piso. «Empezar de nuevo» te devuelve al piso 1 sin cartas y conservas lo ganado.
- [Cambio] Los monstruos de los pisos 1 a 30 tienen mucha más vida y suben seguido hasta enlazar con el 31 (un normal tiene unos 3.000 en el piso 1, 6.700 en el 10, 16.000 en el 20 y 40.000 en el 30). Desde el 31, seis veces la vida en vez del triple y un 4% más por cada piso, y los MVP tienen un 20% menos de vida. Los minis pegan un 35% más.
- [Cambio] Los jefes ya no usan las skills que los vuelven intocables o casi: meterse bajo tierra (Golden Thief Bug, Tarou, Penomena, Spring Rabbit), el Caparazón de oro del Golden Thief Bug, las Sombras errantes del Wanderer y la Corteza espinosa del Wooden Golem. En los stages siguen igual.
- [Cambio] Las mejoras del Guardián dan menos por rango: Daño +5% (antes +15%) y Daño crítico +7,5% (antes +25%). Pulsos y Objetivos llegan como mucho a 3 rangos (antes 5) y cuestan un 50% más; Pulsos ya no afecta a Fire Wall, Caltrops, Sight ni Ruwach.

### Stages
- [Cambio] Campos de Prontera, Bosque de Payon e Isla de Byalan tienen mapas nuevos: cuadrados, abiertos y sin rocas, árboles ni pasos estrechos que estorben, con las texturas y la vegetación de sus mapas de RO.
- [Cambio] Todos los monstruos de cada stage salen desde el principio de la partida, mezclados, en vez de ir apareciendo según avanza. La partida es igual de dura: cada monstruo sale con la vida, el daño y la EXP que tocan en ese momento.
- [Arreglo] Bosque de Payon: el Greatest General ya no se queda quieto. Anda despacio y, cuando te tiene a tiro, marca el suelo donde estás y ahí brota un pilar de fuego.

### Partidas
- [Mejora] Los cofres se recogen desde tan lejos como la EXP: si tienes zeny para abrirlos, al entrar en tu radio de recogida vienen hacia ti y se abren solos.
- [Nuevo] Ventana de estadísticas (botón junto a las piezas de la partida o tecla C): tus estadísticas de base, lo que suma la partida y el total.
- [Mejora] «Auto skills» y «Auto cofres» van por separado, cada botón con lo suyo.
- [Mejora] Al elegir a mano una carta de nivel o una pieza del cofre, tienes 0,5 s sin recibir daño, con una burbuja sagrada alrededor.
- [Mejora] Cronista: Deity cambiante se puede desactivar una vez comprada. Desactivada, la Deity que elijas en la partida queda fija y solo te salen sus refinados.
- [Cambio] Descubrimiento: la Deity de la avaricia y la de la sabiduría ya no lo dan; ahora dan solo zeny y solo EXP, el doble que antes. El descubrimiento sale en una Poción de descubrimiento nueva en los cofres, como affix del equipo que cae y como ★ propio del Ph.D Hat, los Binoculars, la Bunny Band y el Formal Suit.

### Festival de los Faroles
- [Cambio] Con incienso, Evil Snake Lord sale siempre (antes en el 75% de las partidas).

### Prontera
- [Mejora] Lobby: «Solo lobby» también desde dentro del lobby y desde la cola, dejando el sitio libre.
- [Mejora] Opciones › Gráficos: el tope de FPS también puede ser 120.
- [Mejora] Encajar cartas: la lista ya no vuelve arriba al poner, quitar o cambiar una carta de hueco.
- [Mejora] Herrero: al abrirlo vuelve a la última pieza que elegiste.
- [Mejora] Bibliotecario: cada skill dice su tope de +objetivos por cartas.
- [Arreglo] Si la carga de tu cuenta falla al abrir el juego, se vuelve a intentar.
- [Mejora] Equipo: lo que da cada carta encajada sale en su propia línea, en violeta y con su miniatura.
- [Arreglo] Ficha de la skill: el alcance cuenta el golpe entero y el crítico incluye el de la propia skill.
- [Arreglo] Botín en grupo: el reparto de lo ganado en grupo se atascaba con las partidas vacías de la Endless Tower y muchas cosas ganadas no llegaban. Ya se reparte bien.
- [Arreglo] Festival de los Faroles: la campana de la luna ya no queda tapada si cae en el lago, y la bola de fuego del Stone Shooter vuela un 35% más lenta.

## Beta 0.7.8 — 20 de noviembre de 2026

### Personajes
- [Nuevo] Selección de personaje: botón «Renombrar» para cambiar el nombre cuando quieras (el nombre viejo queda libre para otros).
- [Nuevo] Selección de personaje: botón «Mover» para cambiar un personaje de hueco (si el hueco está ocupado, los dos se cambian de sitio). Con ratón también puedes arrastrarlo; con mando, la cruceta elige el hueco, A lo deja y B cancela.
- [Nuevo] Selección de personaje: botón «Ordenar» para colocarlos por clase (cada 1st job antes que sus 2nd jobs) y, dentro de cada clase, de más nivel a menos.

## Beta 0.7.7 — 20 de noviembre de 2026

### Prontera
- [Nuevo] Chat de la plaza: Shift+clic en una pieza tuya o en una carta (inventario, tienda, comercio...) la enlaza en el mensaje, y quien la ve puede abrir su ficha. Hasta 3 por mensaje. En el móvil, botón «Al chat» en la ficha de la pieza.
- [Nuevo] Chat de la plaza en escritorio: botones para hacerlo más grande o más pequeño (cuatro tamaños; se acuerda del que elijas).
- [Nuevo] Inventario: ordenar por puntuación, calidad, tier o llegada, y casilla «Solo lo nuevo».
- [Nuevo] Portada: botón «Wiki» que abre la wiki del Bibliotecario sin entrar en la plaza.
- [Nuevo] Bibliotecario: el equipo y las cartas del Festival de los Faroles, cada uno con la bola de la que sale.
- [Cambio] 2nd jobs: la especialización se elige con el botón «Especializarse» de cada árbol (ya no con el primer punto) y se puede reiniciar en el panel de talentos.

### Juego
- [Nuevo] Opciones › Gráficos › Limitar FPS: tope opcional de 30 o 60 fps en la plaza y en la partida, para ahorrar batería en el móvil. La partida va igual de rápida.
- [Mejora] El botón «Auto» sale también en el cofre y elige las piezas sin coger nunca una que sustituya a otra del mismo hueco (si todas lo hacen, el cofre se queda abierto para elegir a mano).
- [Mejora] En los cofres, las cartas que refinan enseñan cuánto suma la pieza y el total (por ejemplo «+5 % → 25 %»).

### Festival de los Faroles
- [Cambio] Evil Snake Lord sale en el 20 % de las partidas (antes 16 %) y en el 75 % con incienso (antes 50 %).
- [Cambio] Cada bola tiene su propio reparto: la del Festival, 28 % cosmético, 71 % pieza (rara 60 % / épica 40 %) y 1 % carta; la de White Lady, 35 % cosmético, 63 % pieza (épica 80 % / legendaria 20 %) y 2 % carta; la de Evil Snake Lord, 60 % cosmético, 38 % pieza legendaria y 2 % carta.
- [Cambio] La colección del Festival solo cuenta los cosméticos; las cartas siguen saliendo en las tiradas.

## Beta 0.7.6 — 19 de noviembre de 2026

### Festival de los Faroles
- [Cambio] Evil Snake Lord sale en más partidas del Festival: en el 16 % (antes 12,5 %). Con incienso, sigue en el 50 %.
- [Cambio] Las bolas dan más cosméticos: un 29,5 % de las tiradas (antes 19,5 %). Las piezas bajan al 70 % (antes 80 %) y las cartas siguen en el 0,5 %.
- [Mejora] Incienso en grupo: al proponer el líder salir al Festival, cada miembro puede encender su incienso en la misma ventana de «¿Listo?», sin pasar antes por la Anfitriona.
- [Nuevo] A los 5 segundos de partida (en grupo, desde que han entrado todos) sale quién ha usado incienso.
- [Arreglo] Festival en grupo: los miembros podían quedarse sin las bolas de los jefes que ya había matado el grupo (sobre todo las de la White Lady y el Snake Lord) si su tiempo de partida iba por detrás del del líder: con el juego a pocos fps, en sus pantallas de cartas o al reconectar o retomar la partida. Ahora cuenta el tiempo real desde que empezó la partida.

### Juego
- [Nuevo] Botón «Auto» al subir de nivel: elige una carta al azar y, el resto de la partida, las siguientes subidas se eligen solas al azar sin parar el juego.

### En grupo
- [Arreglo] En grupo, cuando el líder se va y la partida pasa a otro, los jefes siguen saliendo a su hora. Antes, si el reloj del nuevo líder iba por delante del del anterior (pestaña en segundo plano, juego a pocos fps), salían de golpe todos los jefes de ese rato.
- [Arreglo] Grupo: el imán atrae los cofres hacia quien lo coge, no hacia el líder.

### Comercio y amigos
- [Arreglo] Comercio en móvil y tablet: al tocar una pieza o una carta se abre su ficha con todo lo que da (nombre, calidad, tier, tipo, stats, sufijos y cartas) y su GS para tu job; desde ahí la añades o la retiras. Antes no se veía nada de lo que ofrecía el otro.
- [Arreglo] Amigos: con muchos amigos en la lista, la línea de afinidad ya no se monta encima de la fila siguiente.

### Cuentas
- [Arreglo] iPhone, iPad y datos móviles: si tu conexión cambia de IP mientras juegas (por ejemplo, con iCloud Private Relay o al pasar del wifi a los datos), ya no cuentas como otra cuenta de esa red. Antes podías quedarte fuera con la espera de 10 minutos aunque ya estuvieras dentro.
- [Cambio] Se quitan por ahora el máximo de 3 cuentas jugando a la vez desde la misma red y la espera de 10 minutos entre una cuenta y la siguiente.
- [Arreglo] Si la plaza te deja fuera porque ya hay demasiadas cuentas en tu red, ahora te dice por qué en vez de volver a la portada sin más.
- [Arreglo] Cola del servidor lleno: si te vas a otra pestaña (por ejemplo, a leer los talentos) ya no pierdes tu puesto.

### Arreglos
- [Arreglo] Mando: jugar solo con el mando ya cuenta como actividad. Antes, a los 5 minutos la plaza te daba por ausente aunque estuvieras jugando.
- [Arreglo] Inventario: el brillo de las piezas épicas y legendarias ya no hace ir a tirones la pestaña Inventario.
- [Arreglo] La ventana para elegir arma ya no se sale de la pantalla a 1920x1080 (no se podía cerrar).
- [Arreglo] Windows 7 y navegadores antiguos: las cartas de subida de nivel vuelven a tener fondo y se leen.
- [Arreglo] Al empezar una partida ya no se quedan en pantalla los iconos de estado de la partida anterior (por ejemplo, el de un personaje con el que acababas de jugar).
- [Arreglo] Escudos legendarios: con Archer o Hunter ya traen su línea de daño de skill.
- [Arreglo] Endless Tower: al continuar una partida guardada ya no se queda abierta encima la ventana de elegir Deity.
- [Arreglo] Firefox: el doble clic en la selección de personaje vuelve a entrar a jugar.
- [Arreglo] Firefox: tras cambiar un ajuste en Opciones, ESC vuelve a cerrar la ventana y WASD vuelve a mover al personaje.
- [Arreglo] La lista de canales ya no se sale de la pantalla en monitores grandes.
- [Arreglo] Estilista: si ya superaste el piso 50 de la Endless Tower, el tinte Blood Savage se desbloquea al abrirlo, sin tener que pasar antes por el Guardián de la torre.

## Beta 0.7.4 — 18 de noviembre de 2026

### Comercio y amigos
- [Cambio] Afinidad: basta con jugar juntos en grupo hasta que caiga el MVP; ya no hace falta que los dos le peguen.
- [Arreglo] La afinidad con tus amigos también sube jugando el Festival en grupo (antes solo contaban los demás stages).

## Beta 0.7.3 — 17 de noviembre de 2026

### Festival de los Faroles
- [Cambio] Evil Snake Lord sale en más partidas del Festival: en el 12,5 % (antes 7,5 %). Con incienso, en el 50 %.
- [Nuevo] Incienso: en la pestaña Incienso de la Anfitriona se craftea con fragmentos (20 de la Bola del Festival, 10 de la de White Lady o 5 de la de Evil Snake Lord). Con el check de encima de Jugar encendido, cada partida del Festival gasta uno al entrar y Evil Snake Lord sale en el 50 % de las partidas en vez del 12,5 %; sigue saliendo al caer White Lady. En grupo basta con el incienso de uno.
- [Cambio] El Festival da mucha menos EXP de personaje (y de job): una partida desde Nv 1 deja más o menos como el primer stage, en vez de subir veinte niveles de golpe. Los niveles que ya ganaste ahí se quedan.
- [Mejora] En el Festival, una hilera de árboles en los laterales marca hasta dónde se puede ir (antes se chocaba con una pared invisible en mitad de la hierba).
- [Arreglo] Mando en el panel de la Anfitriona: al abrir una bola, la selección ya no salta a la ✕ (otro A cerraba el panel); espera y vuelve a «Abrir». En Colección, la cruceta recorre los cosméticos y las cartas y enseña su ficha (también al pasar el ratón).
- [Arreglo] Festival en grupo: quien se reconectaba o retomaba la partida podía quedarse sin las bolas de los jefes que ya había matado el grupo, porque su tiempo de partida volvía a empezar. Ahora cuenta el tiempo del líder.

### Comercio y amigos
- [Cambio] Comercio equitativo: un intercambio solo se cierra si los dos lados valen lo mismo, con un 10 % de diferencia como mucho. Cada cosa vale 1,7 veces lo que paga el vendedor de minerales, una pieza suma sus cartas encajadas y 1 Punto Kafra vale 1. La ventana enseña lo que vale cada lado.
- [Cambio] Se comercia el equipo y las cartas que consigas en partidas desde ahora, mientras no los hayas equipado: equipar una pieza la liga a la cuenta (el juego avisa antes). Cuentas de 3 días o más, 5 intercambios al día y hasta 5 piezas y 10 montones de cartas por oferta. Lo del reparto en grupo, en su hora y a alguien del grupo, va sin balance.
- [Nuevo] Afinidad con cada amigo (0–30): +1 al día si jugáis juntos en grupo, cae el MVP y los dos le pegáis. Tres días sin sumar no restan; después, −1 al día. Cada nivel quita el balance entre los dos para un tipo de cosa (equipo común 2, poco común 4, raro 8, cartas normales 12, épico 15, cartas de mini 18, legendario 25, cartas de MVP 30). La lista de amigos enseña la barra.
- [Cambio] Puntos Kafra en dos montones: los que ya tenías se gastan en todo pero no se comercian; lo que ganes desde ahora (ventas, Cartero, intercambios) va a los comerciables. Al gastar salen primero los antiguos.
- [Mejora] El equipo que no se puede comerciar lleva una marca en la esquina de su casilla (flechas tachadas), en el inventario y en la lista de Equipo.
- [Cambio] Precio de venta: el equipo vale más cuanto más alto es su tier (×1,35 por tier), el refinado desde +5 sube el precio de la pieza y las cartas tienen precio por clase de monstruo (normal 150, mini 3.400, MVP 9.000, también ×1,35 por tier).

### Equipo y cartas
- [Cambio] Legendarios: la mejora de skill de un arma ya solo es de skills que en RO van con ese arma. Las de Archer y Hunter (Double Strafe, Arrow Shower, Blitz Beat…) solo salen en arcos; Sonic Blow y Grimtooth, en katares; Pierce, Brandish Spear y Spear Boomerang, en lanzas; Axe Boomerang y Axe Tornado, en hachas, y Arrow Vulcan y Dissonance, en instrumentos y látigos. Los escudos ya no traen Sonic Blow ni Grimtooth (con escudo no se lleva katar). Si recoges un arma legendaria y ninguna de tus skills va con ella (un Archer con una daga), la mejora es de una skill de otro job que puede llevarla. Las piezas que ya tienes no cambian.

### Juego
- [Cambio] Una cuenta solo puede estar en una partida a la vez: si empiezas otra en otra pestaña o en otro dispositivo, la de antes se cierra. En grupo, si dejas la partida del grupo por otra mientras tus compañeros siguen jugando, o no llegas a entrar al stage, te quedas fuera del reparto de ese grupo.
- [Cambio] Los monstruos salen siempre a la misma distancia, con cualquier zoom y en cualquier pantalla. Antes salían más cerca o más lejos según el zoom y la forma de la pantalla, y con la cámara baja algunos aparecían muy cerca. Si la cámara deja ver el sitio donde salen, aparecen con una nube de humo.
- [Nuevo] Bibliotecario › Skills: cada skill dice a cuántos enemigos llega: los objetivos con los que empieza y si las cartas y los talentos le suman más, o si pega a todos los de su área o de su camino. Ninguna tiene tope de objetivos.
- [Mejora] En la cola para entrar con el servidor lleno, o con la ventana del juego sin foco (otra ventana delante o al lado), la portada se anima más despacio: gasta menos tarjeta gráfica y no frena los vídeos de otras ventanas.
- [Mejora] Móvil en vertical con poca altura (iPhone SE, pantalla de fuera de un plegable): las cartas de subida de nivel son más bajas y caben sin tener que desplazarse.

### Idiomas
- [Nuevo] Japonés (日本語) en Opciones › Idioma y en el selector de la portada: textos del juego, Bibliotecario y nombres de skills, monstruos y objetos de jRO. Si tu navegador está en japonés, el juego arranca en él. Las Novedades salen en inglés. Y un canal de chat 日本語, como el 中文: lo que se escribe en japonés en General o Comercio va ahí (se activa en Opciones › Idioma).
- [Arreglo] Idiomas: en chino, los nombres de muchas skills y talentos salían en inglés o en latín (Vulture's Eye, Signum Crucis, Angelus, Esma, Kaupe, Lex Aeterna, Desperado, las del Ninja…); ahora salen en chino, igual que en sus descripciones. Algunas descripciones de talentos del Knight y del Mage salían en castellano con el juego en chino o en portugués, y en castellano e inglés ponía «shurikenes» en vez de «shurikens».
- [Mejora] En chino, los monstruos (también los jefes y los MVP), los objetos y las cartas salen con su nombre en chino, el de twRO, y en las descripciones los bolts se llaman 投射物, como en las cartas.

### Arreglos
- [Arreglo] Ataques básicos a distancia con un número par de proyectiles (por ejemplo, con +1 proyectil): las dos flechas de en medio van ahora al objetivo. Antes se abrían a los lados y a un monstruo lejano lo pasaban de largo sin tocarlo.
- [Arreglo] Zeny Rain Deity en grupo: el Pago por adelantado (zeny al morir los marcados y Mammonite que se recarga antes) también funciona cuando el Merchant no es el líder del grupo. Antes solo le funcionaba al líder.
- [Arreglo] Big Ribbon, Sweet Gent y Diver Goggles ya se ven puestos en la cabeza del personaje (antes no se dibujaban).
- [Arreglo] Estilista: si superaste el piso 50 de la Endless Tower y el tinte Blood Savage seguía con candado, al abrir el panel de la torre (Guardián de la Torre) queda desbloqueado para la cuenta.
- [Arreglo] Con la ventana del juego estrecha (por ejemplo a media pantalla), los avisos de mantenimiento bajan por debajo del minimapa y salen anchos, en vez de una columna estrecha y larga en mitad de la partida.
- [Arreglo] Móvil y tablet: al volver de minimizar el juego o de la pantalla dividida, la pantalla se vuelve a ajustar a su tamaño. Antes podía quedarse con el de antes y parte de la pantalla no respondía al dedo.
- [Arreglo] Mando: ya se manejan el comercio (B lo cancela), el retrato del perfil, Novedades, el aviso legal y las preguntas de seguridad; antes se movía la ventana de detrás. En partida, Y abre las Subidas guardadas. En las ventanas sin nada que pulsar (Cuidadora de pets, Cronista…), ↑/↓ mueve la lista.

## Beta 0.7.2 — 16 de noviembre de 2026

### Festival de los Faroles
- [Cambio] Más vida en el Festival: los monstruos empiezan igual pero ganan vida antes y acaban con ×2,5 más; los jefes tienen ×1,75 de vida, y White Lady y Evil Snake Lord ×1,25.
- [Cambio] Los monstruos del Festival son más rápidos: Leaf Cat 135, The Paper y Kapha 130, Chung E 120 e Iron Fist 100.
- [Arreglo] Las legendarias del gacha del Festival salen con su «+% de daño» a una skill, como las demás legendarias. Las que ya tenías lo reciben (te llega una carta del Cartero con el aviso).
- [Arreglo] Si una partida del Festival dura más de lo normal (pausas, juego en segundo plano), las bolas de los jefes que matas al final ya entran al acabar. Antes se quedaba solo con las de hasta el último aviso al servidor.

## Beta 0.7.1 — 15 de noviembre de 2026

### Festival de los Faroles
- [Arreglo] En grupo, cada uno cobra sus bolas al acabar la partida, como en solitario. Antes el cobro fallaba y las bolas acababan en una carta del Cartero que llegaba vacía.
- [Cambio] Si una partida del Festival no se puede cobrar (juego cerrado, sin conexión), sus bolas entran en tu cuenta a los pocos minutos, sin Cartero, y al volver a entrar «Tu última partida» te enseña cuáles.

### Clases
- [Arreglo] 2nd jobs: vuelven a pegar como antes de la Beta 0.7. Con ella se coló un ajuste de daño que aún no tocaba; el que más se notaba, el del ataque básico del Knight y el Crusader.

### Partidas
- [Mejora] El Imán atrae también los cofres: vuelan hasta ti y se abren al llegar si tienes el zeny.
- [Mejora] En grupo, lo que se escribe en el chat sale también en un bocadillo encima de quien lo dice.
- [Arreglo] El botón Subidas se puede pulsar con el dedo (móvil y tablet) y con el ratón; antes solo respondía a la tecla B.

## Beta 0.7 — 15 de noviembre de 2026

### Botín
- [Cambio] Botín: lo que suelta un monstruo vuelve a caer al suelo como la pieza, con su calidad, o la carta, y se recoge al acercarte desde mucho más lejos (un 250 % más de radio) sin que la partida se pare; al cogerlo te dice qué es. Lo que no recojas también es tuyo. Nada va ya por el Cartero: si una partida no se puede cobrar al terminar, lo suyo entra en tu cuenta al volver a entrar y te lo enseña «Tu última partida». En grupo, cada uno recoge la suya y al final se reparte como siempre.

### Festival de los Faroles
- [Nuevo] Festival de los Faroles: stage de temporada: una gran plaza de Louyang en fiestas, con su mercado, faroles y jardines un canal de agua poco profunda alrededor y otro redondo junto a la estatua, que se cruzan andando, abierta a todos hasta la temporada de Navidad. Tiene día y noche, niebla y lluvia como los campos de Prontera, y al anochecer se encienden los faroles. Empieza como la Cueva de Payon y se va endureciendo hasta el triple al final. Cinco jefes (Dancing Dragon, Live Peach Tree, Wanderer, Wooden Golem y la pareja Rice Cake Boy y Spring Rabbit) y White Lady de MVP. En algunas partidas, al final aparece Evil Snake Lord.
- [Nuevo] En el Festival no cae equipo, ni cartas, ni huevos: cada jefe suelta una bola del gacha. Los cinco jefes, la Bola del Festival; White Lady y Evil Snake Lord, la suya.
- [Nuevo] La Anfitriona del Festival, en la plaza: desde su panel entras al Festival, abres las bolas (de una en una o 9 de golpe) y ves tu colección. Cada bola da un cosmético de su colección (31 la del Festival, 9 la de White Lady y 9 la de Evil Snake Lord) o una pieza de equipo, y muy de vez en cuando una de las 11 cartas nuevas de los monstruos del Festival. El equipo es blanco, verde o azul en la del Festival, morada la de White Lady y legendaria la de Evil Snake Lord. Un cosmético repetido se rompe en la ruleta y deja un fragmento de su bola, un material del inventario sin tope que sirve para craftear incienso. El equipo sí se puede repetir. Las piezas del gacha quedan ligadas a tu cuenta.
- [Nuevo] El equipo de las bolas es propio del Festival y no sale en ningún otro sitio: 50 piezas de tier 2. Unas llevan el nombre de piezas que ya conoces, pero con otra ★ (una Katana contra jefes, una Wooden Mail con regeneración…); otras son nuevas, de temática oriental: Red Lotus Sword, Dragon Slayer, Dragon Wing, Yin Yang Talisman, Rice Dumpling Hat… Solo salen las que puede llevar tu personaje, y en la ficha llevan la marca «Festival».
- [Nuevo] Los siete jefes del Festival tienen skills propias, para moverse y leer el suelo, y son más grandes. Dancing Dragon baila en zigzag de ida y vuelta y llena la plaza de una rejilla de petardos; Live Peach Tree lanza raíces en estrella, una espiral y un bombardeo de melocotones y una sombra de la que solo salvan los círculos verdes; Wanderer encadena mil cortes, corta desde sus sombras y desenvaina a su alrededor (pegarse a él es lo seguro); Wooden Golem salta hacia ti desde lejos, te persigue con raíces, divide el suelo en cuadrantes y lanza troncos rodantes; la pareja Rice Cake Boy y Spring Rabbit machaca mochi a ritmo, deja charcos de mochi que ralentizan y se pasa un mochi gigante entre los dos, y si cae uno el otro se enfurece; White Lady tiene abanicos de jade, grullas de papel, flores de loto y pétalos de rosa; Evil Snake Lord pinta con tinta venenosa: caligrafía en el suelo, serpientes de tinta que hay que matar antes de que te alcancen, sellos que hay que borrar y tinta en los ojos que se lava en el agua. Casi todos tienen una fase al bajar de vida.
- [Cambio] En el Festival, al salir cada jefe no salen monstruos nuevos durante 15 segundos.
- [Cambio] En el Festival, Stone Shooter lanza bolas de fuego en vez de flechas.
- [Cambio] El Festival no tiene selector de dificultad: su botín es fijo, así que siempre se juega con 250 % de enemigos y 200 % de eventos, y la vida, el daño y la velocidad de serie. Antes de salir solo eliges cómo subir de nivel.
- [Cambio] En el Festival, al morir cada jefe cae su bola del gacha y la ves al recogerla (entra en tu cuenta al acabar la partida). Los jefes del Festival tienen bastante más vida y sus skills hacen más daño.
- [Mejora] En el Festival, una hilera de árboles en los laterales marca hasta dónde se puede ir (antes se chocaba con una pared invisible en mitad de la hierba).
- [Nuevo] Incienso: en la pestaña Incienso de la Anfitriona se craftea con fragmentos (20 de la Bola del Festival, 10 de la de White Lady o 5 de la de Evil Snake Lord). Con el check de encima de Jugar encendido, cada partida del Festival gasta uno al entrar y Evil Snake Lord sale en el 50 % de las partidas en vez del 12,5 %; sigue saliendo al caer White Lady. En grupo basta con el incienso de uno.
- [Nuevo] Cuando la partida trae al Evil Snake Lord, sale al caer White Lady tras un ritual de invocación: el mapa se oscurece en morado, se pinta un círculo de tinta y aparece él. No tiene tiempo límite; White Lady sigue teniendo sus 2 minutos.

### Prontera
- [Nuevo] Cronista › Logros: cada jefe de los stages tiene un logro de matarlo 200 veces que da un cosmético a juego: la cabeza de conejo del Eclipse, la rana del Toad, el sombrero de capitán de Drake, el pulpo del Kraken, la máscara de tigre de Eddga, el sombrero de Moonlight Flower… (los tres Tarou cuentan juntos). Las muertes de antes también cuentan. En la pestaña Cosméticos salen con candado y cuántas llevas.
- [Nuevo] Personaje › Cosméticos: pestaña para cambiar cómo se ven tus tres cascos sin tocar las estadísticas (las que cuentan son las de tu equipo). Al elegir uno lo ves puesto en tu personaje antes de ponértelo. Ya puedes ocultar cualquiera de tus cascos.
- [Nuevo] Armero junto al vendedor de minerales: vende las armas de inicio (Sword, Rod, Bow, Club, Knife, Axe y Six Shooter) por 60 Puntos Kafra. Cada personaje ve las que puede llevar y el arma queda suya, como la que trae al empezar.

### Idioma
- [Nuevo] Japonés (日本語) en Opciones › Idioma y en el selector de la portada: textos del juego, Bibliotecario y nombres de skills, monstruos y objetos de jRO. Si tu navegador está en japonés, el juego arranca en él. Las Novedades salen en inglés. Y un canal de chat 日本語, como el 中文: lo que se escribe en japonés en General o Comercio va ahí (se activa en Opciones › Idioma).

### Bibliotecario
- [Nuevo] Bibliotecario › Skills: cada skill dice a cuántos enemigos llega: los objetivos con los que empieza y si las cartas y los talentos le suman más, o si pega a todos los de su área o de su camino. Ninguna tiene tope de objetivos.

### Arreglos
- [Arreglo] Idiomas: en chino, los nombres de muchas skills y talentos salían en inglés o en latín (Vulture's Eye, Signum Crucis, Angelus, Esma, Kaupe, Lex Aeterna, Desperado, las del Ninja…); ahora salen en chino, igual que en sus descripciones. Algunas descripciones de talentos del Knight y del Mage salían en castellano con el juego en chino o en portugués, y en castellano e inglés ponía «shurikenes» en vez de «shurikens».
- [Arreglo] Una partida a medias guardada antes del 14/11 se sigue ahora con el botín del servidor, que cobra todo lo que mataste en ella. Antes se seguía con el botín de antes y, al acabarla, no entraba nada.
- [Arreglo] Grupo: la cuenta atrás hasta la lluvia de meteoritos va siempre con el reloj del líder. Si el líder dejaba el juego en segundo plano, su partida (y los monstruos y jefes de todos) se paraba, pero el reloj de los demás seguía y les caían los meteoritos sin haber salido el jefe.
- [Mejora] Endless Tower: en el Guardián, al pasar el ratón o tocar las mejoras de Pulsos, Objetivos y Proyectiles, abajo se explica a qué skills se aplican.
- [Nuevo] Grupo: si el juego se cierra o se recarga en mitad de la partida del grupo, en el primer minuto puedes volver a ella desde la plaza en la misma pestaña, si tu grupo sigue jugando. Vuelves con tus skills y mejoras; los monstruos y el nivel de la partida son los del grupo.
- [Arreglo] iPhone plegable: el juego ya no fija el ancho de la página con la medida de la otra pantalla. Por fuera la interfaz se salía de la pantalla y, al volver de otra app a la pantalla de dentro, salía descolocada.
- [Cambio] Las skills que buscan objetivo (Zeny Rain y las demás) eligen monstruos hasta la misma distancia en cualquier pantalla. Antes, fuera de la Endless Tower, solo los que se veían: en un móvil en vertical se ve mucho menos y rendían menos que en el PC.
- [Arreglo] Los proyectiles (flechas, cuchillos, bolas…) miran todo lo que recorren entre una imagen y la siguiente. Los rápidos podían pasar de largo un monstruo pequeño sin tocarlo.
- [Arreglo] Mage: con la DEX del casteo instantáneo, Lightning Bolt también sale al momento. Sus 0,2 s de más bajan con la DEX como el resto del casteo.
- [Cambio] Legendarios: los escudos ya no salen con mejoras de skills de arco (Arrow Shower, Double Strafe…).
- [Arreglo] Endless Tower: tras un corte en una partida larga, lo que faltaba por mandar al servidor se manda en varias tandas. De una vez podía pasarse de lo que acepta el servidor y la partida quedaba sin confirmar.
- [Cambio] Vendedor de minerales: el refine ya no sube un 25 % por nivel lo que paga por una pieza. Ahora cada nivel suma la mitad de lo que cuesta su mineral en la tienda (armas y armaduras).
- [Arreglo] Merchant: el carro de la Deity de Cart Revolution salta más lejos cuanto más % de área llevas. Con mucha área todo lo cercano ya estaba golpeado y el carro no encontraba a quién saltar.
- [Arreglo] Swordsman: Magnum Break, Sword Dance y Demoralizing Shout pegan con el ATK cuerpo a cuerpo (STR), como el resto de golpes del Swordsman. Antes usaban el ATK a distancia.
- [Arreglo] Minimapa: los huevos de pet y los «?» de los drops también salen, como las piezas y las cartas.
- [Arreglo] Un clic derecho justo al salir una elección (subir de nivel, cofre) ya no abre el menú del navegador, y al cerrarla el personaje no sigue andando solo ni la cámara girando.
- [Arreglo] Móvil: en los iPhone con notch o Dynamic Island, la fila de buffs baja con el panel del personaje y no queda tapada.
- [Mejora] La portada gasta menos: el desfile de monstruos y el cielo van a 30 imágenes por segundo.
- [Arreglo] Grupo: si caes, los monstruos nuevos salen alrededor de los compañeros que siguen en pie y no de ti, para que puedan llegar a levantarte.
- [Arreglo] Grupo: con Escarcha persistente, tus compañeros ven tus Fire Bolt y Lightning Bolt como Cold Bolt, igual que tú.
- [Arreglo] Vendedor de minerales: ya no enseña el equipo inicial de tus otros personajes, que en el inventario de este personaje no sale.

### Jefes
- [Mejora] Los jefes con skills ya no se te meten encima: se paran a un paso y no se giran sin parar cuando los cruzas.
- [Mejora] Los golpes de los jefes contra el suelo tienen un efecto nuevo: una onda, grietas y piedras que saltan, en vez de la nube de humo de siempre.
- [Arreglo] Grupo: los monstruos con mecha (Marine Sphere) cuentan su tiempo desde que aparecen también en la partida de los compañeros.

### Skills
- [Mejora] Las skills que golpean varias veces en la misma zona hablan ya siempre de «pulsos»: las mejoras, talentos, cartas y Deity que antes decían «+1 impacto» dicen «+1 pulso», y la mejora «Repeticiones» de la Endless Tower se llama «Pulsos». Solo cambia el nombre, no lo que hacen.

### Partidas
- [Nuevo] Subidas acumuladas: antes de salir a un stage (también al Festival de los Faroles) eliges si subes de nivel «Al momento», como siempre, o «Acumular». Acumulando, los niveles y los cofres no paran la partida: se guardan y el botón «Subidas» (tecla B) dice cuántos llevas. Al pulsarlo eliges todos seguidos, primero los cofres y luego los niveles, y no se cierra hasta el último. Los cofres se pagan al cogerlos y la cura al subir de nivel llega en el momento. En grupo lo elige el líder y es él quien abre las subidas, a la vez para todos; si se va, las abre el siguiente líder. En las historias y en la Endless Tower se sigue subiendo nivel a nivel.

## Beta 0.6.10 — 15 de noviembre de 2026

- [Arreglo] Si al acabar una partida se corta la conexión y no se puede cobrar, el juego guarda lo que llevaba y lo vuelve a mandar al recuperar la conexión: si el Cartero ya había mandado la partida, lo que faltaba (por ejemplo, el «?» del MVP) llega en otra carta. El «?» de un jefe se avisa al momento.
- [Arreglo] Las partidas con muchas pausas (por ejemplo, al elegir cartas al subir de nivel) ya no llegan por el Cartero mientras las sigues jugando: antes se mandaban a mitad y lo que caía después, como el «?» del MVP, no entraba.
- [Cambio] El Thief y el Rogue pueden llevar todos los arcos y ballestas (Composite Bow, Hunter Bow, Cross Bow, Ballista, Orc Archer Bow…), no solo el Bow y el Great Bow. El Assassin sigue sin arco.
- [Arreglo] En grupo ya no sale el huevo de un pet que tienen todos los del grupo (nadie se lo podía llevar y el reparto decía «nadie»). Si alguno no lo tiene, sale y va entre los que no lo tienen, como hasta ahora.

## Beta 0.6.9 — 14 de noviembre de 2026

### Arreglos
- [Arreglo] Cuando cae un «?», el juego se lo dice al servidor a los pocos segundos y no al siguiente aviso de la partida: si al acabar no se puede cobrar (servidor saturado o sin conexión), ese objeto ya cuenta para lo que llega por el Cartero. Las partidas que el juego no pudo cobrar llegan antes al Cartero.
- [Arreglo] Si al entrar la cuenta sale vacía porque el servidor no ha contestado a tiempo, el juego vuelve a pedirla sola cada pocos segundos, y recargar la página ya la baja del servidor (antes había que entrar por otra dirección).

## Beta 0.6.8 — 14 de noviembre de 2026

### Pets
- [Nuevo] Tu pet comenta la partida cuando juegas solo: te saluda al empezar con su sonido de RO y un emote, se preocupa si te queda poca vida, te anima en las buenas rachas y lo siente si caes. Como mucho una frase cada medio minuto, para no molestar. En grupo no dice nada.

### Equipo y cartas
- [Arreglo] Big Ribbon, Sweet Gent y Diver Goggles ya se ven puestos en la cabeza del personaje (antes no se dibujaban).
- [Cambio] Legendarios: la mejora de skill de un arma ya solo es de skills que en RO van con ese arma. Las de Archer y Hunter (Double Strafe, Arrow Shower, Blitz Beat…) solo salen en arcos; Sonic Blow y Grimtooth, en katares; Pierce, Brandish Spear y Spear Boomerang, en lanzas; Axe Boomerang y Axe Tornado, en hachas, y Arrow Vulcan y Dissonance, en instrumentos y látigos. Los escudos ya no traen Sonic Blow ni Grimtooth (con escudo no se lleva katar). Si recoges un arma legendaria y ninguna de tus skills va con ella (un Archer con una daga), la mejora es de una skill de otro job que puede llevarla. Las piezas que ya tienes no cambian.
- [Nuevo] Vuelven los drops durante la partida: lo que suelta un monstruo (pieza o carta) cae como un «?» con su haz morado. No hay que ir a recogerlo: ya es tuyo, a los pocos segundos se esfuma y sale «¡Objeto encontrado!». Al terminar la partida, la pantalla final te enseña qué era. Las probabilidades y el máximo de piezas por partida son los de siempre; la pieza y su calidad las sigue decidiendo el servidor. En grupo, los «?» son de todos y se reparten al final con Need/Greed.
- [Cambio] Legendarios: hasta el tier 2, la mejora de skill es de un 1st job que puede usar la pieza; desde el tier 3, de un 2nd job que puede usarla. Una pieza que solo usa un 2nd job ya no trae skills de su 1st job en tier 1 o 2 (antes los bastones sacaban patadas de Taekwon). Los arcos de tier 1 o 2 pueden traer también skills de Thief, para el Rogue con arco.

### Cuentas
- [Cambio] Botín: durante la partida ya no caen piezas, cartas ni huevos de pet. Al terminar (también si mueres o abandonas) la pantalla final te enseña lo que has conseguido, ya identificado, y entra en tu cuenta.
- [Cambio] Para jugar hace falta conexión: sin ella no se puede empezar una partida. Durante la partida, lo que vas matando se manda al servidor cada pocos minutos; al terminar, la pantalla final espera a que el botín esté en tu cuenta antes de dejarte volver. Si la conexión se corta, cuenta lo que ya había llegado: vuelves a la portada y lo que te toca te llega por el Cartero de Prontera.
- [Cambio] Grupo: el Need / Greed se hace al terminar, con todas las piezas a la vez en la pantalla final, y ves lo que elige cada uno. Cada jugador tiene 2 Need por partida y solo puede pedir Need por lo que su job puede llevar (en cartas y huevos, todos); después, como mucho Greed. Quien no elige a tiempo va a Greed. Lo mejor sale arriba de la lista (legendarias y épicas, luego cartas y huevos) y el tiempo para elegir crece con lo que haya que repartir. Lo que ganes es tuyo aunque te hayas ido antes o se te haya cortado la conexión: te llega por el Cartero de Prontera.

### Prontera
- [Cambio] La lista de amigos es de la cuenta: es la misma en todos tus personajes, y cada amigo sale con el personaje con el que juega o el último que usó. Los amigos que ya tenías se conservan, y desde cuándo sois amigos también.
- [Nuevo] Freno al spam en el chat, en todos los canales (también grupo, susurros y la ventana de comercio): 3 mensajes seguidos y como mucho 15 por minuto, y no se puede repetir el mismo mensaje (o casi el mismo) en 60 s, 3 minutos en Comercio. Si se insiste, el chat se silencia solo un rato: 1 minuto, luego 5 y luego 15. El chat te dice por qué no ha salido tu mensaje y cuánto tienes que esperar.
- [Cambio] Comercio: una cuenta silenciada no puede comerciar mientras dure el silencio, ni pidiendo ni aceptando. Si la silencian con un comercio abierto, se cierra sin cambiar nada.
- [Mejora] Comercio: la etiqueta «No comerciable» sale también en las cartas sueltas que no se pueden dar (o cuántas se pueden dar, si son solo algunas) y en el equipo que lleva encajada una de esas cartas. Las piezas que te ofrece otro jugador en el comercio ya no salen como «No comerciable».
- [Cambio] Comercio con reglas nuevas. Las dos cuentas tienen que tener al menos 3 días, y cada una puede hacer 3 comercios al día. De Común a Épica (blanco, verde, azul y lila) solo se comercia con amigos desde hace 3 días o más. Las legendarias y las cartas, solo en la hora siguiente a conseguirlas y con quien iba en ese grupo (las de una partida en solitario no se comercian). Lo que recibes en un comercio queda ligado a tu cuenta y no se puede volver a dar. Los Puntos Kafra y los minerales son de tu cuenta y ya no se intercambian, ni el equipo con cartas encajadas. Todo lo que tenías antes de este cambio queda como no comerciable.

### En grupo
- [Cambio] Mientras estás caído en una partida en grupo no ganas EXP de tu personaje (ni base ni de job). La vuelves a ganar en cuanto un compañero te levanta.

### Arreglos
- [Arreglo] Botín: las partidas empezadas antes del mantenimiento del 14/11 y retomadas o cobradas después vuelven a dar su botín. Lo que se perdió así te llega por el Cartero, ligado. Si tenías el juego abierto desde antes del mantenimiento, ya no deja empezar partidas hasta que recargues la página.
- [Arreglo] Pets: al cobrar una partida que había empezado hace más de 6 horas (por ejemplo, dejando el juego abierto), el pet que había salido de un huevo en ella podía desaparecer. Ya no.
- [Arreglo] Las cartas de «+% de perforación» dejan de salir cuando tu probabilidad total de perforar ya está en el tope del 75 %, contando también la que no viene de las cartas (el arco del Archer, la infusión de hielo del Mage, talentos, Deity y equipo). Antes seguían saliendo y no servían de nada.
- [Arreglo] Partida a medias: si cierras el juego mientras eliges carta o con un cofre abierto, al seguirla salen las mismas cartas (antes se volvían a tirar). Y al pulsar «Continuar» se mira en el servidor si la partida sigue abierta: si ya terminó (se acabó su tiempo o empezaste otra), su botín te llega por el Cartero y cobras la EXP que llevabas, en vez de seguir jugando una partida que ya no da botín.
- [Arreglo] Opciones › Gráficos › Opacidad de los efectos: los aros y destellos del suelo de las skills (el de Fan of Knives, Magnum Break, los auras de los buffs…) no se aclaraban. Ahora siguen la opacidad como los demás efectos; el círculo de casteo, las marcas de objetivo y los avisos de los jefes se siguen viendo enteros.
- [Arreglo] Con la opacidad de los efectos baja, la campana de Moonlight Flower casi no se veía: el suelo rojo y el círculo de luz bajo la campana se aclaraban como un efecto más. Ahora se ven enteros con cualquier opacidad y calidad gráfica, igual que la cuenta atrás, el nombre de la skill que grita el jefe y el fuego que dejan en el suelo las skills de fuego de los jefes (Moonlight Flower, Cat O' Nine Tails…).
- [Arreglo] Mandos genéricos en Windows (ni de Xbox, ni de PlayStation ni de Switch): hemos trabajado en los avisos de cámara que se acerca sola, listas que bajan solas y L2/R2 que hacían zoom y Select/Start a la vez. Ahora un eje que en reposo no está en 0 no se lee, y si L2 y R2 mueven además un eje, al pulsarlos se usan como LT/RT y ese eje se deja de leer. Si tienes uno de estos mandos, pruébalo y cuéntanos si se ha arreglado. Nuevo en Opciones › Controles: «Usar mando», para apagarlo sin desconectarlo.
- [Arreglo] Mientras un Willow, un Elder Willow o un Poporing hacen la animación de morir, los monstruos y el botín del suelo que quedan detrás ya no desaparecen.
- [Arreglo] Grupo: si la partida acaba con una tirada de Need / Greed todavía abierta, la pieza, la carta o el huevo entran en el botín del que gana la tirada (antes se quedaba sin ellos).
## Beta 0.6.7 — 13 de noviembre de 2026

### Equipo y cartas
- [Cambio] Legendarios: la mejora de daño de skill es de una skill de 1st job hasta el tier 2, y de 1st o de 2nd job desde el tier 3. Las piezas que solo lleva un 2nd job (como la Katar of Raging Blaze del Assassin) mejoran una skill de su 1st job: hasta ahora caían sin mejora de skill. Las de tier 1 o 2 que ya tenías con una skill de 2nd job pasan a mejorar una skill de 1st job, con el mismo porcentaje.
- [Arreglo] Desde el tier 3, la mejora de skill de los legendarios que consigues también puede ser de una skill de tu 2nd job, como dice el Bibliotecario. Hasta ahora solo salían skills de 1st job.
- [Arreglo] Las armas legendarias a dos manos (lanzas, espadones, hachas...) ya no salen con «+% de daño» a una skill que necesita escudo (Shield Bash, Shield Charge, Shield Boomerang): con ellas no se puede llevar escudo y no hacía nada.
- [Arreglo] Las varas legendarias ya no salen con «+% de daño» a Golpe sagrado (solo se puede usar con maza, nudillos o libro), y los escudos legendarios ya no salen con «+% de daño» a skills del Gunslinger (todas sus armas son a dos manos y no puede llevar escudo). Si un Gunslinger recoge un escudo legendario, su mejora es de una skill de un job que sí lleva escudo.
- [Cambio] Las legendarias que ya tenías con una de esas skills (de escudo en un arma a dos manos, Golpe sagrado en una vara o del Gunslinger en un escudo) pasan a mejorar otra skill que sí sirve con la pieza, con el mismo porcentaje. Te llega una carta del Cartero que lo avisa.

### En grupo
- [Arreglo] Grupo: quien tardaba en conectar con la partida (más de 6 s) se quedaba jugando solo aunque viera a los demás, con sus propios monstruos, su EXP, su zeny y su botín. Ahora, en cuanto conecta, pasa a la partida del grupo.

### Prontera
- [Cambio] Si pasas 5 minutos sin tocar nada en la plaza, sales del juego y dejas tu plaza libre. Para volver, pulsa Jugar: si el servidor está lleno, entras por la cola.

### Interfaz y textos
- [Cambio] Sonido: con «Silenciar en segundo plano» puesto, el juego también se calla al hacer clic en otra ventana (no solo al cambiar de pestaña). Además, cuando suenan muchos efectos a la vez el volumen se contiene en vez de saturar.

### Arreglos
- [Arreglo] Partidas que se guardaban con la EXP pero sin el botín: si durante la partida tu cuenta cambiaba desde el servidor (un comercio, el Cartero, o el servidor corrigiendo tu guardado), al acabar se perdían las piezas y las cartas de esa partida. Ahora se suman a tu cuenta tal como está.
- [Arreglo] Selección de personaje: si dos personajes habían quedado en el mismo hueco (al crear uno mientras el servidor iba lento), la lista enseñaba uno y «Jugar» entraba con el otro. Ahora el más nuevo pasa al primer hueco libre y se ven los dos; el que sobre se puede borrar como cualquier otro.
- [Arreglo] En algunos iPhone y iPad, al acabar cada partida la página se volvía a cargar entera antes de volver a Prontera, como si se hubiera cerrado la sesión. Ya no se recarga.
- [Arreglo] Con el servidor lleno, al acabar una partida de la Endless Tower en iPhone o iPad se podía caer en la cola de entrada como si se acabara de llegar. Ahora quien está jugando conserva su sitio.

## Beta 0.6.6 — 13 de noviembre de 2026

### Equilibrio
- [Cambio] Dificultad: jugando solo, los controles llegan más lejos (más enemigos, más vida, más daño, más velocidad y más eventos) y el botín sube hasta ×2,5 con todo al máximo. En grupo sigue hasta ×2.
- [Cambio] En grupo salen menos monstruos: ×2 con 2 jugadores (antes ×2,5) y ×2,75 con 3 (antes ×3,85). Para compensar, cada monstruo normal da más EXP, zeny, cartas y huevos.

### Clases
- [Cambio] Mage: Lightning Bolt cae como Fire Bolt y Cold Bolt: el rayo llega medio segundo después de lanzarlo y pega menos por golpe (base 23 en vez de 27). Sacaba el doble de daño que los otros dos bolts.
- [Cambio] Mage: los tres bolts pegan distinto y tardan distinto en castear. Cold Bolt sube de base 13 a 19; Lightning Bolt pega un 21% más que Cold Bolt (lanza menos a menudo) y Fire Bolt un 5% menos (18). Fire Bolt castea 0,1 s más rápido y Lightning Bolt 0,2 s más lento, así que ya no salen siempre a la vez.
- [Arreglo] Mage: Fire Bolt, Cold Bolt y Lightning Bolt ya no gastan sus bolts en monstruos que otro bolt ya iba a matar: cada bolt tiene en cuenta los que ya van cayendo y, si bastan, va a por otro. Si su monstruo muere mientras cae, busca otro vivo más lejos que antes. Los golpes que tardan en llegar caen en el orden en que se lanzaron (antes el último en salir se adelantaba a los demás).

### Cuentas
- [Cambio] Ya no se puede jugar como invitado: para jugar hace falta una cuenta (gratis y sin email). Si jugabas como invitado, al abrir el juego te pedirá crear tu cuenta y te quedas con todos tus personajes, su equipo y tu progreso.
- [Cambio] Equipo: las piezas que caen en una partida salen sin identificar: ves su calidad al caer, pero sus propiedades se revelan al terminar la partida.
- [Cambio] Si el botín de tu partida anterior aún no se ha guardado en el servidor, el juego espera a guardarlo antes de empezar otra o de saltar una historia (si no lo consigue, te deja reintentar o volver a la plaza). Así ese botín no se cuenta con la partida nueva.
- [Nuevo] Cola de entrada: si el servidor está lleno, al pulsar Jugar entras en una cola que te dice tu puesto, y entras solo en cuanto hay sitio. Si ya estabas jugando, recargar la página no te quita la plaza.

### Prontera
- [Cambio] Si pasas 5 minutos sin tocar nada en la plaza, sales del juego y dejas tu plaza libre. Para volver, pulsa Jugar: si el servidor está lleno, entras por la cola.

### Arreglos
- [Arreglo] En algunos iPhone y iPad, al acabar cada partida la página se volvía a cargar entera antes de volver a Prontera, como si se hubiera cerrado la sesión. Ya no se recarga.
- [Arreglo] Con el servidor lleno, al acabar una partida de la Endless Tower en iPhone o iPad se podía caer en la cola de entrada como si se acabara de llegar. Ahora quien está jugando conserva su sitio.
- [Arreglo] Grupo: quien tardaba en conectar con la partida (más de 6 s) se quedaba jugando solo aunque viera a los demás, con sus propios monstruos, su EXP, su zeny y su botín. Ahora, en cuanto conecta, pasa a la partida del grupo.
- [Arreglo] Selección de personaje: si dos personajes habían quedado en el mismo hueco (al crear uno mientras el servidor iba lento), la lista enseñaba uno y «Jugar» entraba con el otro. Ahora el más nuevo pasa al primer hueco libre y se ven los dos; el que sobre se puede borrar como cualquier otro.
- [Arreglo] Endless Tower: al comprar una mejora con el Guardián de la Torre, la lista se queda donde estaba en vez de volver arriba.
- [Arreglo] Merchant: el enfriamiento que enseña la ficha de Vending ya cuenta los segundos que la máquina está plantada (el enfriamiento empieza cuando revienta).
- [Arreglo] Mage: los legendarios ya no sacan «+% de daño de Frost Diver», que no hace daño. Las piezas que ya lo llevaban pasan a mejorar otra skill que sí puede salir en ellas, con el mismo porcentaje.
- [Arreglo] Mando: si el juego no tiene el foco (por ejemplo, jugando a otra cosa en otro monitor), el mando ya no lo mueve.
- [Arreglo] Al entrar con una partida a medias, la lista de lobbies ya no tapa la pregunta de «Continuar»: sale después.
- [Arreglo] iPhone y iPad (Safari): la música se calla con el sonido silenciado o el volumen a 0.
- [Cambio] Sonido: con «Silenciar en segundo plano» puesto, el juego también se calla al hacer clic en otra ventana (no solo al cambiar de pestaña). Además, cuando suenan muchos efectos a la vez el volumen se contiene en vez de saturar.
- [Arreglo] La Spear (la de Mandragora) ya se ve en la mano del personaje.
- [Arreglo] Cofres y objetos ya no caen donde no se puede llegar (un monstruo empujado al otro lado de una pared, en lo alto de un acantilado): caen en el sitio alcanzable más cercano.
- [Cambio] En algunos iPhone y iPad, al volver a la plaza después de una partida la página se recarga y entra directa en la plaza con tu personaje, para liberar memoria del navegador. No se pierde nada: lo de la partida ya está guardado.
- [Arreglo] Con un legendario sin mejora de skill en el inventario (casi siempre la Katar of Raging Blaze de Eddga), el botín de las partidas siguientes podía no llegar a la cuenta. El juego ya no le vuelve a sortear los affixes a esas piezas al cargar.
- [Cambio] Legendarios: la mejora de daño de skill es de una skill de 1st job hasta el tier 2, y de 1st o de 2nd job desde el tier 3. Las piezas que solo lleva un 2nd job (como la Katar of Raging Blaze del Assassin) mejoran una skill de su 1st job: hasta ahora caían sin mejora de skill. Las que ya tienes se quedan como están.

## Beta 0.6.5 — 12 de noviembre de 2026

### En grupo
- [Arreglo] Si al líder se le corta la conexión y la partida pasa a otro del grupo, al volver ya no sigue con sus propios monstruos y su propia EXP: pasa a ver los del nuevo líder, con el mismo nivel y la misma EXP que el resto. Antes cada uno podía subir de nivel a su ritmo y la partida se paraba muchas más veces para elegir carta.

### Endless Tower
- [Arreglo] Móvil: en la elección de Deity las cartas ya no se montan unas encima de otras ni la última se queda cortada: son más pequeñas para que quepan las cuatro y, si aun así no caben, la lista se desliza hacia abajo.

### Interfaz y textos
- [Arreglo] La ficha de las skills en partida no sumaba toda la perforación: le faltaban el 20% del Archer con arco, la del equipo y la de True Sight. Ahora enseña la probabilidad con la que se dispara de verdad, y «tope» al llegar al 75%. Los objetivos extra también cuentan ya los de talentos y la torre, no solo los de cartas.
- [Mejora] Mando: si el ordenador ve varios mandos a la vez (el mismo mando repetido, el programa del fabricante, Steam…), el juego usa el último que hayas tocado en vez del primero de la lista, que podía ser uno que no hacía nada.

### Cuentas
- [Arreglo] Como invitado, Salir en la selección de personaje ya no hace perder tus personajes: vuelve a la portada y al pulsar ¡Jugar! siguen ahí. Para jugar con ellos desde otro sitio, usa Crear cuenta.

## Beta 0.6.4 — 11 de noviembre de 2026

### Equilibrio
- [Cambio] Grupo: caen las mismas cartas y huevos de pet que jugando solo. Como en grupo salen más monstruos, antes caían casi el cuádruple a 3 jugadores. Las élites y los jefes siguen igual.

## Beta 0.6.3 — 11 de noviembre de 2026

### Idioma
- [Nuevo] Portugués de Brasil (Português (BR)) en Opciones › Idioma y en el selector de la portada, sobre la traducción de alıson, de la comunidad: textos del juego, Bibliotecario y nombres de skills, monstruos y objetos de bRO. Si tu navegador está en portugués, el juego arranca en él. Las Novedades salen en inglés.

### Clases
- [Cambio] Mage: Fire Bolt y Cold Bolt, si cerca no hay tantos monstruos como objetivos, mandan los que sobran a los que se ven más lejos en pantalla (antes se perdían). Un casteo cuyos objetivos mueren también busca otros por toda la pantalla antes de cancelarse.
- [Cambio] Mage: Fire Bolt, Cold Bolt y Lightning Bolt: los bolts que le quedan a un monstruo que ya ha muerto van al monstruo vivo más cercano a él, en vez de perderse.
- [Cambio] Mage: con doble casteo, la copia de los bolts va a otros monstruos (antes caía sobre los mismos, que ya iban a morir con el primero). Si no hay otros, repite sobre los del primero que sigan vivos.
- [Arreglo] Mage: con Escarcha persistente, Cold Bolt y sus copias (Fire Bolt y Lightning Bolt) se suman también las mejoras de ralentización y de probabilidad de congelar. Antes cada una se quedaba con las que le habían tocado a ella.
- [Arreglo] Al subir de nivel con la penetración de una skill ya al máximo, a veces salía una carta de «+0% de penetración». Ya no sale, y las cartas de penetración de cada skill llegan hasta el 75% (el tope de la probabilidad): las que pasaban de ahí no hacían nada y ese hueco va ahora a otras mejoras.

### Prontera
- [Mejora] La plaza de Prontera ya no carga la ciudad entera: solo lo que rodea la fuente, y las calles del fondo se pierden en la bruma. Pesa menos de la mitad al entrar y al volver de una partida, sobre todo en el móvil.
- [Arreglo] Al terminar una partida, el juego seguía guardando en memoria la partida entera (su mapa, sus monstruos, sus gráficos) hasta empezar la siguiente, y al cargar la nueva convivían las dos. Ahora se suelta al salir.
- [Nuevo] Bibliotecario: sección «Cartas por pieza», con una pestaña por cada pieza (arma, escudo, casco, armadura, capa, calzado y accesorio). Cada carta enseña su bonus y qué monstruo de qué stage la suelta.
- [Mejora] Personaje › Inventario: las piezas con huecos tienen el botón «Cartas», también sin llevarlas puestas. Desde ahí puedes encajar cartas o quitarlas (vuelven al álbum). Las que lleva otro de tus personajes se siguen cambiando desde él.

### Endless Tower
- [Arreglo] A x2 o x4, el rato de elegir carta o Deity contaba también acelerado y el servidor podía anular la partida por ir demasiado deprisa, con el aviso de que se había cortado la conexión. Ahora, mientras eliges, la torre va a x1, y si el servidor anula una partida el final lo dice.

## Beta 0.6.2 — 11 de noviembre de 2026

Arreglos de las partidas en grupo cuando el líder se va y del aviso al entrar con una contraseña corta.

### Cuentas
- [Arreglo] Al entrar con una contraseña equivocada de menos de 8 caracteres, el juego decía que el usuario estaba mal escrito. Ahora dice «Usuario o contraseña incorrectos». Las contraseñas de las cuentas siempre tienen 8 o más: si te pasa, revisa la tuya o usa «¿Contraseña olvidada?».

### En grupo
- [Arreglo] Partidas en grupo: si el líder se iba a mitad de partida, el que pasaba a llevarla volvía a soltar piezas de los monstruos normales como si empezara, y el grupo podía acabar con más de las que permite la partida. Quien se las llevaba podía quedar bloqueado sin haber hecho trampa. Ahora el nuevo líder sigue con la cuenta del grupo.
- [Arreglo] Partidas en grupo: si el líder se iba después de algún jefe, el que pasaba a llevar la partida volvía a sacar los jefes que ya habían salido y muerto, y quien se llevaba sus piezas de más podía quedar bloqueado sin haber hecho trampa. Ahora el nuevo líder sabe qué jefes han salido ya.

## Beta 0.6.1 — 11 de noviembre de 2026

Arreglado lo que dejaba la plaza a medias después de actualizar.

### Prontera
- [Arreglo] Después de una actualización, a algunos jugadores les faltaban NPC en la plaza (el Guardián de la Torre) y no respondían algunos clics, como el de abrir la ficha del personaje, hasta pasadas unas horas. Ahora el juego pide siempre la lista de sprites de su versión, y si falta uno, los demás NPC salen igual.

## Beta 0.6 — 11 de noviembre de 2026

La plaza se reparte en varios lobbies con nombre propio, llega el Cartero con el correo del juego, velocidad x2 y x4 en los pisos de la torre ya superados, historias que se pueden saltar y muchos arreglos.

### Prontera
- [Nuevo] Lobbies: la plaza se reparte en varios mundos con nombre propio (Asgard, Midgard, Alfheim, Vanaheim), cada uno con sus canales, su chat y sus grupos. Al entrar en Prontera eliges uno: la lista dice si va normal, concurrido o lleno, y marca el de la última vez. Al volver de una partida sigues en el mismo. Puedes cambiar desde el cartel de arriba (encima de los canales). Tus amigos salen estén en el lobby que estén, y los susurros y las peticiones de amistad llegan igual. La Endless Tower es la misma para todos. Si todos están llenos, juegas sin conexión y el juego vuelve a mirar cada minuto. Puedes invitar al grupo a un amigo que está en otro lobby (botón «Invitar» en tu lista de amigos): si acepta, se cambia a tu lobby, y al salir del grupo el juego le ofrece volver al suyo.
- [Nuevo] El Cartero, en la plaza junto a la fuente (al sureste, frente al Bibliotecario): el correo del juego. Ahí llegan los avisos y regalos del equipo y lo que recuperemos de tu cuenta; lo que viene adjunto se recoge con «Recoger». Cuando tienes carta nueva lleva una «!». Solo con cuenta.
- [Mejora] Vendedor de minerales: botones para marcar de golpe todo el equipo de una calidad (Común, Poco común, Raro, Épico o Legendario), dentro del filtro de tipo que tengas puesto; lo que lleva puesto algún personaje no se marca. Si vuelves a pulsar, se desmarca. «Desmarcar todo» quita todas las marcas, y si la venta incluye piezas épicas o legendarias, la confirmación lo avisa.
- [Mejora] Inventario: botón «Proteger» en el detalle de cada pieza. Las protegidas llevan un candado, no se pueden tirar y el vendedor de minerales no las compra: no se marcan al pulsar una calidad ni una a una. «Quitar protección» lo deshace. Si la das en un trade, al otro le llega sin proteger.

### Interfaz y textos
- [Mejora] Portada: con la sesión de tu cuenta guardada ya no sale la pestaña «Entrar» (se juega desde la primera, la de tu cuenta). Debajo de «¡Jugar!» hay un botón «Salir» que cierra la sesión y vuelve a Invitado, Entrar y Crear cuenta.
- [Mejora] Inventario (en ordenador): al pasar el ratón por un objeto, una carta o un material sale su ficha con las estadísticas, sin tener que hacer clic.
- [Nuevo] Bibliotecario: dos secciones nuevas. «Deity por job», con lo que hace la Deity de cada skill de cada job (y un control para verla en cada rango) y las Deity de stats. «Equipo por pieza», con todo el equipo que cae en los stages por tipo de pieza: su ★ (lo propio de la pieza) según el tier y en qué stage y de qué monstruo cae.
- [Cambio] «Borrar progreso» ya no está en la selección de personaje, junto a «Borrar»: ahora va en Opciones › Juego › Cuenta (solo al abrir las Opciones desde la selección de personaje), y para confirmarlo hay que escribir el nombre de la cuenta. Para borrar un solo personaje sigue estando «Borrar».
- [Mejora] Las piezas que no se pueden comerciar llevan la etiqueta «No comerciable» en su ficha y al pasar el ratón (inventario, equipo, vendedor, intercambio e inspeccionar): el equipo inicial y lo ligado a tu cuenta, como lo conseguido jugando de invitado.
- [Arreglo] Si la carga de la portada se queda parada (por ejemplo, después de borrar los datos del sitio en el navegador), el juego quita su copia guardada y vuelve a cargar solo, como en una visita nueva. Si aun así no carga, el botón lo dice y deja reintentar, en vez de quedarse cargando.
- [Mejora] Novedades: en pantallas grandes las versiones van en una columna a la izquierda con su propio scroll y el texto al lado, así se pasa de una a otra sin perder de vista la lista. En el móvil sigue como antes.

### En grupo
- [Nuevo] Si el líder deja la partida en grupo o se le cae la conexión, otro del grupo pasa a llevarla y la partida sigue para los demás, con los monstruos donde estaban. Antes se acababa para todos.
- [Arreglo] Cuando la partida en grupo se acaba porque se ha ido el líder, ya no se queda unos segundos con los monstruos parados, y la pantalla final dice «Partida terminada» en vez de «Has muerto».

### Historias
- [Nuevo] Si otro personaje de tu cuenta ya ha superado una historia, puedes saltarla con «Saltar historia» en el capitán de expediciones: te llevas su recompensa como si la hubieras superado (en el Barco hundido eliges el arma; en el Castillo de Prontera, tu 2nd job y la insignia), pero sin EXP. Queda superada, así que también se abre el stage que la pedía.

### Clases
- [Cambio] Acolyte: Blessing se lanza en cuanto acaba su enfriamiento, aunque no haya monstruos cerca. Es una ayuda: ya no espera a que llegue la horda.
- [Arreglo] Acolyte: el árbol de luz de Epiclesis (Deity de Aqua Benedicta) dura lo mismo de más que el charco (antes 5 s siempre, y subir la duración solo lo retrasaba), dispara un rayo más por cada objetivo extra de los talentos y aplica los efectos al golpear de las mejoras.
- [Arreglo] Acolyte: Juicio divino (Signum Crucis) usa lo de tu Holy Light: tantas columnas como objetivos tenga, su radio con el área mejorada y sus efectos al golpear, además de su daño.
- [Arreglo] Mage: Fire Bolt, Cold Bolt y Lightning Bolt ya no caen sobre los mismos monstruos: un bolt guarda sus objetivos hasta que le llega el golpe (antes los soltaba al acabar el casteo, mientras la bola aún caía). Si todo lo que tiene a su alcance ya es objetivo de otro bolt, alcanza más lejos para ir a por otros; con objetivos libres a su alcance, sigue igual.

### Endless Tower
- [Cambio] Moonlight Flower en la torre: una sola campana, al 50% de vida y con 10 segundos para ponerte debajo, sin campana sellada ni Cat O' Nine Tails. Las dos campanas largas se comían el tiempo del piso y no daba tiempo a matarla. En los stages sigue igual.
- [Nuevo] Velocidad x2 y x4 en la torre: en los pisos que ese personaje ya tiene superados, el botón de velocidad del marcador (o la tecla V) acelera la partida. Mientras va acelerada, los gráficos bajan al mínimo; al llegar a un piso que aún no has superado vuelve sola a la velocidad normal y a tus gráficos. La partida cuenta igual. En equipos justos puede que no llegue a x4.
- [Arreglo] Cortes de conexión en la torre: el servidor espera ahora 10 minutos (antes 2) a que el juego se reenganche, y lo jugado durante el corte cuenta. Si el corte dura más, la partida se acaba en ese momento con lo que llegó al servidor, en vez de seguir jugándose sin contar. El tinte Blood Savage se da con la conexión puesta.

### Jefes
- [Arreglo] Moonlight Flower: mientras se esconde durante la campana, sus venenos, sangrados y quemaduras se quedan en pausa y siguen al volver, en vez de agotarse. Y ninguna skill la toma como objetivo mientras está escondida: Shadowstep ya no te saca de la campana saltando a su sitio invisible.

### Equipo y cartas
- [Cambio] Cofres de la partida: ya no salen cartas de stats que tu personaje no usa. La rapidez de casteo solo sale si alguna de tus skills tiene casteo (el Thief y el Rogue no la ven), el Plato de STR y la Deity de la fuerza solo con daño físico, y el Plato de INT y la Deity del pensamiento solo con magia o curas.
- [Mejora] El aviso de que una pieza se puede romper al refinar enseña su icono en la casilla del color de su calidad, para ver bien qué pieza es.
- [Mejora] En el herrero se ven los huecos de carta de cada pieza (en la lista, en su ficha y en el aviso de rotura), con rombos como en la equipación: ◆ con carta y ◇ vacío. Así no rompes sin darte cuenta una pieza con cartas.

### Rendimiento
- [Mejora] Apartar a los monstruos unos de otros cuesta bastante menos cálculo: con hordas grandes, sobre todo en grupo, el juego tiene menos trabajo en cada fotograma. Se mueven igual que antes.
- [Mejora] Zeny Rain, la lluvia de flechas del Archer, Sand Attack y las columnas de luz del Acolyte (Holy Light, Juicio divino…) siguen la calidad de efectos de Opciones: en media sueltan la mitad de monedas, flechas, granos y chispas, y en baja una cuarta parte, sin estelas; en el móvil, la mitad. Golpean igual.
- [Mejora] Volver a Prontera después de una partida necesita mucha menos memoria de golpe: el mapa de la plaza ya no se vuelve a cargar entero de golpe, sino que se prepara poco a poco tras la pantalla de carga, y los demás jugadores aparecen justo después. La descarga de los mapas de tus stages mientras estás en la plaza ya no ocupa memoria del juego.

## Beta 0.5.4 — 10 de noviembre de 2026

Puntuaciones de la Endless Tower arregladas y el chino tradicional repasado.

### Idioma

- [Mejora] Chino tradicional repasado por Syuan, de la comunidad: skills y jobs con sus nombres del servidor taiwanés de RO (Soul Linker 悟靈士, Gunslinger 神槍手, Bard 吟遊詩人...) y casi todos los textos del juego y del Bibliotecario más naturales.

### Endless Tower

- [Arreglo] En las partidas que llegaban a los pisos más altos, el ladder se quedaba con más o menos la mitad de la puntuación. Ahora cuenta entera, y las partidas que se habían quedado cortas ya tienen la suya.

## Beta 0.5.3 — 9 de noviembre de 2026

Un servidor nuevo y más potente, una plaza para muchos más jugadores con cola para entrar cuando está llena, y arreglos para cuando el servidor iba saturado.

### Servidor

- [Cambio] El juego pasa a un servidor dedicado nuevo y más potente, en Alemania. Tus cuentas, personajes, equipo y progreso se pasan tal cual.

### Prontera

- [Mejora] La plaza admite ahora hasta 2.000 jugadores a la vez: abre los canales que hagan falta, hasta 80.
- [Mejora] Con la plaza llena ya no te quedas «Sin conexión»: esperas en una cola que te dice tu puesto y entras solo en cuanto hay sitio.

### Equipo y cartas

- [Arreglo] Al coger una pieza, una carta o un huevo ya no suena como una subida de nivel: tiene su propio sonido.

### Arreglos

- [Arreglo] Con el servidor saturado, si al empezar una partida el juego no conseguía apuntarla en el servidor, al terminarla podía reclamar el botín con una partida anterior de otro stage, y no entraba nada (piezas, cartas ni huevos). Ahora sigue intentando apuntarla durante más tiempo y, si la partida acaba antes, espera a tenerla para subir el botín.
- [Arreglo] Con el servidor saturado, la pieza que acababas de ganar (sobre todo la recompensa de las historias del Barco y del Castillo) podía desaparecer si le encajabas cartas antes de que el servidor recibiera la partida, y las cartas se iban con ella. Ahora la pieza se queda con sus cartas. Las recompensas que se perdieron así el 9 de noviembre ya se han devuelto.
- [Arreglo] Las fichas largas de las skills de la barra (y de los objetos y buffs de la partida) podían salir por debajo de la pantalla con la interfaz grande o en pantallas bajas, y no se podían leer. Ahora siempre caben: si no hay sitio encima, se ensanchan, se ponen al lado o se hacen un poco más pequeñas.
- [Arreglo] Hablar con el Cronista de hazañas paraba el juego unos segundos con cuentas con mucho equipo. Ahora se abre al momento.
- [Arreglo] Herrero: si el servidor tardaba en contestar un refine y cerrabas y volvías a abrir la ventana, el botón «Refinar» podía refinar otra pieza que la que tenías elegida (la primera de la lista). Ahora siempre refina la pieza que ves, no deja pedir otro refine hasta que llega la respuesta del anterior, y el aviso de riesgo dice también la calidad de la pieza.
- [Arreglo] Con el servidor saturado, el juego podía decir «Tu cuenta se ha usado en otro dispositivo» sin ser verdad (sobre todo al entrar en la plaza) y recargar con un guardado anterior, perdiendo lo último que habías hecho. Ahora, si un guardado llega al servidor pero su respuesta se pierde, el siguiente sigue con normalidad.
- [Arreglo] Con la plaza llena, el grupo se quedaba sin conexión nada más entrar en la partida, y al volver se podía quedar fuera de la plaza y del grupo. Ahora el grupo entra en la partida y vuelve a la plaza aunque esté llena, y quien juega en grupo ya no ocupa sitio en la plaza.
- [Arreglo] En las partidas en grupo, recoger muchas gemas a la vez o jugar con muchísimos monstruos en pantalla podía cortar la conexión con el grupo («Se ha perdido la conexión»). Lo que se recoge sale ahora todo junto y el servidor ya no corta por eso.
- [Arreglo] Una partida de la Endless Tower que se cortaba justo al acabar (por la conexión o con el servidor saturado) podía quedarse sin contar: ni pisos ni puntos de la torre. Ahora el juego va avisando al servidor de cómo va la partida y sigue intentando mandar el final un rato más. Las partidas del 8 y 9 de noviembre que se quedaron así recuperan los pisos que caben en el tiempo que se jugaron y sus puntos de la torre.

## Beta 0.5.2 — 9 de noviembre de 2026

El juego en chino tradicional, el chat por pestañas, una plaza más grande y ajustes en la Endless Tower.

### Endless Tower

- [Cambio] Los puntos mínimos de cada piso van ahora con lo que da el piso: el 80% de los puntos de matar sin combo a todos los monstruos que salen en su minuto. Antes subían mucho más deprisa y desde el piso 21 o el 31 pedían más de lo que se podía hacer (el 31 pedía unos 67.000; ahora unos 35.000). Además, al empezar cada bloque ya no bajan ni los monstruos que salen ni los puntos mínimos: siguen como en el piso 9 del bloque anterior y suben desde ahí.
- [Cambio] Desde el piso 31 empieza el tier 2 y se nota: los monstruos tienen el triple de vida y hacen un 15% más de daño, salen un 30% más y cada muerte vale un 5% más por cada piso que subes. Los puntos mínimos no cuentan esos monstruos y puntos de más.
- [Nuevo] Superar el piso 50 desbloquea el tinte Blood Savage para todos tus personajes. Sale como un botín antes de las cartas, con tu personaje ya teñido, y se pone en el Estilista de la plaza.

### Prontera

- [Nuevo] El chat de la plaza va por pestañas: cada canal (Canal, General, Comercio, Grupo) tiene sus propios mensajes y se escribe en la pestaña abierta. Un punto rojo avisa de mensajes nuevos en las demás; los susurros salen en todas.
- [Nuevo] Opciones › Idioma › Canales de chat: elige qué canales del chat ves (Canal, General y Comercio). Quitando el Canal tampoco salen los bocadillos de la plaza.
- [Mejora] En la plaza caben el doble de jugadores: ahora hay hasta 32 canales (antes 16).

### Idiomas

- [Nuevo] El juego ya está en chino tradicional (繁體中文): elígelo en Opciones › Idioma o en el selector de idioma de la portada. Viene puesto si tu navegador está en chino.

### Arreglos

- [Arreglo] Una partida de la Endless Tower que te reenganchabas tras un corte de conexión o una actualización podía anularse sin motivo. Ahora sigue contando.

## Beta 0.5.1 — 8 de noviembre de 2026

La Perforación se vuelve más potente, la Endless Tower carga el equipo y las cartas de tu cuenta, y varios arreglos.

### Equilibrio

- [Cambio] Perforación: ahora cada enemigo atravesado es otra tirada, así que un disparo puede atravesar a varios seguidos (antes como mucho a uno más), con un tope del 75% sumándolo todo. Las cartas de perforación dan del 2% (común) al 10% (legendaria), el doble que antes.
- [Cambio] Archer (y sus 2nd jobs) con arco: un 20% de perforación de base en sus disparos.
- [Nuevo] Las armaduras y las armas a distancia (arcos, armas de fuego, shuriken, varas e instrumentos) pueden traer perforación entre sus bonus, en el mismo hueco que el crítico: +1% por tier del mapa donde caen.

### Arreglos

- [Arreglo] El Fan of Knives de Salida de las sombras (al salir de Hiding) lanzaba un solo pulso. Ahora lanza los mismos que la skill: los 2 de inicio más los de las cartas, el Deity y la torre.
- [Arreglo] El aviso de mantenimiento salía tapado por el marcador de puntos de la Endless Tower. Ahora se coloca debajo.
- [Arreglo] En la Endless Tower, el personaje entraba a veces sin parte de su equipo o con menos cartas de las que lleva puestas. Ahora la torre cuenta todas las cartas de tu cuenta y las piezas que llevas puestas, incluidas las de tu partida local de antes de crear la cuenta y las recompensas de historia.
- [Arreglo] Las partidas de la Endless Tower del 8 de noviembre que no habían contado por el cambio de versión del juego se han recuperado: suman a tus puntos de la torre y entran en el ladder.
- [Arreglo] Con el traductor automático del navegador activado, algunos textos salían mal traducidos (el Plato de VIT ponía «+1 years»). El juego ya trae español e inglés en las opciones, así que ahora el navegador no lo traduce.
- [Arreglo] Con el panel del personaje abierto en la plaza, lo que te llegaba por un comercio podía desaparecer al equipar, mover estadísticas o tocar cualquier otra cosa del panel. Ahora el panel se pone al día en cuanto termina el comercio.
- [Arreglo] Al salir de la Endless Tower había quien volvía a Prontera con la pantalla en negro y la torre congelada detrás. La salida de una partida se ha rehecho para que la torre se cierre del todo antes de entrar en la plaza, y las cartas de la Deity o del piso que estuvieran abiertas ya no pasan a la plaza.
- [Arreglo] Maximize Power (talento final de Herrería del Merchant) no hacía nada en la Endless Tower, porque allí no hay zeny que gastar. Ahora en la torre Mammonite lleva siempre su golpe potenciado, sin gastar zeny.
- [Arreglo] Main Gauche, Stiletto y Gladius de 2 huecos (los que sueltan Poporing, Soldier Skeleton y Skeleton General) solo los podían llevar Thief y Ninja. Ahora los pueden llevar los mismos jobs que sus versiones de 3 huecos: Swordsman, Mage, Archer, Merchant, Thief y Ninja.
- [Arreglo] Algunos golpes (como el rayo del arma cargada) podían volver a matar a un monstruo que ya estaba muriendo: un jefe soltaba dos piezas, la EXP contaba dos veces y en la Endless Tower el monstruo puntuaba doble. Ahora cada monstruo cuenta una sola vez al morir.
- [Arreglo] En navegadores con protección contra el rastreo (como Helium o Brave), los personajes de los jugadores podían verse con píxeles de colores sueltos, mientras que monstruos y NPC salían bien. Ahora los colores de los personajes se leen directamente de sus imágenes, sin pasar por el lienzo que esos navegadores alteran.

## Beta 0.5 — 8 de noviembre de 2026

Llega la Endless Tower, el Bibliotecario con la wiki del juego, mucho equilibrio del melee y más optimización para el móvil.

### Endless Tower

- [Nuevo] La Endless Tower: el Guardián de la Torre, al oeste de la plaza de Prontera, abre la puerta a los personajes con 2nd job (se consigue con la historia del Castillo de Prontera). Son pisos de un minuto con monstruos sin parar y unos puntos mínimos que hay que conseguir para seguir subiendo. Cada 10 pisos el escenario cambia al de otro stage, y los pisos 10, 20, 30… son de MVP. Al empezar eliges una Deity, que sube de rango cada 10 pisos, y antes de cada piso una carta de mejora entre las de tus skills equipadas y tu ataque básico (tras los pisos 5 y 10 de cada bloque, épicas). Dentro no cae nada: con los puntos de la torre de cada partida compras mejoras permanentes que solo cuentan allí. Puedes guardar la partida una vez y seguirla otro día. Hay clasificación mensual, general y por 2nd job. Necesita una cuenta registrada: el servidor comprueba cada partida y su resultado es el que cuenta. Está en pruebas, así que los números pueden cambiar.

### Cuentas

- [Mejora] Hasta 15 personajes por cuenta (antes 10): la selección de personaje tiene una fila más.

### Equilibrio

- [Cambio] Swordsman, Thief y Merchant: sus skills de área pegan un 40% más a los jefes.
- [Cambio] Magnum Break: +30% de daño y +25% de área.
- [Cambio] Menos vida en dos MVP: Golden Thief Bug 58.000 (antes 67.500) y Drake del Barco hundido 180.000 (antes
  200.000).
- [Cambio] Zeny Rain también marca a los jefes (antes no les hacía nada): sin aturdirlos, durante la marca reciben un
  30% más de daño de todo. Contra los demás monstruos sigue igual (+50% de Mammonite).
- [Cambio] Sword Dance crece desde ti y se abre en tres pulsos, cada uno más lejos: ya no tiene hueco en el centro y lo
  que tienes cerca recibe los tres. Los pulsos de más que dan las cartas se reparten en la misma apertura. Enfriamiento
  de 9 s (antes 13).
- [Mejora] Bash demoledor con objetivos de más: reparte los mazazos para alcanzar al máximo de monstruos distintos, en
  vez de pegar a varios pegados entre sí.
- [Cambio] Thief: Throw Stone, Fan of Knives y Caltrops escalan con STR (ATK cuerpo a cuerpo) como el resto de sus
  skills, en vez de con el ATK a distancia (DEX).
- [Cambio] Swordsman y Merchant hacen más daño con el ataque básico cuerpo a cuerpo: un 75% más con arma de una mano y
  un 125% más con una a dos manos. El Thief, un 35% y un 50% más.
- [Cambio] Bash hace mucho más daño desde el principio (300 a nivel 1, antes 120) y sube poco por nivel (+3%): a nivel 8 hace 363 (antes 170).
- [Cambio] Mammonite hace un 15% más de daño a nivel 1 (150) y cada nivel le sube algo menos (+15%).
- [Cambio] El veneno de Envenom hace un 150% más de daño.
- [Cambio] Sombra errante (Sombras del Thief): tras el último salto de Shadowstep, tus ataques básicos siguen haciendo el 2000% de su daño durante 3 s.
- [Cambio] Two-Hand Quicken (Furia del Swordsman) da +10 de Celeridad por rango a los ataques básicos (antes +6).
- [Cambio] Berserk (Furia del Swordsman) da además +20% de alcance cuerpo a cuerpo y +10 de Celeridad en los ataques básicos.
- [Cambio] Fan of Knives lanza dos abanicos seguidos desde el nivel 1 (antes uno).
- [Cambio] Los ataques básicos a distancia (arco, pistola, huuma, vara e instrumento) y Arrow Repel solo pueden sumar +3 proyectiles con las cartas de la partida, y esas cartas salen siempre blancas (+1 proyectil). El Deity, los talentos y el equipo suman aparte.
- [Cambio] El ataque infusionado del Mage ya no saca cartas de +proyectil. La Infusión de rayo da ahora +2 proyectiles (antes +1).
- [Cambio] La perforación pasa a ser una probabilidad y un proyectil atraviesa como mucho a 1 enemigo (2 en total). Los talentos de perforación dan un 20% entre todos sus puntos: la Infusión de hielo y Flecha penetrante, un 20%; los de 2 puntos, un 10% por punto. Las cartas dan del 1% (blanca) al 5% (naranja) y el Deity de proyectil, un 10%. True Sight da un 10% más mientras dura.
- [Cambio] Las skills que atraviesan a todos (Arrow Repel, Huuma, Shield Bash…) siguen igual. Las que ya perforan de serie (Throw Shuriken) atraviesan siempre a 1 enemigo, ya no a más.
- [Mejora] Los cofres ya no ofrecen mejoras que no le sirven a tu personaje: el alcance cuerpo a cuerpo solo sale si tu ataque básico o alguna de tus skills pega cuerpo a cuerpo, y el daño de venenos, quemaduras y sangrados (Elixir de daño en el tiempo y Deity del tormento) solo sale cuando en la partida ya has envenenado, quemado o hecho sangrar a algún enemigo.
- [Cambio] Deity de Sword Dance: el arma se queda cargada de rayo 5 s al acabar el baile (antes 2 s).
- [Cambio] Deity de Frost Diver: el Estallido helado hace un 35% de la vida máxima del congelado a los de alrededor
  (antes 15%), más un 1% por cada refinado.

### Interfaz y textos
- [Nuevo] El Bibliotecario, al suroeste de la plaza de Prontera, junto a la estilista, es la wiki del juego: explica por secciones las stats, cómo escalan el ATK y el MATK, los valores decrecientes y sus topes, la defensa y los estados, las skills de todos los jobs, la partida (élites, hordas, cofres, dificultad), el equipo y el refine, los stages, los pets y más. Tiene buscador, calculadoras de stats, de golpe y de daño recibido, y gráficas que usan las mismas fórmulas que el juego. Con el mando, la cruceta recorre las secciones, A entra en ellas y B vuelve.
- [Nuevo] En la portada, el botón «Talentos» abre una página con los árboles de talentos de todas las clases: los de los 1st jobs y los de los 2nd jobs, que aún están en desarrollo y pueden cambiar.
- [Mejora] Flecha ígnea tiene un impacto nuevo: el suelo se chamusca con grietas de brasa y un aro de fuego que se abre hasta el borde de la salpicadura, en vez del suelo en llamas que llenaba la pantalla con área y objetivos de más. Cuando caen muchas a la vez, el efecto se aligera solo.
- [Nuevo] Ya tenemos Discord: el botón de la portada lleva al servidor de Rune Survivors.
- [Arreglo] En grupo, un personaje ya no puede ir a un stage que no tiene desbloqueado (le falta el MVP del anterior, el
  gearscore, el Job Lv o su historia) aunque el líder sí lo tenga: al proponer la salida contesta que no y el grupo ve
  en su chat qué le falta.
- [Nuevo] En grupo, al proponer la salida el líder puede subir el tiempo para elegir carta de 10 a 20 segundos (en la
  ventana de dificultad; los demás lo ven en la propuesta).

- [Cambio] La lluvia ya no suena: su siseo se oía todo el rato, también con la partida en pausa.
- [Cambio] Portada nueva: una torre bajo un cielo de tormenta, con las nubes girando en remolino sobre ella, y por el camino de delante pasan los monstruos de la Cueva de Payon y, de vez en cuando, algún MVP.
- [Cambio] La portada tiene música nueva, más oscura, a juego con el fondo; al pulsar Jugar vuelve la de Prontera.
- [Cambio] En el móvil ya no salen las barras de vida de los jefes arriba de la pantalla: con dos o tres jefes tapaban media pantalla. La vida de cada uno se ve en la barra que lleva encima de la cabeza.
- [Arreglo] Al cambiar el idioma a inglés sin recargar, los talentos que enseñan una skill de 2nd job (Spear Boomerang, Sonic Blow...) seguían con su nombre en castellano.
- [Nuevo] Los botones, pestañas y casillas de la interfaz suenan al pulsarlos, con un toc suave y corto que apenas se nota. Va con el volumen de «Interfaz» de las opciones. Los botones de skills y los controles táctiles no suenan.
- [Mejora] En el cofre, si una carta cambia lo que ya llevas en ese hueco (por ejemplo, otra Deity cuando ya tienes una), lo avisa en un recuadro naranja al pie con el icono y el nombre de la que perderías. Al pulsarla, la carta se da la vuelta y pregunta si quieres cambiarla, con «Sí, cambiar» y «No» (con el teclado, el mismo número o Enter para sí y Esc para no).
- [Arreglo] Al cambiar de idioma sin recargar, la calidad de las cartas («Común», «Épica»...) seguía en el idioma anterior.

### Rendimiento

- [Mejora] Infusiones del Mage más ligeras en el móvil: la mitad de partículas en la estela, sin el charco de luz en el suelo y con los arcos del rayo más simples. Además respetan la calidad de los efectos de las opciones: en media sale la mitad de estela y en baja, una cuarta parte. En el ordenador y en calidad alta se ven igual que antes.
- [Cambio] En grupo, los efectos de las infusiones del Mage solo los ve quien las lleva: los compañeros ven su ataque normal del arma. Con varios magos en el grupo la pantalla ya no se llena de proyectiles. El daño no cambia.
- [Cambio] Los canales de la plaza son ahora de 25 jugadores (antes 40), y hay más canales. Con la plaza tan llena, el móvil se quedaba sin memoria al cargar a todos.
- [Arreglo] La partida se guarda sola cada 10 segundos. Si el juego se cierra de golpe (por ejemplo, el iPhone al quedarse sin memoria), al volver se ofrece seguirla desde ahí. Antes solo se guardaba al salir o al mandar el juego al fondo, y un cierre así hacía perder la partida entera.
- [Mejora] Partidas más ligeras en el móvil: el HUD usa menos memoria durante toda la partida, y las cartas de subida de nivel salen sin chispas ni animaciones continuas y con un brillo más pequeño. Las alas de la subida de nivel se cargan al empezar la partida y no justo antes de las cartas.
- [Mejora] Tope de partículas para toda la partida, compartido por todos los efectos: al sumar proyectiles y objetivos (varios Shield Bash a la vez, infusiones…) ya no salen miles de partículas y piedras a la vez. Lleno el tope, las nuevas no salen hasta que se apagan otras. Es más bajo en el móvil y con calidad de efectos media o baja. El daño y los golpes no cambian.
- [Mejora] Shield Bash más ligero con muchos escudos a la vez: el halo y las estelas cuestan la mitad de dibujar y se ven igual, y las piedras y el polvo pesan mucho menos. En el móvil se dibujan como mucho 8 escudos a la vez (a partir del sexto, sin halo ni estelas); los demás golpean igual pero no se ven. Unos encima de otros ya se veían como un solo muro.
- [Mejora] En el móvil, con muchos proyectiles infusionados del Mage a la vez, a partir de 40 los nuevos salen como un brillo pequeño, sin llama, arcos ni estela. El daño no cambia.
- [Mejora] En las partidas en grupo, el líder manda muchos menos datos de los monstruos: en los demás jugadores los monstruos siguen andando solos entre mensajes y el líder solo los vuelve a mandar cuando hace falta corregirlos. Con muchos monstruos a la vez se mandan unas cuatro veces menos datos.
- [Arreglo] Al volver a la plaza y empezar otra partida, la plaza y las partidas anteriores se quedaban en memoria, y cada escena se sumaba a la anterior. Ahora se sueltan al salir de ellas. En el móvil, sobre todo en iPhone, la segunda partida de la sesión empezaba con mucha menos memoria libre que la primera.

## Beta 0.4.2 — 6 de noviembre de 2026

Jefes sin daño por contacto, ajustes al Thief, al Swordsman y al Merchant, y barras de jefes más pequeñas en el móvil.

### Jefes

- [Cambio] Los minijefes y los MVP ya no pegan al tocarte: solo hacen daño con sus skills. Puedes quedarte pegado a ellos mientras esquivas lo que lanzan.

### Equilibrio

- [Cambio] Envenom apuñala el doble de seguido (cada 2,5 s en vez de cada 5 s), pega 2,5 veces más y su veneno hace el doble de daño.
- [Cambio] Bash y Mammonite pegan más desde el principio: Bash el doble a nivel 1 y Mammonite un 25% más. Cada nivel les sube menos el daño que antes (Bash +6%, Mammonite +17%), así que a nivel 8 pegan lo mismo que antes.
- [Cambio] Barrido traicionero (Combate del Thief) solo funciona con daga o katar. Con otras armas sale apagado en el árbol, como las maestrías de arma; antes se podía coger con arco y no hacía nada.
- [Cambio] Maestría con la hoja (Combate del Thief), además del daño, hace que con daga o katar el ataque básico escale mejor con el ATK: hasta un 50% mejor al rango 5. En el late, la daga ya no se queda tan atrás del arco.

### Interfaz y textos

- [Mejora] Barras de jefes más compactas en el móvil: cada jefe en una línea, con el nombre al lado de la barra, y los del mismo tipo juntos en una fila con «×3» y la barra partida en un trozo por cada uno. Los Cramp ya no llenan media pantalla.
- [Cambio] En el móvil, el aviso de mantenimiento es solo un reloj pequeño con la cuenta atrás, para no tapar la partida. Al tocarlo enseña el mensaje entero.

### Rendimiento

- [Mejora] Al entrar en la plaza, los demás jugadores y sus pets se cargan poco a poco, empezando por los que tienes más cerca, en vez de todos a la vez. En el móvil se reparte la memoria que hace falta al entrar en una plaza llena; los más lejanos tardan un momento más en aparecer.

## Beta 0.4.1 — 6 de noviembre de 2026

Parche para el iPhone y las partidas en grupo.

### Rendimiento

- [Mejora] Panel del personaje más ligero: las cartas y los pets se cargan al entrar en su pestaña y no al abrir el panel, y solo se sacan los retratos de los pets que tienes. Ocupa menos memoria en el móvil, sobre todo con la plaza llena.
- [Mejora] Partidas en grupo: el líder solo manda los monstruos que han cambiado y repasa la lista poco a poco, en vez de enviarla entera cada 3 segundos. Con muchos monstruos, los mensajes entre jugadores pesan mucho menos.

## Beta 0.4 — 6 de noviembre de 2026

Mucha menos memoria en el móvil para acabar con los cierres en iPhone, /sit en la plaza y partidas justas para todos.

### Prontera

- [Nuevo] /sit en el chat de la plaza para sentarte, como en RO (o la tecla Insert; te levantas al andar). Los demás te ven sentado.

### En grupo

- [Cambio] Las historias (Barco hundido y Castillo de Prontera) se juegan en solitario: en grupo el capitán solo
  ofrece los stages normales.

### Cuentas

- [Cambio] Partidas justas para todos: con cuenta, el servidor solo acepta lo que se consigue jugando. El equipo, las cartas,
  los niveles, los talentos y los jobs que aparecen sin una partida que los dé ya no se quedan en la cuenta.
- [Cambio] Al crear una cuenta con la partida de invitado, los personajes entran con el nivel que permiten sus partidas.

### Rendimiento

- [Mejora] El juego usa bastante menos memoria en el móvil (unos 100 MB menos en el Bosque de Payon): menos cierres y recargas inesperadas, sobre todo en iPhone.
- [Mejora] La plaza de Prontera se cierra mucho menos en el móvil cuando hay mucha gente: los pets de los demás pesan unas 10 veces menos.
- [Mejora] Las imágenes de los monstruos y de los mapas ya no se guardan dos veces en el móvil: unos 100 MB menos en una partida en el Bosque de Payon.
- [Mejora] La plaza ya no acumula memoria con la gente que entra y sale: lo de los jugadores que se van se suelta al rato.
- [Mejora] Los efectos de las habilidades se cargan cuando se usan y no al abrir el juego: unos 65 MB menos en el móvil. La primera vez que sale un efecto en una partida puede tardar un instante en verse.
- [Mejora] Las animaciones de muerte de los monstruos grandes se guardan más pequeñas (casi no se nota): los monstruos ocupan una cuarta parte menos.
- [Mejora] Las infusiones del Mage pesan mucho menos al pintarse (se ven igual): con varios proyectiles a la vez, el juego ya no se arrastra en el móvil.
- [Arreglo] Las pets ya no se quedan corriendo en el sitio al pararte: llegan a tu lado y se quedan quietas.

## Beta 0.3 — 5 de noviembre de 2026

Lista de amigos, estilista en la plaza, juego con mando, preguntas de seguridad para la cuenta y un móvil mucho más fino, sobre todo en iPhone.

### Prontera
- [Nuevo] Estilista en la plaza, a la izquierda de la fuente: cambia el peinado, el color de pelo y el color de la
  ropa de tu personaje cuando quieras, gratis, viéndolo antes en la vista previa. Los tintes especiales salen con
  candado, pero se pueden probar en la vista previa: Blood Savage, Bronze Sentry y Black Guard se conseguirán en la
  Endless Tower y Shadow al superar Shadow Niff (próximamente). También se maneja con el mando.

### Amigos
- [Mejora] En la lista de amigos, el que está jugando sale «En partida» también si juega solo, con el stage y el tiempo
  que lleva (corre mientras miras la lista); al volver a la plaza sale otra vez su canal. Y si está en un grupo, lo
  dice.
- [Mejora] Al tocar el nombre de un amigo, su menú sale encima de la lista sin cerrarla.
- [Mejora] El botón «Amigos» de la plaza dice cuántos de tus amigos están ahora en la plaza, además de las peticiones
  sin contestar (con el número en rojo), con el mismo estilo que las teclas de los botones de al lado.
- [Nuevo] Lista de amigos, como en RO: botón «Amigos» en la plaza. Se añade a alguien por el nombre de su personaje o
  desde su menú en la plaza («Añadir amigo»); le llega una petición y, cuando la acepta, salís en la lista del otro
  (también si estaba desconectado: la ve al entrar). La lista dice dónde está cada uno (canal, en partida o
  desconectado); tocando el nombre de uno que está en la plaza sale su menú (susurrar, inspeccionar, comerciar,
  invitar al grupo, ir a su canal...). Hasta 40 amigos por personaje, solo con cuenta.

### En grupo
- [Nuevo] El medidor de daño, en grupo, tiene dos modos, que se cambian con el botón de su barra azul: Jugadores (el
  daño de cada uno, como hasta ahora) y Skills (las habilidades de todo el grupo juntas, cada persona con su color y
  una leyenda arriba). Se recuerda el último.
- [Nuevo] En la partida del grupo se sigue hablando por el canal Grupo: abajo a la izquierda salen los mensajes (se
  apagan solos) y la línea de escribir está siempre a la vista: con Enter (en el móvil, tocándola) se escribe. También
  llega lo que escriben los del grupo que siguen en la plaza, y al revés.

### Cuentas
- [Nuevo] Preguntas de seguridad opcionales: al crear la cuenta puedes elegir 5 respuestas sobre Ragnarok (tu ciudad,
  monstruo, MVP, job y pet favoritos). Si olvidas la contraseña, en Entrar → «¿Has olvidado la contraseña?» las
  contestas y pones una nueva, con 3 intentos a la semana. A las cuentas que ya existían se les ofrecen al entrar. Se
  eligen una sola vez, y si no las quieres es para siempre, y sin ellas una contraseña olvidada no se puede recuperar.
- [Arreglo] Al jugar en dos dispositivos (PC y móvil), uno que no había podido guardar entera la partida bajada del
  servidor podía subirla luego sin el inventario y dejar la cuenta sin equipo. Ahora no se sube: se avisa y se vuelve a
  cargar la del servidor.
- [Cambio] Los nombres de personaje de invitado también quedan reservados: nadie más puede usarlos y, al crear la
  cuenta, tus personajes conservan su nombre (antes podía tocarte cambiarlo si otro jugador lo había cogido entretanto).
  Si pasas 30 días sin jugar como invitado, sus nombres vuelven a quedar libres.

### Equilibrio
- [Cambio] El descubrimiento rinde cada vez menos al acumularse: con elixires, bendiciones y Deity sumados, una de
  cada tres o cuatro mejoras y piezas salía legendaria. Ahora con mucho descubrimiento salen en torno a un 7%.
  A cambio, las épicas salen un 20% más.

### Interfaz y textos
- [Arreglo] Ctrl+C para copiar un texto (del chat, por ejemplo) ya no abre la ventana del personaje; los atajos de una
  letra (C, X, M, K) no hacen nada si se pulsan con Ctrl, Alt o Cmd.
- [Nuevo] El equipo del juego (GM) se distingue en la plaza: su nombre sale en dorado y sus mensajes del chat,
  resaltados en dorado con la etiqueta GM.
- [Cambio] Sin el aviso con botón «Actualizar» dentro del juego: cuando hay versión nueva estando en la plaza, una ventana
  pide recargar la página, y la portada la descarga enseñando el progreso. En plena partida no se pregunta hasta que
  acaba; en la portada y en la selección de personaje se pone sola, como antes.
- [Mejora] Móvil: un toque rápido para ir andando ya no enseña el joystick un instante; sale al arrastrar el dedo o al
  dejarlo quieto un cuarto de segundo.
- [Cambio] Móvil, controles como los de Vampire Survivors: el joystick se queda fijo donde aparece (antes la base seguía
  al dedo) y un toque corto, sin arrastrar, manda al personaje andando a ese punto, como el clic del ratón (en la plaza,
  tocando a un NPC vas a hablar con él).
- [Cambio] Móvil: fuera los botones de girar la cámara (estorbaban, en la plaza y en partida); se gira con dos dedos.
- [Arreglo] Portada con el móvil apaisado: Descargas, Novedades, el idioma y los enlaces van en la mitad izquierda, con el
  logo, y la ventana de entrar usa todo el alto de la derecha (arriba la tapaban esos botones y abajo los enlaces).
- [Mejora] En grupo, las ayudas del Acolyte llegan a los compañeros: Blessing bendice a los que están cerca (con el
  nivel y los talentos de quien la lanza), Heal también les cura y los charcos de Aqua Benedicta (y el árbol de
  Epiclesis) curan a todo el que los pisa.
- [Mejora] Móvil apaisado: el título y el pie de todas las ventanas son más finos, y las listas del Cronista y de la
  Cuidadora de pets aprovechan el alto que queda (en Mejoras del Cronista apenas cabía una fila).
- [Arreglo] Móvil: repaso de la interfaz. En el panel del personaje, Estado y Job ya se ven enteros con el móvil
  apaisado (la lista de estadísticas y los árboles de talentos se quedaban sin sitio), la cabecera ocupa una sola fila
  y en vertical las pestañas caben en dos filas. Al subir de nivel, el botón para volver a tirar todas las cartas ya no
  se queda fuera de la pantalla. Al acabar la partida, el botón de volver está siempre a la vista. En la plaza, el
  aviso para hablar con un NPC va abajo, encima de los botones, y los nombres de los NPC ya no se montan unos encima de
  otros. En la selección de personaje, la barra de la cuenta ya no queda debajo de los botones de arriba.
- [Arreglo] En grupo, al acabarse el tiempo para vencer al jefe final no caían los meteoritos: la cuenta atrás de cada
  uno se desfasaba con lo que hubiera estado parada su partida. Ahora todos llevan la del líder y la lluvia cae sobre
  todos a la vez.
- [Arreglo] En grupo, cuando caían varias piezas a la vez (un jefe), al elegir Need o Greed en la primera la partida
  seguía mientras decidías las demás y los monstruos te pegaban. Ahora sigue parada hasta elegir la última.
- [Mejora] En grupo, el resultado de cada tirada de Need / Greed sale a todos en la carta grande del botín: quién se
  la lleva y el dado de cada uno. La partida sigue parada hasta que todos la cierran (o a los 6 segundos).
- [Arreglo] En iPhone, al subir de nivel la pantalla se quedaba en blanco y el juego volvía a la pantalla de entrada.
- [Arreglo] Móvil, sobre todo iPhone: el juego gasta mucha menos memoria (los monstruos se cargan al entrar en su stage y no
  todos al abrir el juego, y al cambiar de mapa se suelta el anterior), así que ya no se recarga solo tras varias
  partidas; los sonidos tampoco se cargan todos de golpe al primer toque.
- [Nuevo] Se puede jugar con mando (Xbox, PlayStation y la mayoría de los genéricos): stick izquierdo para andar,
  stick derecho o LB/RB para girar la cámara (arriba/abajo, zoom) y Start para la pausa. Desde la portada (A
  ¡Jugar!, LB/RB entre invitado, entrar y crear cuenta) a la selección de personaje, donde la cruceta elige ranura y
  A juega. En Prontera, A habla con el NPC que tienes al lado, X abre tus amigos, Y tu personaje y Select vuelve a
  la selección de personaje; ←/→ eligen a los jugadores de alrededor (su nombre en rojo) y A abre su menú; ↑ abre
  el chat (con el teclado del sistema donde lo haya) y ↓ los emotes, que ahora traen frases rápidas para hablar sin
  teclado (también con el ratón); RT entra en el panel del grupo (miembros, hacer líder, expulsar, salir) y B sale de él. Las ventanas de la partida, el panel del personaje (equipo, inventario, cartas, pets,
  estado y talentos), las expediciones, la tienda, el herrero, el Cronista, la Cuidadora de pets, el estilista, los amigos y las
  opciones se recorren con la cruceta: lo elegido se marca en rojo y enseña su ficha como con el ratón, A lo pulsa,
  X hace de clic derecho (quitar un talento, +10 a una estadística) y B vuelve atrás (los botones de cerrar se
  esconden mientras usas el mando). Las pestañas solo con LB/RB y los filtros de dentro (tipos de objeto, ramas de
  talentos) con LT/RT; al abrir una ventana o cambiar de pestaña se empieza por lo primero. En las expediciones, A
  deja elegido Partir y B vuelve a la lista. En el personaje, la cruceta recorre las
  casillas de equipo (cada una se elige al pasar), A o → entra en su lista de piezas con la comparación al momento
  y A la equipa; X quita la pieza e Y abre sus huecos de cartas, donde ←/→ elige hueco (en rojo) y A encaja la
  carta. En Estado se va por filas y ←/→ bajan o suben la estadística; en Inventario, Cartas y Pets cada objeto
  enseña su detalle al pasar y A entra en sus botones. Mientras usas el mando, abajo a la derecha (el panel del grupo sube para dejarle sitio) se ve qué hace
  cada botón con lo que tienes elegido. La creación de personaje también: las estadísticas van por filas (←/→ bajan
  o suben) y el nombre se escribe con el teclado del sistema donde lo haya o, sin él, «Aleatorio» se inventa uno si
  está vacío (también con el ratón). El comercio todavía va con ratón o pantalla táctil. Los botones
  están en Opciones → Controles.
- [Mejora] La lluvia es más suave: menos gotas, más finas y translúcidas, en varios planos de profundidad, para que
  no cargue la pantalla.
- [Cambio] El icono del juego instalado como app es ahora el «RO» dorado del logo, en lugar del Poring. Si ya la
  tienes instalada, el móvil o el PC lo cambia solo al cabo de un tiempo (en iPhone, al volver a añadirla).

## Beta 0.2.1 — 4 de noviembre de 2026

Susurros, barra de vida bajo el personaje, números de daño como en RO y una creación de personaje más clara.

### Interfaz y textos
- [Cambio] Las trampas descaradas (equipo que el juego no da, Puntos Kafra inventados, niveles imposibles) bloquean
  la cuenta al momento, y la conexión desde la que se hicieron durante 30 días.
- [Cambio] Al crear personaje cada estadística dice lo que cuesta el siguiente punto, como en la ficha de estado, y ya
  no hace falta repartirlos todos: los que sobren se reparten luego en la ficha (Personaje, en la plaza).
- [Mejora] Tu personaje lleva su barra de vida debajo, como en RO: verde y roja por debajo del 25%, para no tener
  que mirar al retrato de la esquina en plena pelea.
- [Cambio] El botón Instalar ya no va suelto en la plaza (en el móvil se montaba con lo demás): ahora está al pie de
  Opciones (⚙), en la plaza y en la selección de personaje.
- [Mejora] Jugando como invitado, en el menú de otro jugador los botones de susurrar, comerciar e invitar al grupo
  salen apagados con una nota que explica que hace falta una cuenta (también si el invitado es el otro), y la línea
  del chat y su botón de canal se ven apagados.
- [Nuevo] Susurros en la plaza: mensajes que solo ve otro jugador, esté en el canal que esté. Desde su menú
  (Susurrar, al tocar su personaje o su nombre en el chat) o escribiendo \`/w "nombre" mensaje\`; \`/r mensaje\` contesta
  al último que te ha susurrado.
- [Mejora] Los números de daño se mueven como en RO: salen grandes de la cabeza del objetivo, suben, caen en arco
  hacia la derecha y se van haciendo pequeños hasta desaparecer. En Opciones → Juego, «Números en línea recta» vuelve
  a los de antes.
- [Mejora] Al crear personaje se marca con ★ la estadística de la que sale el daño del job (STR, DEX o INT); el
  Acolyte lleva dos: INT camino de Priest y STR camino de Monk.
- [Arreglo] El aviso de mantenimiento ya no tapa nada: en la plaza va debajo del nombre del sitio, en partida debajo
  del tiempo y en la selección y creación de personaje, en un lado.
- [Mejora] Al crear personaje, cada estadística explica qué hace: al pasar el ratón por encima o, en el móvil, al
  tocarla.

## Beta 0.2 — 3 de noviembre de 2026

Dos stages nuevos, Prontera renovada, nuevos jefes y un bonus propio en cada objeto.

### Stages
- [Nuevo] **Alcantarillas de Prontera (Nv 9–12):** entre los Campos de Prontera y el Barco hundido, en las Cloacas
  bajo la ciudad, a media luz entre faroles y niebla azul. Thief Bug, Familiar, Tarou, Plankton, Drainliar y Cramp;
  a los 3 minutos salen a la vez los tres **Tarou rabiosos** (uno embiste, otro envenena el suelo y el otro excava
  y llama a las ratas): solo suelta botín el último en caer y los que quedan se enfurecen. El MVP es el
  **Golden Thief Bug**, que vuelve a su sitio.
- [Nuevo] **Isla de Byalan (Nv 16–20):** el primer stage del tier 2, en el templo hundido del piso 5 de la mazmorra
  de Izlude, con su nave de columnas, su escalinata y sus claustros en penumbra azul. Vadon, Cornutus, Marse,
  Obeaune, Phen, Marine Sphere y Merman; de jefes, **Deviace**, **Strouf** y **King Dramoh**, y de MVP el **Kraken**.
- [Cambio] **Campos de Prontera renovados (Nv 1–8):** llegan Roda Frog, Creamy y Mandragora (no anda, como en RO:
  brota del suelo cerca de ti y te azota con sus raíces desde lejos); los jefes son Eclipse, **Toad** (escupe
  burbujas en abanico), **Dragon Fly**, Vocal y, de MVP, un **Mastering** mucho más fuerte, que se parte en Porings,
  salta sobre ti y hace temblar el suelo.
- [Cambio] **El Bosque de Payon pasa a Nv 21–25** y se abre al vencer al Kraken.
- [Cambio] Quien ya venció al Golden Thief Bug en Prontera, a Eddga o a Moonlight Flower conserva todo lo que tenía
  abierto.

### Jefes
- [Nuevo] **Kraken:** casi no se mueve y lo hace todo con sus tentáculos: hileras que avanzan por el suelo hacia ti,
  latigazos en aspa, un anillo que te rodea y luego se cierra, un vórtice que te arrastra hacia su boca, nubes de
  tinta y tentáculos que se quedan atacándote de lejos hasta que los rompes (a media vida le salen por todas partes).
- [Nuevo] **Penomena, jefe del Barco hundido:** sale al minuto 6 con tentáculos que brotan donde estás, se hunde para
  asomar bajo tus pies, lanza una marea venenosa a su alrededor y hace brotar Hydras.
- [Nuevo] **Marine Sphere:** si no la rompes a tiempo, a los 10 s revienta y te hace daño a 2 m. Antes parpadea en
  rojo, cada vez más deprisa.
- [Cambio] **Contra reloj ante el jefe final:** al salir el último jefe del stage, el reloj cuenta 2 minutos hacia
  atrás en rojo; si llega a 0 sin vencerlo empieza la lluvia de meteoritos (antes había 3 minutos y el reloj seguía
  subiendo).
- [Cambio] **Barco hundido más largo:** Ghostring a los 3 minutos, Penomena a los 6 y Drake a los 10 (antes, a los 7),
  con más del doble de vida.
- [Cambio] **Ghostring** tiene casi el triple de vida (28.000; antes, 10.500).
- [Cambio] **Drake:** Sablazo, Remolino y Oleaje llegan el doble de lejos y avisan algo menos: ya no se le puede
  pelear a distancia sin moverse.
- [Cambio] **Moonlight Flower, más dura:** 1.000.000 de vida, y la Cat O' Nine Tails que invoca en la campana sellada
  tiene 175.000 (hay que tumbarla en 20 segundos para abrir la campana).
- [Cambio] **Jefes de tier 1 (Campos de Prontera, Alcantarillas y Barco hundido) un 25% menos dañinos**, minis y MVPs.

### Equipo y cartas
- [Nuevo] **Cada objeto, algo suyo:** todo el equipo que cae trae un bonus propio sacado de lo que da en RO, marcado
  con ★ (Apple of Archer DEX, Brooch AGI, Golden Mace más daño a no-muertos, Fire Brand quemaduras, Mirror Shield
  menos daño recibido...). Es pequeño, va en todas las calidades y sube con el tier y el refine.
- [Nuevo] **Cartas nuevas:** Roda Frog, Creamy, Mandragora, Toad, Dragon Fly, Tarou, Drainliar, Cramp, Vadon,
  Cornutus, Marse, Phen, Obeaune, Marine Sphere, Merman, Deviace, Strouf, King Dramoh y Kraken.
- [Nuevo] Merman y Strouf sueltan el **Trident** (lanza a dos manos del Swordsman) y King Dramoh, su corona. Plankton
  suelta ahora un Safety Ring y Mastering puede soltar el Poring Hat.
- [Cambio] **Más equipo:** los monstruos normales sueltan equipo un 50% más a menudo, y las armas de los minis y MVPs
  caen con un 5% cada una (antes, del 1 al 9%).

### En grupo
- [Mejora] **La partida espera a todos:** no empieza hasta que han entrado todos (sale quién está cargando y quién ya
  está dentro); entonces cuenta 5 segundos y arranca. Si alguien no llega en 45 segundos, se empieza sin él.
- [Mejora] **Marco del grupo en la partida:** retrato, job y vida de cada compañero bajo tus buffs. Un compañero caído
  se marca en rojo y, si está fuera de la pantalla, una flecha en el borde te dice dónde está.
- [Mejora] **Need / Greed en grande:** las piezas, cartas y huevos salen en la carta grande del botín, con lo que dan,
  y desde ahí se elige; la partida espera a que elijan todos. El aviso de quién falta por elegir se ve mucho más.
- [Cambio] **Partidas más llenas:** con 2 salen ×2,5 monstruos y con 3, ×3,85, alrededor de cada jugador (antes todo
  salía junto al líder). Los normales tienen ×1,25 de vida con 2 y ×2,25 con 3; los jefes y MVP, ×1,75 y ×4.
- [Cambio] **EXP y zeny:** el 80% de lo que se gana jugando solo con 2 jugadores y el 60% con 3, aunque salgan más
  monstruos. Las élites y los cofres salen igual que jugando solo.

### Interfaz y textos
- [Mejora] **Skills y talentos en castellano:** los nombres de RO también salen traducidos (Golpe fuerte, Saeta de
  fuego, Lluvia de flechas...), y la ficha de cada skill y talento enseña el original entre paréntesis
  («Golpe fuerte (Bash)»).
- [Mejora] **Stages que cargan antes:** mientras estás en la plaza se van bajando los mapas de los stages que tienes
  abiertos, así que la primera partida de cada uno ya no espera a la descarga.
- [Mejora] **Actualizaciones más limpias:** cuando hay una versión nueva, la portada la pone antes de cargar (solo el
  logo con «Actualizando… X%») en vez de cargarlo todo con la vieja y recargarse a los pocos segundos.
- [Mejora] **Barco hundido (historia):** Lain se fija en las tres runas del portal de la barrera y comenta al llegar
  al primer mecanismo, al activarlo y al activar el último, para que se entienda qué hay que hacer.
- [Mejora] **Nombres de los mapas:** el minimapa y la pantalla de carga enseñan el nombre del sitio («Cubierta del
  barco hundido») en vez del nombre interno del mapa.
- [Mejora] **Denuncias que se revisan:** las denuncias y lo raro en las cuentas se revisan cada día. Quien se salte
  las normas puede quedar silenciado en el chat o con la cuenta bloqueada unos días o para siempre; el juego le dice
  hasta cuándo y por qué, y las sanciones pueden anunciarse en el chat de todos.
- [Mejora] Los botones de idioma de Opciones y del menú principal tienen el mismo tamaño que los demás.
- [Arreglo] En inglés, algunos talentos del Mage salían con el nombre en castellano.
- [Arreglo] La barra del perfil es más ancha: «Crear cuenta» ya no se parte en dos líneas con muchos Puntos Kafra.
- [Arreglo] El menú de un jugador que se abre desde el chat del lobby ya no se sale por abajo de la pantalla con la
  interfaz agrandada.
- [Arreglo] En la ventana de denunciar a un jugador, los círculos de cada motivo quedan alineados con su texto.
- [Arreglo] La barra de carga del botón Jugar va a la par del porcentaje (antes, al 9x% apenas pasaba de la mitad).

## Beta 0.1 — 3 de noviembre de 2026

La primera beta pública: un survivors en el mundo de Ragnarok Online que se juega gratis en el navegador.

### Jobs
- **6 jobs:** Swordsman, Mage, Archer, Acolyte, Thief y Merchant, cada uno con sus skills y efectos propios, una
  Deity por skill y tres árboles de talentos para hacerte tu build.
- Taekwon, Ninja y Gunslinger llegarán más adelante.
- Crea tu personaje con el aspecto de RO: peinado, color de pelo y tintes de ropa, y reparte sus stats.

### Stages
- **Campos de Prontera** (Nv 1–10), **Barco hundido** (11–15), **Bosque de Payon** (16–25) y **Cueva de Payon**
  (26–30), cada uno con sus monstruos, sus minis y un MVP final.
- **Modo historia** con Selene, Lain y Haru en el Barco hundido y en el **Castillo de Prontera** (31–35), que termina
  con tu subida a 2nd job.
- Aldea orca y Pirámides de Morroc, próximamente.

### La partida
- Cada nivel eliges una carta: skills nuevas, mejoras o Deity. Cofres, imán, carne, clima y ciclo de día y noche.
- Dificultad a tu gusto antes de salir (número de enemigos, su daño, su vida, su velocidad y los eventos): cuanto
  más difícil, más botín.
- Medidor de daño para ver qué aporta cada skill.

### Equipo y progreso
- Equipo de común a legendario, con tiers según el mapa, propiedades y huecos para cartas de monstruo.
- Herrero para refinar con Oridecon y Elunium, y tienda de Puntos Kafra.
- **24 pets:** huevos raros que caen de su monstruo, intimidad, accesorios y evoluciones con la Cuidadora de pets.
- Logros de la cuenta y mejoras del roll de cartas en el Cronista de hazañas.
- El Gearscore de tu equipo abre los stages más difíciles.

### Online
- **Cuentas** con usuario y contraseña: tu partida se guarda en el servidor y la sigues desde cualquier dispositivo.
  También se puede jugar como invitado, con la partida en el navegador, y pasarla luego a una cuenta.
- **Plaza de Prontera online:** chat, emotes, canales, comercio entre jugadores e inspección de otros personajes.
- **Grupos de hasta 3** que salen juntos al stage, con monstruos y botín compartidos y tiradas de Need / Greed.
- El chat, el comercio y los grupos son para jugadores con cuenta.
- **Denunciar** a un jugador desde su menú en la plaza (insultos, trampas, RMT, spam): lo revisamos a mano.

### Además
- En español e inglés, con controles táctiles en el móvil y se puede instalar como app.
- Gratis y sin anuncios.
`;

export { g3 };
