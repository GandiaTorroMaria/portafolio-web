

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const poemas = ref([
  {
    id: 1,
    titulo: 'A LA LLUNA DE VALÈNCIA',
    contenido: `Vaig quedar-me a les portes del teu cor,
a la lluna de València,
on el temps es fon amb l’absència.

Dormint sense tu,
desproveïda del teu càlid abraç,
el cor sobre una safata d’argent,
brilla i s’ofega al mateix temps.

Ignorada.
Sagnant.
Per tu.

A les portes del teu temple,
muralies de pedra em separen,
i jo… sola,
perduda,
abandonada.

Lluna plena de cotó,
suau com un sospir,
remei per una ànima trencada,
casolà i absent,
com tu.`
  },
  {
    id: 2,
    titulo: 'AZUL',
    contenido: `La peor tormenta ruge sobre ti,
despertando en medio de un navío que sin rumbo vaga.
Rígidos mástiles te recuerdan que estás a salvo,
pero la madera, tarde o temprano, se pudre
y pierdes tu soporte.
Hundiéndose en el vasto azul,
rayos amenazan con agilizar tu agonía,
pues dichosa fortuna te sonríe
desemboca oleaje.
Azul enfermizo amenaza tu cordura.
¿Cuánto tiempo llevas ahí: días, semanas, meses o años?
Da igual; nada tiene sentido ni sientes nada ya,
solo azul.
Pataleas intentando nadar,
pero las fuerzas ya no son aquello que eran.
Negro y sueño reman,
pero tú aún eres fuerte.
Pataletas irregulares te recuerdan
la inmensidad del peligro bajo el azul,
pues siempre hay un pez más grande.
Soluciones rápidas vuelan
como flechas a diana:
dejarte flotar.
Azul,
peligro,
nido de dolores.
Agitado y agotado,
flotas.
Cierras los ojos,
te relajas
y respiras.
Morfeo ya viene.
Cuenta hasta tres
y verás que todo será diferente.
Uno,
cristales brotan,
pues madre y padre se quedan sin rostro.
¿Será que aquí termina todo?
Dos,
la duda carcome,
pero ya es muy tarde.
Despedidas generales
y preguntas banales te acechan,
pero el azul te mece
y como infante
te enredas en sus manos.
Tres,
ahora con los ojos cerrados,
todo se vuelve negro,
un infinito inalcanzable
en el que eternamente
quedas fundido.`
  },
  {
    id: 3,
    titulo: 'BALADRE',
    contenido: `Amargor es desperta entre baladres de flors coents,
sentiments podrits que amb males herbes s'alimenten,
fruit de collir falses juntes, sempre un mal camí i mai lliure d'embolics.

Deixa'm ser digueres i mira on estem:
jo brindant per tu i tu allà darrere,
entre els baladres, allí descanses incansable
fins a la pròxima sequera.`
  },
  {
    id: 4,
    titulo: 'BONES FESTES DE NADAL',
    contenido: `Trista la vida,
d’amarg final;
dins de mi ressona
un rellotge,
a ritme de timbal.

Entreteniment simple:
corda i poal.

El fred que es cola,
s’aproxima el Nadal.

Esperit de festa,
reunió familiar;
arreglar la casa,
tot s’ha d’engalanar.

Festes farcides
d’amor incondicional.

Jo tinc la corda,
jo sóc el poal.

Del balcó hi penja
una guirnalda especial;
el vent em pentina,
somric en pau.

Ja sóc feliç:
el meu últim Nadal.

Ja no hi plores, mare,
no t'has de preocupar.
És el que volia:
deixar-te turmentar.

I si m’enyores,
mira l’estrella al cel
Guarda el teu somriure
A algú que sí que el mereix.`
  },
  {
    id: 5,
    titulo: 'CÍRCULO',
    contenido: `Una delgada línea:
ser
o desaparecer.

El querer
es un vivir a medias.
Soñar es gratis, funciona como mantra.
Mientras yo vivo por y para mí.
Sueño con amanecer viva,
sintiendo,
viviendo.

Deseo,
no tener que replicar más las emociones ajenas.
Ser actriz de mi vida,
simplemente sentir que soy,
sentir que no tengo un papel que interpretar,
vivir en carne propia mis acciones.

Desaparecer entera entre un mar de siluetas,
un mar que tarde o temprano me consumirá.
Desaparecerán las siluetas,
siempre lo hacen.

Siempre me olvido.
Seré consumida hasta desbordarme,
y como siempre, me desbordaré a solas,
allí donde nadie me vea,
entre la oscuridad que me arropa.

Allí donde nadie me escuche:
sollozos sin sonido que parecen practicados.
Allí donde mi coraza caiga
y pueda ser yo.

El ciclo comenzará de nuevo.
El traje siempre vuelve a mí.`
  },
  {
    id: 6,
    titulo: 'CREMAET',
    contenido: `Collons com pilotes, moral de cartró,
si diners vos sobren…
calleu, per favor.
Deixeu que la gent treballe i s’espente,
que la hipocresía crema més que la flama del cremaet.`
  },
  {
    id: 7,
    titulo: 'ETERN',
    contenido: `Et deixaré d’estimar
quan el sol es torne verd,
quan les roses deixen de fer sagnar
el teu cor ferit.

I encara en l’impossible,
quan tot s’apaque,
no oblides que,
em fondré en tu com una cuirassa,
encara que ja no hi siga,
per defensar-te a capa i espasa.
I sols et demane que no m’enyores,
ni que plores per mi.

A més, recorda:
que, als meus ulls,
sols tu has existit.`
  },
  {
    id: 8,
    titulo: 'ESPERANZA',
    contenido: `Flor de primavera,
coronada con pétalos tristes de cristal
y raíces de tristeza.
Enterrada hasta el cuello,
se marchita mientras sueña con volar.`
  },
  {
    id: 9,
    titulo: 'ESTIMAR A COR OBERT',
    contenido: `Sent com sóc,
no podia obtindre;
per contra,
sentiments ocults ja no els podia mantindre

Si la bellesa teua em deixava sense parla,
sentia el cor plenet.

Nadant entre tenebres,
em veia de per vida;
en canvi,
com un far a la nit,
tu vas ser la meua eixida.

Si llàgrimes ja no en tinc,
devota carn la meua,
de pedra, sang, suor i plors,
construiré la nostra vida.

Encara que la nit continue sent fosca i temible,
si a l'alba sé que et veig estrelada, la sentiré.

Mor el dia i jo;
per tu, t'entregue la meua ferida,
si no fora suficient,
devota de per vida.`
  },
  {
    id: 10,
    titulo: 'EXPECTATIVES',
    contenido: `Tens vint anys,
per a quan la parella?
Tens vint anys,
jo a la teua edat estava treballant.

Els joves d’avui en dia no s’independitzen perquè no volen;
són uns gossos.

Hauries d’estar ja amb parella,
pensant a casar-te.

Deixa’m estar;
jo tinc un ritme.

Deixa’m respirar.
No vull.

No vull ser el que tu esperes de mi.
Vull ser jo.

Vull tindre els meus ritmes.

Deixa’m ja.

Respira.`
  },
  {
    id: 11,
    titulo: 'GENERACIÓ DE CRISTALL',
    contenido: `Som joves,
aquells de la generació
nova,
anomenats dèbils,
fràgils, de porcellana.
Som joves,
aquells de la generació
tecnològica,
anomenats salvatges,
que som lletjos per dins
com feres indomables.
Sóc jove
de la generació de la
joventut robada,
que esperàvem créixer
i tindre un futur com el
dels nostres majors.
Som els joves
que ens va tocar créixer
actuant com adults,
perdent el nostre temps.
Anomeneu-nos infantils,
però només ens estem
trobant a nosaltres
mateixos,
buscant una identitat
sense seguir modes.
No som borregos,
som cotxes en una
carretera sense cartells,
buscant una eixida.
Ganduls i irresponsables?
Jo diria més bé que som
supervivents
d’un món que no ens
accepta com som.
Fem i desfem,
som els encarregats de
moldejar un nou món
on puguem estar tots.
Som joves,
i sempre n’hi haurà més.
Però a nosaltres,
la joventut ens toca
arreglar desperfectes
que no són
responsabilitat nostra.`
  },
  {
    id: 12,
    titulo: 'JO QUÈ SÉ',
    contenido: `Jo que sé...
la vida no és el que esperava.

Desil·lusió general.

Veig gris.

Apatia.

Sincerant la meua ànima,
traent-me els budells i bolcant-los sobre el paper,
encara que no tinc ganes.

Perd l'interés; serà així sempre?
Perdré l'amor per les coses?
L'amor a les meues inquietuds?

Jo què sé.`
  },
  {
    id: 13,
    titulo: 'SOC JOVE I TINC POR',
    contenido: `Soc jove i tinc por.
Tinc vint anys i tinc por:
por a perdre,
perdre amics, vincles i experiències.

No vull perdre'm res, però a la vegada és el que més desitge:
perdre-ho tot, soltar.

Soc jove i, per ser jove, tinc por;
por al que ve,
por al que em va vindre,
i por al que em vindrà.

Por a la vida i por a la mort,
por als homes,
por a les dones,
por als joves i als grans.

Visc amb eixa por integrada dins,
incrustada a martellades als ossos;
em manté alerta i em fa reaccionar,
em manté presonera i evita que siga jo,
em fa ser el producte de la vida amb por constant.

Soc jove i tinc por.

Por a perdre.

A perdre'm a mi.`
  },
  {
    id: 14,
    titulo: 'JOVENTUT',
    contenido: `Alça’t i sigues productiu,
que la vida no t’espera;
o vas davant o t’atropella.

La vida és una carrera contra el temps.

Des de menuts volem ser grans i menyspreem el tractament de nens que rebem.

D’adolescent volem ser adults i tindre tots els drets.

Ara jo, sent una persona adulta,
sols desitge frenar i parar-ho tot,
que aquest ritme de la societat d’avui m’ofega.

Són onades descontrolades amb uns ritmes vertiginosos,
on s’espera que ho faces tot a l’hora.

La vida és una carrera de fons,
una piconadora que, quan et despistes,
clava el turbo.

Un soroll de fons constant,
un cotxe a 120 sense llums a la nit en un pas de zebra poc il·luminat,
que, si et despistes, se’t tira damunt.`
  },
  {
    id: 15,
    titulo: 'LLENGUA',
    contenido: `La parla em resulta dolça i parle per tot arreu.
Parlar amb els pares quan estàs lluny,
parlar per telèfon per a sentir-los a prop,
connectar com si estiguera a casa.
Però parla.
Parlar a fosques abans d’anar a dormir,
a les fosques divaga la parla.
La parla pot ser silenciosa,
murmuris o la veu interior individual.
Però parla.
Parlem tots els dies amb molts i de moltes formes.
La importància la té parlar,
ja que mentre parles la llengua viu, perdura.
Dolça, la veu és dolça.
La dolça veu de la llengua,
la meua llengua.`
  },
  {
    id: 16,
    titulo: 'MAMÀ, A MI TAMBÉ?',
    contenido: `Mamà, a mi també?
A mi també em correspondrà una bona vida com a tu?
Mare, creus que a mi també em passarà?
Creus que tindré una bona joventut com tu vas tindre,
una relació de pel·lícula?

Creus que també podràs dir orgullosa, com jo dic,
que a qualsevol a qui preguntes sols té bones paraules de tu?
Creus que podràs dir això de mi?
Mare, creus que jo també podré tindre eixa sort?
Mare, estic a l'altura de ser filla teua?
I de ser neta de ta mare?

Mare, per favor,
mare, respon-me,
digues-me que no soc res a amagar.

Mare, soc una decepció?
O puc millorar encara?
Mare, complisc les teues expectatives?
Mare meua, tu creus que la pressió un dia desapareixerà?`
  },
  {
    id: 17,
    titulo: 'RATAS Y LEONES',
    contenido: `Diferentes animales,
Y diferentes situaciones;
pero las ratas no deben bailar con los leones.
Migajas recibo,
más de lo que merezco;
agradecida, con el felino,
marcho sin prisa, sin ruido,
con el corazón ligero y atento.

Cabras, ciervos y vacas:
grandes, honorables,
y yo, pequeña sombra,
vago por las calles,
esperando no destacar,
temiendo cada paso que resalte.

Si destaco, soy presa;
presa del pánico, huyo.
Tomar presencia no es para mí;
eso lo dejo a los grandes.
Me conformo con vivir,
silenciosa entre la multitud,
deseando que el mundo me deje intacta.

Baile nocturno,
despiste ocasional…
mas las ratas con los leones
no deben bailar;
y sin embargo, en mis sueños,
los observo danzar,
sintiéndome parte de un mundo
que no tengo el derecho de habitar
más sueño con un dia poder alcanzar.`
  },
  {
    id: 18,
    titulo: 'ROMPER',
    contenido: `Alma de colibrí,
con cadenas desde la garganta,
grita
y grita por vivir.

Ser participe de su sentir,
observar se queda corto
para un alma soñadora.

Remedio rápido:
arrancar,
sangrar,
correr
y cortar.

Al fin, ya puede volar.`
  },
  {
    id: 19,
    titulo: 'SERPS',
    contenido: `Gent de llengua verinosa, com la que més.
Les escates vos cauen;
disfressa arrencada, cara de sants.

Serps de riu amb ínfules de mamba...
No em feu fartar.

Quan s'esgote la paciència, vos donaré caça
i la sang correrà.`
  },
  {
    id: 20,
    titulo: 'SIMILITUDS',
    contenido: `Un llenç és el reflex més exacte de la vida.

No molts ho comprendran; deixa'm explicar-t'ho:
Els llenços són el mirall més exacte de la vida.

Aquests són fruit d'uns processos bàsics abans d'arribar a realitzar l'obra,
processos íntims i personals,
fruits de la introspecció individual.

Decidir les dimensions,
el muntatge i la imprimació,
que ens remeten a l'educació sobre uns valors personals,
apresos en la privacitat de casa.

L'obra també és un procés:
procés de construcció, d’assaig i error.

Reflex perfecte de la societat,
aprenentatge de la vida.`
  },
  {
    id: 21,
    titulo: 'SIRENA DE RIU VALENCIÀ',
    contenido: `Un riu fa camí,
corrent brava i imparable, m'enfonsà,
desperta al mig del buit on la calma i el silenci eren presó d'argent.

Dolça i càlida em tornares l'alé;
moltes llunes ens distancien,
però, a la vora del riu,
continue esperant-te.`
  },
  {
    id: 22,
    titulo: 'SOC',
    contenido: `Jo soc,
filla,
germana,
neta,
neboda,
cosina,
companya,
coneguda,
estudiant.

Però sobretot,
soc d'on vinc i com he vingut,
el camí fet,
les pedres,
les baixades i les interseccions.

El que vaig ser es va perdre entre la boira,
i al que seré encara no li arriba la llum.

Jo soc,
veig i faig per ser jo,
escolte i parle per mi;
senc la brisa,
veig la llum a l'aigua del Pou Clar,
escolte el murmuri dels castells de foc d'artifici per la festivitat que toca.

Em defineix tot i realment res;
únicament jo,
la resta no s'hi veu.`
  },
  {
    id: 23,
    titulo: 'SOLS SI M\'OBLIDE',
    contenido: `Si m'oblide d'on soc,
porteu-me al Clariano
i juraré mai haver
escoltat simfonia millor.
Si m'oblide de la meua
terra, porteu-me allà
fins on Ontinyent
s'extenga,
i juraré no haver xafat
mai terra més bonica.
Si m'oblide de la bondat,
porteu-me allà
on els veïns del poble
s'hi junten,
i juraré mai haver sentit
tant amor i germanor.
Si m'oblide dels meus
colors, porteu-me allà
on la quatribarrada i el
meu escut estiguen,
i juraré mai haver-me
sentit més arrelada.
Si m'oblide de les arrels,
porteu-me al Pou Clar i sentiré els colors de
l'escut corrent-me en vena.
Sols si m'oblide de tot,
Ontinyent m'ho podrà recordar; paisatge màgic
d'aigües fredes i gent bondadosa poden fer recordar els sentiments que
jo guarde i amplificar-los.
Terra on la tradició i la modernitat viuen de la mà,
que hem curaran l'ànima si algun dia hem per pels camins empedrats de
l'oblit;
a fosques, hem farà de guia una llum amable,
com els reflexos d'aigua que hem portaran a la superfície on ja res serà
fosc i podré veure tot allò que no vaig saber apreciar.
I si algun dia m'oblide de mi,
recordeu-me d'on soc i juraré mai haver
estat més a prop del cel.`
  },
  {
    id: 24,
    titulo: 'TRAS LA VALLA DE MI JARDÍN',
    contenido: `Flor escarlata con olor a jazmín
cuidadora de mi jardín,
jardín que es casa,
casa que teme por vivir.
Animales danzan al son
de las campanillas del portal,
campanillas huecas que temen molestar.
Animales de todo tipo bailan un vals,
con máscaras y trajes se encuentran al compás.
Las mariposas lo anuncian:
ya empieza el carnaval,
el baile de primavera está por comenzar.
Una pequeña rata, amiga de los felinos,
encuentra en su lugar a su amada.
Mas las ratas con los leones
jamás podrán bailar.`
  },
  {
    id: 25,
    titulo: 'UN BOU ATEU',
    contenido: `Un bou
que menja, dorm, plora, riu i beu.

Després d’una vida bona
s’adona que no creu.
No creu en Déu,
no li venen de gust les monsergues:
és un bou ateu.

I si parlara,
si el llenguatge ens fora universal,
ens ensenyaria a viure amb caràcter,
a torejar vergonyes
i no animals.

Perquè ell, amb banyes orgulloses,
és motiu de força,
no de riure.

¿No serà que els toreros el fan sofrir
per enveja?
¿No serà que el toregen
perquè és massa majestuós,
tan majestuós
que eclipsa un ego
més gran que les seues virtuts?

Quina vergonya,
anomenar “tradició”
al circ de la barbàrie.

Si torejen,
que siga a ells mateixos:
les banyes molts ja les porten,
i sols els falten les banderilles
per assenyalar les seues vergonyes.

Acte quasi religió del poble,
entreteniment dels rics.

Pobre bou ateu,
obligat a suportar ara al malparit.`
  },
  {
    id: 26,
    titulo: 'VOLVERSE LAVANDA',
    contenido: `De mi cuerpo brotarán arbustos
que temen ser árboles
casi tanto como yo temía vivir.

Sueño largo y eterno,
me despertarás sentimientos;
ironía, mi segundo nombre.

Aunque breve,
mi maldición se sintió eterna:
colmena de inseguridades,
almálgama de terrores,
pesadillas y cobardía.

Una vida de apatía
disfrazada de simpatía mal hablada,
cosquillas de cristal
a un alma cercenada.

Desgarrada mi ilusión,
mi vida emborronada,
vivir en tercera persona,
maldita sea la gracia.

Déjame salir de mi prisión,
ya he tenido suficiente:
malas caras de muchos,
conocidos sin compasión.

Déjame hablar,
contar mi historia,
pues mucho tiempo no tengo ya.
Dispongo hasta que la lavanda empiece a brotar.

Grata sorpresa:
un día de septiembre nací,
criada entre enredaderas de amor familiar,
padres trabajadores
que se esforzaron por darnos lo mejor.

Desdicha la mía,
pues nací con una maldición:
no pude nunca sentir
que mi vida era mía.

¿Fueron factores externos,
o un fallo en mi cerebro?
Ser viviente, muerta en vida,
desaparecida al inicio de su vida.

Cambió el amor infantil por presión
y poco a poco
la nada consumió sus ganas de vivir.

Y así, sin más,
su último sueño llevaría a cabo,
consecuencia de su testarudez.

Marchita alma que cayó en desgracia
a temprana edad,
casada con el odio
a los espectros de su sufrimiento.

Este iba a ser su final:
deslizando sus cadenas,
uniéndose al río,
fusionándose con la naturaleza.

Desvistió su corazón
en un llamado de socorro.
A gritos lloraba
hasta que su garganta cedió,
y ríos de sangre brotaron de sus ojos.

Juró que no más,
nunca más.
Y así perdió la capacidad de llorar.

Enterrada en el fondo de su ser,
junto con sus dolores,
en un pozo casi lleno:
oscuro, profundo y amargo.

Perdiendo seres queridos,
penitencia sin lágrimas,
solo negrura en el fondo de sus ojos.

Ojos que, con el tiempo,
perdieron su color.

Una niña que actuaba de adulta,
forzada por el terror,
educada por el odio,
persiguiendo el amor,
deseando aceptación,
desesperada por alguien,
alguien que la escuche,
alguien que no la juzgue,
que escuche su historia
y le tienda una mano,
una mínima luz en el abismo.

Sombras de desnudez impía
la observaban:
miles de ojos la acechaban.

Desprotegida,
sin coraza,
sin esperanza,
sin nada.

Así quedó su alma,
arrasada por el viento,
vendaval violento
que la arrastró a su destino:

volverse lavanda.`
  },
  {
    id: 27,
    titulo: 'EL POBLE VENUT A 4 PESETES',
    contenido: `Som un somni,
molt alegre,
llunyà com el que més,
records d’una terra en calma,
d’abraçades i foc a la vora.

Som terra,
som un vaixell al mar,
entre onades de fang i pluja,
calma que em fa plorar,
per allò que érem ahir,
i encara resistim hui.

Som l’aigua,
la que cau sense mesura,
la que s’enduu els carrers,
la que també ens dóna vida.
Som la sang, calenta i brusca,
som l’oblit
de qui mira i no ajuda.

Desconeguts que ens unim
sota un cel que s’esberla.
Un nou d’octubre que ens recorda
qui som quan tot s’ensorra.
La senyera tatuada al cor,
entre el vent i les llàgrimes.

Ja València no és teua,
València és de qui la neteja,
de qui plora i torna a alçar-se,
de qui ompli les mans de fang
per tornar-la a fer casa.

La València submisa i pacient
ja s’ha acabat.
Som l’escalfor de la terra,
som el que queda després del llampec,
l’energia i la força d’un país
que aprén a no rendir-se.

Amb els nostres germans ens hem unit
com salvatges,
ens tornem llops a la nit,
llestos i armats,
amb paraules com escuts
i accions que et faran fora,
pluja injusta, poder indiferent.

I la misèria acabarà.
El dolor no s’oblida,
però la terra sota les ungles
de qui sí que va ajudar
és un trofeu d’orgull i vida.

Perquè sols el poble se salva ell mateix,
i també serà aquell
que torne a fer florir
la València sota l’aigua.`
  },
  {
    id: 28,
    titulo: 'ARMADURA',
    contenido: `Una armadura sirve para resistir golpes,
pero olvidas la dulzura secreta
de una espina que abre la piel.

Sangrar con olor a rosa,
blanca que se vuelve carmesí.
Mi piel sangra:
rojos pétalos de rosa
recuerdan a tu boca color grana.

Te vuelves piedra en mitad del jardín;
enmudezco ante los colores,
cegada por el perfume a azahar
que acaricia tu melena.

Y no conozco peor condena
que el vacío que me muerde el alma,
cuando te tengo delante,
sintiéndome desgarrada,
y aun así
me faltaría el mundo
para tener el valor
de dirigirte una mirada.`
  },
  {
    id: 29,
    titulo: 'DIOSA DEL MAR',
    contenido: `Baja la luna sobre la mar,
riachuelos de plata aún bailan por ti.
Sin las perlas de sirena que llevas,
aun así, queriendo formar mi destino sin ti,
me devuelven la locura que acelera mis sentidos por verte danzar.
Solo existiendo enciendes la llama de mi amar.

Deja que mi corazón salga a bailar
por ti.

Que mi voz viajera resuene en tu piel,
y mi tacto perdido en tu suave querer.
Mi locura se enreda en la cabeza, delirante de amor,
deseando verme reflejada a tu lado, andando en el mar,
tú y yo, con el viento a favor,
sonriendo sobre nuestra ciudad.

Tienes lo perfecto para mi alma,
si no fuera por mi torpeza al hablar.
Tu gracia extendida en una sonrisa,
absorta en tu silueta de diosa nocturna,
me transporta al cielo: siento levitar.

Tu ser es perfecto,
mi diosa del mar.

Rebelde y coqueta,
dueña de la sal,
bajo tus pies la arena se vuelve coral.

Reinas sincera en mi mente;
por ti me volvería espuma a tu merced,
tus olas meciendo mi piel a tu son,
satisfecha la noche, burbujas de amor.

Tumbadas,
dormidas
en la orilla, vuelvo a nacer
junto a ti.`
  },
  {
    id: 30,
    titulo: 'EL INTERIOR DE MI CASA',
    contenido: `La casa maldita
Oscura su bruma
De aura impura
Acecha en cada esquina
Terror a vivir

Odio y sombra se esconden por los rincones
En un frenesí de falta de emociones
Extraño carrusel del vómito negro de mi alma
Vacío abismo que me encharca el corazón

Vivo por mi
vivo por lo que fui

Vivir se siente morir entre rosas de un jardín ahogado

Vivo por mi
Vivo por sentir que sigo aquí

De pié

Con el corazón vacío

Y las tripas expuestas

La mirada perdida

En una estrella

Que vuelve a pasar.`
  },
  {
    id: 31,
    titulo: 'RECORD DE SANG',
    contenido: `M'entregares la teua sang, el caràcter i el nom

Fores reclamada pel cel:
anaven escassos d’àngels,
i tu, santa i devota dels teus,
fores la millor candidata.

Flors blanques, arrelades al record,
deixares al teu pas.
Però aquesta vegada
el camí el recorregueres sola,
sembrant esperança
amb un regust amarg,
com el cafè que només tu sabies fer:
dolç, quasi tant com tu,
però amarg, perquè ja no hi eres.

Irònica partida:
ara és quan més valore
el temps viscut al teu costat.
Com desitjaria que els teus cabells canosos
tornaren a fer cosquelles
a la meua galta,
com quan t’abraçava.

Abraços capaços de sacsejar el món
i, alhora, d’esborrar-lo dels meus sentits.

Santa i devota ara soc jo
a la missió que em deixares,
com a lliçó de vida:
aprofitar el temps,
dir “t’estime” mentre encara hi ha temps.

Perquè el temps passa,
i no és més que un sospir que s’allarga,
una gota que cau de matinada
destinada a fondre’s a terra.

Heredera del teu nom,
desitjaria ser digna;
però per aconseguir-ho
he de demostrar vàlua.

La terra coneguda com a casa
ja no brindarà més roses,
perquè tu no hi ets.

Mare dolça,
iaia amorosa,
t’enyore cada dia
i escric aquests versos
per dir-te que et recorde cada dia.

T'entregue el meu cor, la meua ànima i el meu nom

Sempre te voldré, iaia.`
  },
  {
    id: 32,
    titulo: 'RESILIÈNCIA',
    contenido: `Sols el temps sap quantes vegades has caigut,
sols tu saps quantes t’has alçat.
Destí violent, i tu, brava com un bou,
espentes contra vent i marea per tornar a estar dreta.

Enmig d’un vendaval et vaig trobar,
sumida entre llamps i trons,
amb la cara pàl·lida i la desesperació al fons dels ulls.

Ha passat el temps,
has pogut avançar:
camí recorregut i la vista fixa
en el que encara et queda per arribar.

Superares obstacles desmesuradament grans
per a la teua edat,
però el corb observa, analitza i aprèn.

Societat dels cors remendats,
xarxa d’amor incondicional,
amistat eterna amb fil i didal.

Per si tornares a perdre’t,
marquen el camí molletes de pa:
senda formada per cicatrius que revelen el passat.

Orgullosa de qui sóc
i de tot allò que he pogut superar,
ara em mire a l’espill
i ja no tinc ganes de plorar.`
  },
  {
    id: 33,
    titulo: 'EL SONIDO QUE DEJAS',
    contenido: `Qué bonito
el sonido que dejas al pasar:

zapatillas o tacones,
que incitan a las campanas a tocar.

Entonces el aire se estremece
y yo descubro que existo,
se me llena el pecho de pájaros,
y el corazón tropieza consigo mismo.

Consciente de tu repique contra el suelo
al intentar alcanzarte,
la calle te devuelve
lejos de mi mirada a cualquier parte.`
  },
  {
    id: 34,
    titulo: 'LIBRE',
    contenido: `Poco importa lo que tienes,
eso más visto no puede estar.
Lo que importa es lo que sientes,
eso no se puede comprar.

Belleza, dinero o fama,
solo números que contar,
bastan y sobran para el mundo
con su ponzoñosa garra
de hilo al ahorcar.

Si en este mundo todo tiene un precio,
mi alma a la venta no va a estar.
Preciada mía,
mi mente y mi creatividad,
vuestra merced nunca reinará
sobre mi querida y amada libertad.

Soy libre,
libre de cadenas,
libre como mis versos,
pensamientos hilados en el viento,
atados solo a mí,
como cometa en el cielo.

Soy libre,
soy yo.
Jamás podrás tenerme.
Solo si así lo deseo
compartiré tiempo con vos,
pero nunca me atraparás
con sueños baratos de joyas y riquezas.

Mas yo sueño con mis pies en la tierra,
con el fango que me cubre los pies,
con mis manos adoloridas
por una noche de insomnio y poesía.

Mi inspiración: las musas,
nocturnas y efímeras.
Una de tantas noches me visitaron
con sus sabios consejos.

Me recomendaron jamás caer en tu red,
aunque me rompiera en pedazos;
que las cosas que promulgas
no son promesas, sino lazos,
que me convertirían en máquina,
un producto más en la vitrina.

Ellas, como siempre, me demostraron
que aquello que perdura
es el amor a ti mismo,
a los tuyos y a tu tierra;
aquello que, con trabajo duro,
consigues ver cómo prolifera.

Una vida a medias,
sabiendo que aún me queda,
me elijo a mí,
para toda mi vida entera.`
  },
  {
    id: 35,
    titulo: 'BOIRA',
    contenido: `Oblidar es com un viatge
Del cel
L'aire i el vent
Sentint com xiula sobre les galtes
Pentinant-me els pensaments
Sentint el moment
Sabent que no el recordaré
Llibertat sense vergonya
Que m'allibera de carregues pasades
Llibretat sense remei
Per ploure del reves
Volant cap per avall
Plorant a ritme del rellotge
Que marca el temps que hem queda per a disfrutar

Sense presa
Senc el vent
Senc la terra
I senc que poc a poc m'enlaire

Vole amb la memoria
Pero es mes veloç
Incapaç d'alcançarla plore
Llagrimes que cauen, no
Pugen
Cauen cap amunt

Pasant els nuvols
Anem a 200 per hora
Caent sense remei
Carrera de pista
Les llagrimes son pluja veina

Caent amb el pes del passat però sent lliure dels recòrds.`
  },
  {
    id: 36,
    titulo: 'UN APUNT RÀPID',
    contenido: `Amb un sospir em vas acomiadar a l’estació.
L’hivern, als ulls, colpejava.
Mig cega, et vaig mirar.
Suaus rierols,
records de primavera,
brollaven de tu.

Com a la tardor, les fulles, va caure la meua mà.
Un adeu sosté la meua cordura
davant la impossibilitat de fer més,
amb eixe desig d’acció que crema,
que bull i cou per dins,
com un verí acabat d’ingerir.

Almenys, a la meua llibreta,
et dedique aquest poema.`
  },
  {
    id: 37,
    titulo: 'JUEGO DE MAYÚSCULAS',
    contenido: `Teniendo sueño, soñándote,
En un trance mirándote.

Queriendo más que anhelar tus labios,
Un beso deseo robar.
Intentando, en un instante,
nuestras almas desnudar.
Encajando corazones
al son y al compás.
Rezando en tu abrazo
que el sueño no vaya a terminar,
Olvidando mi propio cuerpo,
te sueño en realidad.`
  },
  {
    id: 38,
    titulo: 'COSTUM',
    contenido: `Marinera de tempesta,
acostumada a ones salvatges,
espentes violentes i calma a ella,
cançó de bressol a la nit,
sal a les ferides, tequila sense ingerir.

Marinera de temporals,
vaixell mig enfonçat,
amb l’aigua fins al coll,
remant ella amb tranquil·litat.

Marinera, finalment ha arribat la calma.
Cessa l’adversitat.
Sistema permanentment encés d’alerta,
massa serenitat,
l’alarma interna torna a avisar.

Salvació: amaneix per combatre el malestar,
prendre la calma com a nova realitat.

No més tempestes,
no més adversitats.
Sols el silenci.

Deixa ja la vela estar,
emprala de llenç
i pinta els teus temporals.

Així, a la fi, podràs
deixar-ho tot en el passat.`
  },
  {
    id: 39,
    titulo: 'SOLO OTRO POEMA DE AMOR',
    contenido: `Sé que cuando te vea pasar
no dudaré.
No habrá miedo ni sombra,
solo el golpe suave
de entenderlo todo.

Y cuando los años me atraviesen
como cuchillos lentos,
si miro atrás,
sabré que todo lo que fui,
todo lo que soñé,
me trajo hasta ti.

Hasta ti.

Y si el tiempo se rompe,
si empieza a caminar hacia atrás,
tal vez en tu memoria
aún me veas,
y con los ojos
me abraces,
sin decir nada.

Y si al final me vuelvo sal
en tus heridas,
prometo doler bonito.
Prometo hacerte sentir
que, a pesar de todo,
vivir sigue siendo
una forma de amar.`
  },
  {
    id: 40,
    titulo: 'BOGERIA UNIVERSAL',
    contenido: `Un silenci de ferro
Presó al pit:
dolor addictiu,
dolç com el record d’una ferida.

Quan la solitud
treu barres de foc clavades arreu,
les campanetes toquen
un so que l’aire s’endú.
Sols jo les escolte
mentre tinten el camí.

Creue el portó de casa,
cap per avall,
i s’enlaira un gos amb cara de gat,
buscant les cinc potes de la taula.

Quan la parra ja no deixa pujar
l’aire més fort,
m’intenta enlairar.
Les campanetes tornen a sonar,
martellant el pensament.

La bogeria m’alimenta l’ànima,
perdent tot sentit,
baixant on la cordura
mai m’havia deixat entrar.

Baixe entre dues branques fràgils,
blanques i suaus.
D’elles naix una bresquilla,
tendra, dolça,
addictiva.

Cada mos em desperta el món,
cada so em trau del somni.
De mi naix l’animal:
una fam antiga,
una gana que sols se calma
quan les campanes es tornen trompetes,
i després, timbals.

La guerra comença.
Continue alimentant
ànima i gola,
luxúria coberta d’almívar.

Bec, glop a glop,
de la font oberta:
un rierol brolla per a mi.
Ja no sona res,
sols la respiració.

Som ambdues al llit,
refugiades entre abraços,
amor que calla
quan ja no queda res per dir.`
  },
  {
    id: 41,
    titulo: 'METEOROLOGIA',
    contenido: `Cau un núvol.
No diu res.
No espera.
S’imposa.

La llum no pot.
No arriba.

Jo tampoc.

El dia torna.
Negre.
Igual que ahir.
Igual que sempre.

El núvol creix.
Jo menge foscor.
Em fa forats.
No tanque cap.
L'agulla ja no els pot filar.
Sols crea teranyines.
Records que fan mal.
Un mal que esgarra tot al seu pas.
Deixant ferida oberta a dins de tots els forats.

El pit fa mal.
Respire curt.
Tot pesa massa.
Tot entra i punxa.
Hem senc podrida.
Senc una absència de mi.
Una ànima que vol eixir.

No sé si és cor.
No sé si és cansament.
Només sé que crema.
Com un bany gelat a mig Gener.

Ja no em reconec.
Els ulls buits.
Les mans mortes.
La ment bruta.

Res crea.
Res vol.
Res queda.

Alce el cap.
Busque el núvol.
No hi és.

Era jo.
Sempre jo.
Sense llum.
No m'hi queda.

Ja és tard.
Irremeiablement tard.

Al final del dia,
només queda respirar.
I fins això costa.

La nit arriba.
No lluita.
No espera.

I jo…
em deixe anar.

Sense nom.
Sense soroll.
Sols una altra esquela.`
  },
  {
    id: 42,
    titulo: 'UN MAL PENSAMENT',
    contenido: `Sols un pensament

Per què em trobe tan mal?
Per què pensar en existir
ja pesa tant?

Per què veig solució
on hauria de sentir por?
Per què sona tan acollidora
la idea d’una eternitat?

La foscor que m’envolta
té arrels massa profundes.
Un cor cansat,
bategant a mitges,
com un crit d’auxili
cada vegada més apagat.

Què passaria
si un dia no despertara?
Qui ploraria?
Qui es trencaria per dins?

Jo crec que més d’un
respiraria alleujat,
i als més propers
es llevaràn un pes del damunt.

Qui veu,
i qui veurà?

Atentament, la xica que a poc a poc
s’esborra.`
  },
  {
    id: 43,
    titulo: 'INSEGURETAT',
    contenido: `Soc suficient?
Algun dia ho sabré?

Podré mirar-te als ulls
i que em veges digna?

Un cor estimat, sagnant,
tot trencat,
aprenent a bategar.

S’encull
i fa mal.

Agulles de vergonya.
Dolor d’ànima.
Un malson per viure.

Ni teràpies, ni diners,
ni amics, ni versos.

Viure fa mal.

L’ànima es cansa.
L’amor fuig.

Oli de budells
i melmelada de sang.

Et veig.

Ombra desconeguda,
vacil·les abans de fixar
la mirada als meus ulls.

Indigna.

Deixe d’estar
davant l’espill.`
  },
  {
    id: 44,
    titulo: 'BUIT',
    contenido: `Mai he sigut suficient per a ningú.

Ni per als meus pares.
Volien una xiqueta perfecta i feliç,
i tingueren un embolic de vergonya ferit.

Ni tan sols vaig voler estudiar.

Ni per a la meua germana:
sempre he sigut més càrrega que ajuda,
només servia per plorar
i ser la taca de l’alfombra
que cal amagar.

Un ésser inservible.
Un zero a l’esquerra,
figurant en la seua pròpia existència.

Odiava l’escola quan tot va passar.
Un dia —supose— tot va canviar.

Quin?
Això ja no ho sé.

Només sé que m’agradaven els estudis,
que se’m donaven bé,
fins que l’aula va deixar de ser companyia
i es convertí en un camp de mines.

Caminava amb precaució.
Qualsevol error acabava amb mi plorant.
I en arribar a casa: crits i sermons.

Dolor après a amagar.
Una autopercepció cada vegada més deformada.

Davant l’espill,
una amalgama de cicatrius, dolor
i llàgrimes reprimides.

Fins que un dia vaig voler volar.
Això sí que ho recorde.

Era un dia d’hivern.
Estava sola a casa,
barallant-me amb els deures de matemàtiques
i amb una única idea al cap,
rondant-me des de feia molt de temps:

volar.

Anhelava llibertat.

La claror freda de la finestra,
llum d’hivern.

Descalça,
aproximant-me a poc a poc.

Cegadora i atraient.
Llum blanca.

Vaig obrir la finestra.

Fred.
Galtes roges d’adrenalina.

Un peu fora.

A punt.

Només falta un pas
i seràs au.

Volar.

Va faltar valor.

Por.

Covard.

Vaig ser covard.

Ni tan sols per a morir
vaig saber triar.`
  },
  {
    id: 45,
    titulo: 'MARINERITO',
    contenido: `¿Qué ves, hijo?

Veo... veo el mar.
Ese mar picado, que me escupía entre sus bravas corrientes.

¿Y cómo es?

Es calma, esas olas hirientes se esfumaron,
ahora se apacigua cuando me lleva,
como una nana antes de dormir.

Duerme querido, cierra los ojos...
deja que sus brazos te mezan.

Me aterra sentirlo en mis venas,
me aterra que me lleve bajo el azul.

Niño ya no sufras más,
deja que el mar te guíe en esta noche,
deja que las estrellas te vean.

¿Crees que me lleven?

Ciertamente lo harán,
bajarán corceles de espuma salada.

¿Serán bellos?

Los más bellos son los que llevan a los niños.

¿Y qué hacen con ellos? ¿Qué haré yo?

Contigo pintarán la perla más bella del firmamento
y tú serás el que los mande de nuevo a por esos niños
que un día sucumbieron al mar.

Así que pequeño niño adornado de marinero,
prepara tu petate,
que se escuchan ya sus rápidos andares,
niño no temas,
el mar solo te llevó de viaje.`
  },
])

