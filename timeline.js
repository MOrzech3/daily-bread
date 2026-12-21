/* Bible timeline: the story lessons in the order they happen.
   Each stop: id (the lesson it unlocks from), w (who is on the card), f (figures drawn on the card front),
   p (a small picture in the corner), and v (a short recap that matches the lesson's reading).
   Figure: k skin 0-3, h hair (blk, brn, aub, gry, wht), st hair style (short, long, bald), b beard (0 none, 1 short, 2 long),
   hd head covering (cloth, scarf, crown, helmet, turban), hc covering color, r robe color, s sash color, stripes, child, halo, flame. */
window.TL = (function () {
  const ERAS = [
    {id:'begin',   n:'Beginnings', d:'', c:'#1f6f5c'},
    {id:'anc',     n:'The ancestors', d:'', c:'#9c5414'},
    {id:'exodus',  n:'Out of Egypt', d:'', c:'#b8361b'},
    {id:'land',    n:'Into the land', d:'About 1200–1050 BCE', c:'#9a6400'},
    {id:'kings',   n:'The first kings', d:'About 1050–930 BCE', c:'#2343b0'},
    {id:'proph',   n:'Prophets of a divided kingdom', d:'About 870–587 BCE', c:'#8e2c48'},
    {id:'exile',   n:'Exile in Babylon', d:'587–539 BCE', c:'#6a3399'},
    {id:'return',  n:'Coming home', d:'539–about 430 BCE', c:'#17707f'},
    {id:'jesus',   n:'The life of Jesus', d:'About 6 BCE–30 CE', c:'#d23c22'},
    {id:'church',  n:'The early church', d:'About 30–60 CE', c:'#3352c4'}
  ];
  const RB = '#8a5a35', TAN = '#c9a46a', OLV = '#6f7a3c', BLU = '#3a5fa8', RED = '#a8382a', PUR = '#6a3399', WHT = '#f4efe4', GRN = '#3c7a5a', GLD = '#d9a520';
  const JESUS = {k:1, h:'brn', st:'long', b:1, r:WHT, s:'#c0392b', halo:1};
  const S = [
    // Beginnings
    {id:'gen-1', e:'begin', w:'Creation', creation:1, p:'🌍',
     v:'God speaks, and light shines in the darkness. Over six days God fills the sky, sea and land and makes humankind in God’s own image, then rests on the seventh day and blesses it.'},
    {id:'gen-2', e:'begin', w:'Adam and Eve', p:'🍎', f:[{k:1,h:'brn',st:'short',b:1,r:OLV},{k:2,h:'blk',st:'long',r:'#7b8f3a'}],
     v:'God plants a garden in Eden and gives it to the man and the woman. The serpent persuades them to eat from the one forbidden tree, and they are sent out of the garden, but God still clothes them with care.'},
    {id:'gen-3', e:'begin', w:'Noah', p:'🌈', f:[{k:2,h:'wht',st:'short',b:2,hd:'cloth',hc:'#b98a52',r:RB}],
     v:'Noah builds an ark and brings his family and the animals aboard as the flood rises. A dove returns with an olive leaf, and God sets a rainbow in the clouds as the sign of a promise.'},
    // Ancestors
    {id:'gen-4', e:'anc', w:'Abram', p:'⭐', f:[{k:2,h:'gry',st:'short',b:2,hd:'cloth',hc:'#d8c9a8',r:'#7a4b2a'}],
     v:'God calls Abram to leave home for a new land and promises that all the families of the earth will be blessed through him. Told to count the stars, he believes God.'},
    {id:'gen-5', e:'anc', w:'Joseph', p:'🌾', f:[{k:1,h:'blk',st:'short',b:0,r:'#c0392b',stripes:1}],
     v:'Joseph’s jealous brothers sell him into Egypt, where God is with him. He rises to lead Egypt through famine and forgives his brothers: what they meant for harm, God meant for good.'},
    // Out of Egypt
    {id:'exo-1', e:'exodus', w:'Moses', p:'🔥', f:[{k:2,h:'blk',st:'short',b:2,hd:'cloth',hc:'#a77b4f',r:'#6b4a2e'}],
     v:'Rescued from the Nile as a baby, Moses grows up and becomes a shepherd. At a bush that burns but is not consumed, God sends him to free the Israelites and reveals the name I AM WHO I AM.'},
    {id:'exo-2', e:'exodus', w:'Moses and Aaron', p:'🐑', f:[{k:2,h:'blk',st:'short',b:2,hd:'cloth',hc:'#a77b4f',r:'#6b4a2e'},{k:2,h:'gry',st:'short',b:2,hd:'turban',hc:'#e8e1d0',r:'#4c5ea8'}],
     v:'“Let my people go,” Moses and Aaron tell Pharaoh, and plague after plague strikes Egypt. On the night of the first Passover, the blood of a lamb marks each Israelite door, and at last Pharaoh lets them go.'},
    {id:'exo-3', e:'exodus', w:'Miriam', p:'🎶', f:[{k:2,h:'blk',st:'long',hd:'scarf',hc:'#c46a2e',r:'#2f6f7a'}],
     v:'With Pharaoh’s army behind them, God parts the sea and the Israelites cross on dry ground. On the far shore Miriam takes up her tambourine and leads the women in song.'},
    {id:'exo-4', e:'exodus', w:'Moses at Sinai', p:'tablets', f:[{k:2,h:'gry',st:'short',b:2,hd:'cloth',hc:'#a77b4f',r:'#6b4a2e'}],
     v:'On smoky Mount Sinai, God gives the Ten Commandments. Even after the people make a golden calf, Moses pleads for them and God renews the covenant.'},
    {id:'num-1', e:'exodus', w:'Joshua and Caleb', p:'🍇', f:[{k:1,h:'brn',st:'short',b:1,hd:'cloth',hc:'#7d8f5a',r:'#5a4632'},{k:2,h:'blk',st:'short',b:1,hd:'cloth',hc:'#b5643a',r:'#40536e'}],
     v:'Twelve spies bring back huge grapes from Canaan, but ten of them spread fear. Only Joshua and Caleb urge the people to trust God, and Israel wanders forty years in the wilderness.'},
    {id:'num-2', e:'exodus', w:'Balaam', p:'👼', f:[{k:1,h:'gry',st:'short',b:2,hd:'turban',hc:'#6a3399',r:'#9c5414'}],
     v:'Hired to curse Israel, Balaam is stopped on the road when his donkey sees the angel of the LORD and speaks. In the end he can only bless Israel, again and again.'},
    // Into the land
    {id:'deu-3', e:'land', w:'Rahab', p:'🪢', f:[{k:2,h:'blk',st:'long',hd:'scarf',hc:'#b0302a',r:'#d9a85b'}],
     v:'Rahab hides Joshua’s spies on her roof and helps them escape, and they promise to spare her family. Then the Jordan stops flowing, and Israel crosses into the land on dry ground.'},
    {id:'deu-4', e:'land', w:'Joshua', p:'📯', f:[{k:1,h:'brn',st:'short',b:1,hd:'helmet',hc:'#9a7b3c',r:'#5a6b3a'}],
     v:'Israel marches around Jericho for seven days, the rams’ horns sound, the people shout, and the walls fall. Joshua later calls the tribes to choose: “As for me and my household, we will serve the LORD.”'},
    {id:'jdg-1', e:'land', w:'Deborah', p:'🌴', f:[{k:2,h:'blk',st:'long',hd:'scarf',hc:'#2c7a5a',r:'#d8b25a'}],
     v:'The prophet Deborah judges Israel under a palm tree and calls Barak to lead the army against Sisera. God gives the victory, Jael defeats Sisera, and Deborah and Barak sing.'},
    {id:'jdg-2', e:'land', w:'Gideon', p:'🎺', f:[{k:1,h:'brn',st:'short',b:1,r:'#7d6a3f'}],
     v:'Unsure he is a mighty warrior, Gideon asks for signs with a fleece. God shrinks his army to three hundred, and with trumpets, torches in jars and a shout, they send the Midianites running.'},
    {id:'jdg-3', e:'land', w:'Samson', p:'✂️', f:[{k:2,h:'blk',st:'long',b:1,r:'#8a3b1f'}],
     v:'Samson is dedicated to God from birth, and his uncut hair is the sign of his great strength. Delilah betrays his secret, but in the end he prays and pulls down the Philistines’ temple.'},
    {id:'rut-1', e:'land', w:'Ruth and Naomi', p:'💛', f:[{k:2,h:'gry',st:'long',hd:'scarf',hc:'#5b4a7a',r:'#7a5a3a'},{k:1,h:'brn',st:'long',hd:'scarf',hc:'#c98a3a',r:'#4c7a8a'}],
     v:'After losing her husband and sons in Moab, Naomi heads home to Bethlehem. Ruth refuses to leave her: “Where you go, I will go… your people shall be my people, and your God my God.”'},
    {id:'rut-2', e:'land', w:'Ruth and Boaz', p:'🌾', f:[{k:1,h:'brn',st:'long',hd:'scarf',hc:'#c98a3a',r:'#4c7a8a'},{k:2,h:'brn',st:'short',b:1,hd:'cloth',hc:'#e0d2b0',r:'#6d5a8a'}],
     v:'Ruth gleans grain in Boaz’s field, and he notices her loyalty and kindness. Boaz redeems the family land and marries Ruth, and their son Obed becomes David’s grandfather.'},
    // First kings
    {id:'1sa-1', e:'kings', w:'Samuel', p:'🪔', f:[{k:1,h:'brn',st:'short',child:1,r:'#e8e1d0',s:'#7a5a3a'}],
     v:'Hannah prays for a child, and God gives her Samuel, who grows up serving with Eli. When God calls him in the night, the boy answers, “Speak, for your servant is listening.”'},
    {id:'1sa-2', e:'kings', w:'Young David', p:'🫒', f:[{k:1,h:'aub',st:'short',child:1,r:'#8a7a4a'}],
     v:'Samuel goes to Bethlehem to anoint a new king. God passes over Jesse’s older sons, because “the LORD looks on the heart,” and chooses the youngest, David the shepherd.'},
    {id:'1sa-3', e:'kings', w:'David', p:'🪨', f:[{k:1,h:'aub',st:'short',r:'#8a7a4a',s:'#5a4632'}],
     v:'No soldier dares to face the giant Goliath. Young David refuses Saul’s armor and comes “in the name of the LORD of hosts,” and one stone from his sling brings Goliath down.'},
    {id:'2sa-1', e:'kings', w:'King David', p:'🎶', f:[{k:1,h:'aub',st:'short',b:1,hd:'crown',r:'#6a3399',s:GLD}],
     v:'David brings the ark of the covenant to Jerusalem and dances before the LORD with all his might. God promises him a house, a family of kings whose throne will last forever.'},
    {id:'2sa-2', e:'kings', w:'Nathan', p:'🐑', f:[{k:2,h:'gry',st:'short',b:2,hd:'cloth',hc:'#8a7a6a',r:'#4a4a5a'}],
     v:'After David takes Bathsheba and has Uriah killed, the prophet Nathan tells him a story about a stolen lamb. “You are the man!” Nathan says, and David confesses his sin.'},
    {id:'1ki-1', e:'kings', w:'King Solomon', p:'⚖️', f:[{k:1,h:'blk',st:'short',b:1,hd:'crown',r:'#2343b0',s:GLD}],
     v:'When God offers him anything, young Solomon asks for an understanding mind to govern well. His wisdom shows when two women claim the same baby, and he finds the true mother.'},
    {id:'1ki-2', e:'kings', w:'Solomon’s temple', p:'🏛️', f:[{k:1,h:'blk',st:'short',b:2,hd:'crown',r:'#2343b0',s:GLD}],
     v:'Solomon builds and dedicates the temple in Jerusalem. After he dies, his son answers the people harshly, and the kingdom splits into Israel in the north and Judah in the south.'},
    // Prophets of a divided kingdom
    {id:'1ki-3', e:'proph', w:'Elijah', p:'🔥', f:[{k:2,h:'gry',st:'long',b:2,r:'#5a3a22',s:'#2b211c'}],
     v:'On Mount Carmel, Elijah challenges the prophets of Baal, and fire from the LORD falls on his water-soaked altar. Later, worn out and afraid, he meets God in a sound of sheer silence.'},
    {id:'2ki-1', e:'proph', w:'Elisha', p:'🌪️', f:[{k:1,h:'brn',st:'bald',b:1,r:'#7a5a3a',s:'#3a2a1a'}],
     v:'Elisha will not leave Elijah’s side, and asks for a double share of his spirit. A chariot of fire appears, Elijah goes up in a whirlwind, and Elisha takes up his mantle.'},
    {id:'2ki-2', e:'proph', w:'Naaman', p:'💧', f:[{k:2,h:'blk',st:'short',b:1,hd:'helmet',hc:'#a8a8b0',r:'#8e2c48'}],
     v:'A young servant girl tells the commander Naaman about the prophet in Israel. Elisha tells him to wash seven times in the Jordan, and when he finally does, he is healed.'},
    {id:'jon-1', e:'proph', w:'Jonah', p:'🐟', f:[{k:1,h:'brn',st:'short',b:1,r:'#3a6f8a'}],
     v:'Told to go to Nineveh, Jonah sails the opposite way. In a great storm the sailors throw him overboard, and a large fish swallows him until he prays and is spat onto dry land.'},
    {id:'jon-2', e:'proph', w:'Jonah in Nineveh', p:'🌿', f:[{k:1,h:'brn',st:'short',b:1,r:'#3a6f8a'}],
     v:'This time Jonah goes, and the whole city of Nineveh turns to God and is spared. Jonah sulks, and God uses a withering bush to show how much he cares for the people of Nineveh.'},
    {id:'sng-2', e:'proph', w:'Isaiah', p:'✨', f:[{k:1,h:'blk',st:'short',b:2,hd:'cloth',hc:'#e8e1d0',r:'#2f5f8a'}],
     v:'In the temple Isaiah sees the Lord on a high throne as seraphs sing, “Holy, holy, holy.” A live coal touches his lips, and when God asks whom to send, he answers, “Here am I; send me!”'},
    {id:'jer-1', e:'proph', w:'Jeremiah', p:'🏺', f:[{k:1,h:'brn',st:'short',b:0,r:'#7a4a3a'}],
     v:'God calls young Jeremiah, who protests that he is only a boy, and puts words in his mouth. At the potter’s house God shows that Israel is like clay in the potter’s hand.'},
    {id:'2ki-3', e:'proph', w:'King Josiah', p:'📜', f:[{k:1,h:'blk',st:'short',b:0,hd:'crown',r:'#17707f',s:GLD}],
     v:'Assyria conquers the northern kingdom. In Judah, young King Josiah hears the rediscovered book of the law and renews the covenant, but in 587 BCE Babylon destroys Jerusalem and the people go into exile.'},
    // Exile in Babylon
    {id:'dan-1', e:'exile', w:'Shadrach, Meshach and Abednego', p:'🔥', f:[{k:1,h:'blk',st:'short',r:'#c46a2e'},{k:2,h:'blk',st:'short',r:'#2f6f7a'},{k:1,h:'brn',st:'short',r:'#6a3399'}],
     v:'Three young men refuse to bow to King Nebuchadnezzar’s golden statue and are thrown into a blazing furnace. The king sees four men walking in the fire, and the three come out unharmed.'},
    {id:'ezk-2', e:'exile', w:'Ezekiel', p:'🦴', f:[{k:2,h:'blk',st:'short',b:2,hd:'cloth',hc:'#8a7a6a',r:'#4a5a3a'}],
     v:'In a valley of dry bones, God tells Ezekiel to prophesy. The bones come together, breath fills them, and they stand: a sign that God will bring hopeless Israel home.'},
    {id:'dan-2', e:'exile', w:'Daniel', p:'✋', f:[{k:2,h:'blk',st:'short',b:1,hd:'turban',hc:'#e8e1d0',r:'#6a3399',s:GLD}],
     v:'At King Belshazzar’s feast, a hand writes on the wall. Only Daniel can read it: the king has been weighed and found wanting, and that very night his kingdom falls.'},
    {id:'dan-3', e:'exile', w:'Daniel and the lions', p:'🦁', f:[{k:2,h:'gry',st:'short',b:1,hd:'turban',hc:'#e8e1d0',r:'#6a3399',s:GLD}],
     v:'Daniel keeps praying at his window despite the king’s new law, and he is thrown to the lions. At dawn King Darius finds him unharmed: God shut the lions’ mouths.'},
    // Coming home
    {id:'2ch-2', e:'return', w:'King Cyrus', p:'🏠', f:[{k:1,h:'blk',st:'short',b:2,hd:'turban',hc:'#d9a520',r:'#8e2c48',s:'#e8e1d0'}],
     v:'Babylon has burned the temple and the land lies empty. Then Cyrus of Persia conquers Babylon and announces that God’s people may go home and rebuild.'},
    {id:'ezr-1', e:'return', w:'The returning exiles', p:'🧱', f:[{k:2,h:'gry',st:'short',b:2,hd:'cloth',hc:'#d8c9a8',r:'#5a4632'},{k:1,h:'brn',st:'long',hd:'scarf',hc:'#2f6f7a',r:'#b5643a'}],
     v:'The exiles return and lay the new temple’s foundation, with shouts of joy and tears from those who remember the old one. The temple is finished, and Ezra comes to teach God’s law.'},
    {id:'est-1', e:'return', w:'Queen Esther', p:'⏳', f:[{k:1,h:'blk',st:'long',hd:'crown',r:'#8e2c48',s:GLD}],
     v:'Esther, a Jewish orphan, becomes queen of Persia just as Haman plots to destroy her people. “Perhaps you have come to royal dignity for just such a time as this,” Mordecai tells her.'},
    {id:'est-2', e:'return', w:'Esther’s banquet', p:'🎉', f:[{k:1,h:'blk',st:'long',hd:'crown',r:'#8e2c48',s:GLD}],
     v:'After three days of fasting, Esther goes to the king, who holds out his golden scepter. At her banquet she exposes Haman’s plot, her people are saved, and sorrow turns to the joy of Purim.'},
    {id:'neh-1', e:'return', w:'Nehemiah', p:'🛡️', f:[{k:1,h:'brn',st:'short',b:1,hd:'turban',hc:'#17707f',r:'#9c5414'}],
     v:'Nehemiah, the Persian king’s cupbearer, weeps over Jerusalem’s broken walls and gets leave to rebuild them. Working with tools in one hand and weapons in the other, the people finish in fifty-two days.'},
    {id:'neh-2', e:'return', w:'Ezra', p:'📖', f:[{k:2,h:'wht',st:'short',b:2,hd:'turban',hc:'#e8e1d0',r:'#2f5f8a',s:GLD}],
     v:'Ezra reads God’s law to the people from morning until midday, and they weep as they hear it. “Do not be grieved,” he and Nehemiah say, “for the joy of the LORD is your strength.”'},
    // Jesus
    {id:'luk-1', e:'jesus', w:'Mary', p:'👶', f:[{k:1,h:'brn',st:'long',hd:'scarf',hc:'#3a5fa8',r:'#e8e1d0'}],
     v:'The angel Gabriel tells Mary she will bear a son, and she says yes. In Bethlehem Jesus is born and laid in a manger, and angels announce the good news to shepherds.'},
    {id:'mat-1', e:'jesus', w:'The wise men', p:'🌟', f:[{k:3,h:'blk',st:'short',b:1,hd:'crown',r:'#2f6f7a',s:GLD},{k:1,h:'wht',st:'short',b:2,hd:'crown',r:'#8e2c48',s:GLD},{k:2,h:'blk',st:'short',b:0,hd:'crown',r:'#6a3399',s:GLD}],
     v:'Wise men from the East follow a star to find the child born king of the Jews. They kneel and offer gold, frankincense and myrrh, then go home by another road.'},
    {id:'jhn-1', e:'jesus', w:'Jesus at Cana', p:'🍷', f:[JESUS],
     v:'“The Word became flesh and lived among us.” At a wedding in Cana, Jesus turns six jars of water into the best wine of the feast, the first of his signs.'},
    {id:'jhn-2', e:'jesus', w:'Nicodemus', p:'🌙', f:[{k:2,h:'gry',st:'short',b:2,hd:'turban',hc:'#2a2f4a',r:'#3a3f6a',s:'#c9a46a'}],
     v:'Nicodemus comes to Jesus by night and hears that he must be born from above. Jesus tells him, “For God so loved the world that he gave his only Son.”'},
    {id:'mat-2', e:'jesus', w:'Jesus teaches', p:'⛰️', f:[JESUS],
     v:'On a mountain, Jesus teaches the Beatitudes, calls his followers the salt of the earth and the light of the world, and teaches them the Lord’s Prayer and to love their enemies.'},
    {id:'mrk-1', e:'jesus', w:'Jesus calms the storm', p:'🌊', f:[JESUS],
     v:'A storm nearly swamps the disciples’ boat while Jesus sleeps. He says to the sea, “Peace! Be still!” and the disciples wonder who this is that even the wind and sea obey.'},
    {id:'mrk-2', e:'jesus', w:'Jesus feeds the crowd', p:'🧺', f:[JESUS],
     v:'With just five loaves and two fish, Jesus blesses and breaks the bread for a crowd of five thousand. Everyone eats their fill, and twelve baskets of leftovers remain.'},
    {id:'luk-2', e:'jesus', w:'The good Samaritan', p:'🩹', f:[{k:2,h:'blk',st:'short',b:1,hd:'cloth',hc:'#2f6f7a',r:'#b5643a'}],
     v:'Asked “Who is my neighbor?” Jesus tells of a beaten traveler passed by a priest and a Levite. A Samaritan stops, cares for him, and pays for his recovery. “Go and do likewise.”'},
    {id:'luk-3', e:'jesus', w:'The father and the lost son', p:'💍', f:[{k:2,h:'wht',st:'short',b:2,hd:'cloth',hc:'#e8e1d0',r:'#6a3399'},{k:1,h:'brn',st:'short',b:0,r:'#8a7a5a'}],
     v:'A son wastes his inheritance and comes home hoping to be a hired hand. His father runs to embrace him and throws a feast: “He was lost and has been found.”'},
    {id:'mrk-3', e:'jesus', w:'The women at the tomb', p:'🌅', f:[{k:1,h:'brn',st:'long',hd:'scarf',hc:'#8e2c48',r:'#e8e1d0'},{k:2,h:'blk',st:'long',hd:'scarf',hc:'#3a5fa8',r:'#d9a85b'},{k:1,h:'blk',st:'long',hd:'scarf',hc:'#2c7a5a',r:'#b5643a'}],
     v:'Mary Magdalene and two other women bring spices to Jesus’ tomb and find the stone already rolled away. A young man in white tells them, “He has been raised; he is not here.”'},
    {id:'luk-4', e:'jesus', w:'On the road to Emmaus', p:'🍞', f:[{k:1,h:'brn',st:'short',b:1,hd:'cloth',hc:'#c9a46a',r:'#5a6b3a'},{k:2,h:'blk',st:'short',b:1,r:'#8a3b1f'}],
     v:'Two disciples walk to Emmaus with a stranger who explains the scriptures. When he breaks the bread, they recognize the risen Jesus, and they hurry back to tell the others.'},
    {id:'jhn-4', e:'jesus', w:'Thomas and Peter', p:'🐟', f:[{k:1,h:'blk',st:'short',b:1,r:'#2f6f7a'},{k:2,h:'gry',st:'short',b:1,r:'#9c5414'}],
     v:'Thomas sees the risen Jesus and exclaims, “My Lord and my God!” By the sea, Jesus cooks breakfast and asks Peter three times, “Do you love me?” then tells him, “Feed my sheep.”'},
    {id:'mat-3', e:'jesus', w:'The risen Jesus', p:'🌍', f:[JESUS],
     v:'The women find the tomb empty, and the risen Jesus meets his disciples on a mountain. He sends them to make disciples of all nations: “I am with you always.”'},
    // Early church
    {id:'act-1', e:'church', w:'Peter at Pentecost', p:'🕊️', f:[{k:2,h:'gry',st:'short',b:1,r:'#9c5414',flame:1}],
     v:'At Pentecost the Holy Spirit comes like rushing wind and tongues of fire, and the believers speak in many languages. Peter preaches, and about three thousand are baptized.'},
    {id:'act-2', e:'church', w:'Saul', p:'☀️', f:[{k:1,h:'blk',st:'short',b:1,hd:'cloth',hc:'#2a2f4a',r:'#5a4632'}],
     v:'On the road to Damascus, Saul is blinded by a light from heaven and hears Jesus speak. Ananias lays hands on him, he sees again, and Saul, known as Paul, begins to proclaim Jesus.'},
    {id:'act-3', e:'church', w:'Peter and Cornelius', p:'🤝', f:[{k:2,h:'gry',st:'short',b:1,r:'#9c5414'},{k:0,h:'brn',st:'short',b:0,hd:'helmet',hc:'#a8a8b0',r:'#a8382a'}],
     v:'A vision on a rooftop teaches Peter that God shows no partiality. He visits the Roman centurion Cornelius, and the Holy Spirit falls on the Gentiles listening.'},
    {id:'act-4', e:'church', w:'Paul’s journeys', p:'⛵', f:[{k:1,h:'brn',st:'bald',b:1,r:'#3352c4',s:'#c9a46a'}],
     v:'Paul and Barnabas carry the good news across Cyprus and Asia Minor. Paul preaches from Philippi to Athens, survives a shipwreck, and reaches Rome, still proclaiming God’s kingdom.'}
  ];

  /* ---------- card art ---------- */
  const SKIN = ['#f1c9a5', '#d9a47a', '#b97c52', '#7f5236'];
  const HAIR = {blk:'#2b211c', brn:'#5b3a24', aub:'#8a3b1f', gry:'#9a948c', wht:'#e9e6e1'};
  let uid = 0;
  function figure(o, x, sc) {
    const sk = SKIN[o.k || 0], hr = HAIR[o.h || 'brn'], y = o.child ? 6 : 0;
    const g = [];
    const id = 'tl' + (++uid);
    if (o.halo) g.push(`<circle cx="${x}" cy="${50 + y}" r="27" fill="#f6d77a" opacity=".55"/><circle cx="${x}" cy="${50 + y}" r="27" fill="none" stroke="#d9a520" stroke-width="2"/>`);
    // long hair behind the head (hidden by a scarf)
    if (o.st === 'long' && o.hd !== 'scarf') g.push(`<path d="M${x - 19} ${48 + y}Q${x - 23} ${78 + y} ${x - 15} ${88 + y}L${x + 15} ${88 + y}Q${x + 23} ${78 + y} ${x + 19} ${48 + y}Z" fill="${hr}"/>`);
    if (o.hd === 'scarf') g.push(`<path d="M${x - 21} ${54 + y}Q${x - 24} ${24 + y} ${x} ${23 + y}Q${x + 24} ${24 + y} ${x + 21} ${54 + y}Q${x + 23} ${78 + y} ${x + 30} ${92 + y}L${x - 30} ${92 + y}Q${x - 23} ${78 + y} ${x - 21} ${54 + y}Z" fill="${o.hc}"/>`);
    if (o.hd === 'cloth') g.push(`<path d="M${x - 21} ${54 + y}Q${x - 23} ${26 + y} ${x} ${25 + y}Q${x + 23} ${26 + y} ${x + 21} ${54 + y}L${x + 26} ${88 + y}L${x - 26} ${88 + y}Z" fill="${o.hc}"/>`);
    // robe
    if (o.stripes) {
      const cs = ['#c0392b', '#e3a81b', '#2f6f7a', '#6a3399', '#3c7a5a', '#e5482d'];
      g.push(`<defs><linearGradient id="${id}">${cs.map((c, i) => `<stop offset="${i / cs.length}" stop-color="${c}"/><stop offset="${(i + 1) / cs.length}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`);
    }
    const rf = o.stripes ? `url(#${id})` : o.r;
    g.push(`<path d="M${x - 38} 124C${x - 37} ${100 + y} ${x - 24} ${86 + y} ${x} ${86 + y}C${x + 24} ${86 + y} ${x + 37} ${100 + y} ${x + 38} 124Z" fill="${rf}"/>`);
    g.push(`<path d="M${x - 9} ${86 + y}L${x} ${97 + y}L${x + 9} ${86 + y}Z" fill="${sk}"/>`);
    if (o.s) g.push(`<path d="M${x - 24} ${96 + y}L${x + 30} ${118 + y}" stroke="${o.s}" stroke-width="6" stroke-linecap="round"/>`);
    // neck and head
    g.push(`<rect x="${x - 6}" y="${68 + y}" width="12" height="20" fill="${sk}"/>`);
    g.push(`<ellipse cx="${x}" cy="${52 + y}" rx="17" ry="19" fill="${sk}"/>`);
    // hair on top
    if (o.st === 'short' || o.st === 'long') g.push(`<path d="M${x - 17} ${52 + y}Q${x - 19} ${31 + y} ${x} ${31 + y}Q${x + 19} ${31 + y} ${x + 17} ${52 + y}Q${x + 14} ${40 + y} ${x} ${40 + y}Q${x - 14} ${40 + y} ${x - 17} ${52 + y}Z" fill="${hr}"/>`);
    if (o.st === 'bald') g.push(`<path d="M${x - 17} ${54 + y}Q${x - 18} ${44 + y} ${x - 14} ${42 + y}M${x + 17} ${54 + y}Q${x + 18} ${44 + y} ${x + 14} ${42 + y}" stroke="${hr}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    // beard
    if (o.b === 1) g.push(`<path d="M${x - 16} ${54 + y}Q${x - 15} ${76 + y} ${x} ${78 + y}Q${x + 15} ${76 + y} ${x + 16} ${54 + y}Q${x + 11} ${66 + y} ${x} ${66 + y}Q${x - 11} ${66 + y} ${x - 16} ${54 + y}Z" fill="${hr}"/>`);
    if (o.b === 2) g.push(`<path d="M${x - 16} ${54 + y}Q${x - 16} ${84 + y} ${x} ${96 + y}Q${x + 16} ${84 + y} ${x + 16} ${54 + y}Q${x + 11} ${66 + y} ${x} ${66 + y}Q${x - 11} ${66 + y} ${x - 16} ${54 + y}Z" fill="${hr}"/>`);
    // face
    g.push(`<circle cx="${x - 6}" cy="${53 + y}" r="2.1" fill="#2a1d17"/><circle cx="${x + 6}" cy="${53 + y}" r="2.1" fill="#2a1d17"/>`);
    if (!o.b) g.push(`<circle cx="${x - 10}" cy="${60 + y}" r="3" fill="#e5482d" opacity=".18"/><circle cx="${x + 10}" cy="${60 + y}" r="3" fill="#e5482d" opacity=".18"/>`);
    g.push(`<path d="M${x - 4.5} ${62 + y}Q${x} ${66 + y} ${x + 4.5} ${62 + y}" stroke="${o.b ? '#f3e4d2' : '#7a3a2a'}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
    // head coverings in front
    if (o.hd === 'scarf') g.push(`<path d="M${x - 19} ${50 + y}Q${x - 18} ${29 + y} ${x} ${29 + y}Q${x + 18} ${29 + y} ${x + 19} ${50 + y}Q${x + 13} ${37 + y} ${x} ${37 + y}Q${x - 13} ${37 + y} ${x - 19} ${50 + y}Z" fill="${o.hc}"/>`);
    if (o.hd === 'cloth') g.push(`<path d="M${x - 19} ${49 + y}Q${x - 18} ${30 + y} ${x} ${30 + y}Q${x + 18} ${30 + y} ${x + 19} ${49 + y}Q${x + 13} ${38 + y} ${x} ${38 + y}Q${x - 13} ${38 + y} ${x - 19} ${49 + y}Z" fill="${o.hc}"/><path d="M${x - 19} ${40 + y}Q${x} ${33 + y} ${x + 19} ${40 + y}" stroke="#3a2a1a" stroke-width="3" fill="none" opacity=".7"/>`);
    if (o.hd === 'turban') g.push(`<path d="M${x - 19} ${46 + y}Q${x - 22} ${20 + y} ${x} ${20 + y}Q${x + 22} ${20 + y} ${x + 19} ${46 + y}Q${x} ${38 + y} ${x - 19} ${46 + y}Z" fill="${o.hc}"/><path d="M${x - 17} ${38 + y}Q${x} ${28 + y} ${x + 17} ${36 + y}" stroke="#000" stroke-opacity=".15" stroke-width="3" fill="none"/>`);
    if (o.hd === 'helmet') g.push(`<path d="M${x - 19} ${47 + y}Q${x - 20} ${25 + y} ${x} ${25 + y}Q${x + 20} ${25 + y} ${x + 19} ${47 + y}Z" fill="${o.hc}"/><path d="M${x - 19} ${47 + y}H${x + 19}" stroke="#000" stroke-opacity=".25" stroke-width="3"/><path d="M${x - 12} ${25 + y}Q${x} ${10 + y} ${x + 12} ${25 + y}" stroke="#b8361b" stroke-width="7" fill="none" stroke-linecap="round"/>`);
    if (o.hd === 'crown') g.push(`<path d="M${x - 15} ${38 + y}V${26 + y}L${x - 8} ${32 + y}L${x} ${22 + y}L${x + 8} ${32 + y}L${x + 15} ${26 + y}V${38 + y}Z" fill="#e3a81b" stroke="#a8740f" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${x}" cy="${33 + y}" r="2.4" fill="#c0392b"/>`);
    if (o.flame) g.push(`<path d="M${x} ${8 + y}Q${x + 9} ${18 + y} ${x + 3} ${26 + y}Q${x + 1} ${21 + y} ${x - 3} ${20 + y}Q${x - 6} ${15 + y} ${x} ${8 + y}Z" fill="#e5482d"/><path d="M${x} ${15 + y}Q${x + 4} ${20 + y} ${x + 1} ${25 + y}Q${x - 3} ${21 + y} ${x} ${15 + y}Z" fill="#f6d77a"/>`);
    const s = (o.child ? .88 : 1) * sc;
    return `<g transform="translate(${x} 124) scale(${s}) translate(${-x} -124)">${g.join('')}</g>`;
  }
  function creation() {
    return `<rect width="120" height="120" fill="#13204a"/>
      <circle cx="22" cy="22" r="1.6" fill="#fff"/><circle cx="96" cy="16" r="1.2" fill="#fff"/><circle cx="78" cy="34" r="1.4" fill="#fff"/><circle cx="14" cy="58" r="1.1" fill="#fff"/><circle cx="104" cy="54" r="1.6" fill="#fff"/><circle cx="40" cy="12" r="1" fill="#fff"/>
      <circle cx="40" cy="38" r="15" fill="#f6c84c"/><circle cx="40" cy="38" r="21" fill="#f6c84c" opacity=".25"/>
      <circle cx="68" cy="84" r="34" fill="#2f78c4"/><path d="M44 70q10-8 20-2t14 10-4 14-16-2-14-20zM78 96q8-6 16 0t4 14-12 2-8-16z" fill="#3c9a5a"/>
      <circle cx="68" cy="84" r="34" fill="none" stroke="#9ad0ff" stroke-width="2" opacity=".6"/>`;
  }
  function prop(p, c) {
    const inner = p === 'tablets'
      ? `<path d="M88 107V93a5 5 0 0110 0v14zM99 107V93a5 5 0 0110 0v14z" fill="#c9c2b4" stroke="#7a7468" stroke-width="1.2"/><path d="M90.5 97h5M90.5 101h5M101.5 97h5M101.5 101h5" stroke="#7a7468" stroke-width="1.2"/>`
      : `<text x="98.5" y="99" dy=".35em" text-anchor="middle" font-size="17">${p}</text>`;
    return `<circle cx="98.5" cy="99" r="16" fill="#fff" stroke="${c}" stroke-width="2.5"/>${inner}`;
  }
  function art(st, color, label) {
    let body;
    if (st.creation) body = creation();
    else {
      const f = st.f, n = f.length;
      const xs = n === 1 ? [[60, 1]] : n === 2 ? [[40, .84], [80, .84]] : [[30, .7], [90, .7], [60, .76]];
      body = `<rect width="120" height="120" fill="${color}" opacity=".16"/><circle cx="60" cy="140" r="70" fill="${color}" opacity=".14"/>` + f.map((o, i) => figure(o, xs[i][0], xs[i][1])).join('');
    }
    return `<svg viewBox="0 0 120 120" role="img" aria-label="${label}">${body}${prop(st.p, color)}</svg>`;
  }

  return {ERAS, STOPS:S, art};
})();