const paginaActual = ref(1)
const porPagina = 10
const totalPaginas = computed(() => Math.ceil(poemas.value.length / porPagina))
const poemasVisibles = computed(() => {
  const inicio = (paginaActual.value - 1) * porPagina
  return poemas.value.slice(inicio, inicio + porPagina)
})
const poemaSeleccionado = ref<any>(null)
</script>

<template>
  <div class="p-10 max-w-6xl mx-auto">
    <!-- Cabecera igual que las otras -->
    <div class="flex flex-row justify-between items-center border-2 border-red-900 rounded-full px-6 py-4 shadow-lg mb-6">
      <h1 class="text-xl lg:text-2xl font-bold text-red-700">ESCRITOS</h1>
      <RouterLink to="/" class="bg-red-500 hover:bg-red-900 text-white text-sm font-bold px-4 py-2 rounded-full">
        Volver
      </RouterLink>
    </div>

    <!-- Lista de poemas - solo título -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div
        v-for="poema in poemasVisibles"
        :key="poema.id"
        @click="poemaSeleccionado = poema"
        class="border-2 border-red-900 rounded-3xl p-6 shadow-lg cursor-pointer bg-white hover:scale-[1.02] transition-transform text-center"
      >
        <h3 class="text-xl font-bold text-red-900">{{ poema.titulo }}</h3>
        <p class="text-sm text-gray-500 mt-2">Clic para leer</p>
      </div>
    </div>

    <!-- Paginador  -->
    <div class="flex justify-center items-center gap-2 mt-10">
      <button @click="paginaActual--" :disabled="paginaActual === 1" class="bg-red-500 hover:bg-red-900 disabled:opacity-40 text-white text-sm font-bold px-4 py-2 rounded-full">Anterior</button>
      <button v-for="num in totalPaginas" :key="num" @click="paginaActual = num" :class="paginaActual === num ? 'bg-red-900 text-white' : 'bg-red-500 text-white hover:bg-red-900'" class="text-sm font-bold px-4 py-2 rounded-full">{{ num }}</button>
      <button @click="paginaActual++" :disabled="paginaActual === totalPaginas" class="bg-red-500 hover:bg-red-900 disabled:opacity-40 text-white text-sm font-bold px-4 py-2 rounded-full">Siguiente</button>
    </div>

    <!-- Poema completo -->
    <div v-if="poemaSeleccionado" class="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50" @click="poemaSeleccionado = null">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-red-900" @click.stop>
        <div class="flex justify-between items-start gap-4">
          <h2 class="text-3xl font-bold text-red-900">{{ poemaSeleccionado.titulo }}</h2>
          <button @click="poemaSeleccionado = null" class="bg-red-500 hover:bg-red-900 text-white text-sm font-bold px-4 py-2 rounded-full shrink-0">X Salir</button>
        </div>
        <p class="mt-6 whitespace-pre-line text-lg leading-relaxed">{{ poemaSeleccionado.contenido }}</p>
      </div>
    </div>
  </div>
</template>