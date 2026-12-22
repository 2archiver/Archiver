/* ============================================================================
   ARCHIVER — knowledge base v3.5

   A grounded, offline corpus. Real content, honest sourcing, no generation.

   Every card is a claim about the world. Rules this file follows:
     · Dates, numbers and names are stated only where they are well established.
     · Claims about living people are attributed and framed as allegation where
       they are allegations. A charge is not a conviction.
     · Contested history (e.g. Holocaust denial) is not presented as a "side".
       The card states what happened and notes that denial is a fringe position,
       because that is the accurate description, not because of a preference.
     · Cards carry a `src` where a reader would reasonably want to check.

   Consumed by archiver-engine.js. Loaded before it.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------- */
  /* SECOND WORLD WAR                                                        */
  /* ---------------------------------------------------------------------- */

  const WW2 = [
    {
      id: 'ww2-overview',
      q: ['what was world war 2', 'what was world war ii', 'what was ww2', 'tell me about world war 2',
          'world war 2', 'world war ii', 'ww2', 'wwii', 'second world war', 'overview of ww2',
          'summarise world war 2', 'summary of world war 2'],
      a: 'The Second World War (1939–1945) was the largest conflict in history, fought between the Axis — Germany, Italy and Japan — and the Allies, chiefly Britain, the Soviet Union, the United States and China. It killed an estimated 70–85 million people, around 3% of the world\'s population, most of them civilians. It ended with the defeat of Germany in May 1945 and Japan in September 1945, and produced the United Nations, the Cold War and the nuclear age.',
      tags: ['ww2', 'overview']
    },
    {
      id: 'ww2-start',
      q: ['when did world war 2 start', 'when did ww2 start', 'when did world war ii begin', 'what started world war 2',
          'start of world war 2', 'how did world war 2 start', 'when did ww2 begin', 'what year did ww2 start'],
      a: 'Germany invaded Poland on 1 September 1939. Britain and France declared war on Germany two days later, on 3 September. The war in Asia had effectively begun earlier, with the Japanese invasion of Manchuria in 1931 and full-scale war with China from July 1937.',
      tags: ['ww2', 'dates']
    },
    {
      id: 'ww2-end',
      q: ['when did world war 2 end', 'when did world war ii end', 'when did ww2 end', 'what year did ww2 end',
          'what year did world war two end', 'when did world war two end', 'end of world war 2', 'when did ww2 finish',
          've day', 'vj day', 'when was ve day', 'when was vj day'],
      a: '1945, in two stages. Germany surrendered on 8 May 1945 — VE Day, Victory in Europe. Japan announced its surrender on 15 August 1945 and signed the formal instrument of surrender aboard USS Missouri in Tokyo Bay on 2 September 1945 — VJ Day. The Pacific war ended after the atomic bombings of Hiroshima and Nagasaki.',
      tags: ['ww2', 'dates']
    },
    {
      id: 'ww2-causes',
      q: ['what caused world war 2', 'causes of ww2', 'why did world war 2 happen', 'why did ww2 start',
          'what led to world war 2', 'causes of world war ii', 'why did world war two happen'],
      a: 'The main causes: resentment over the Treaty of Versailles (1919), the global Depression after 1929, the rise of fascism in Germany and Italy, Japanese expansionism in Asia, the weak response of the League of Nations, and the appeasement policy that let Hitler take Austria and Czechoslovakia without a fight. The immediate trigger was the invasion of Poland.',
      tags: ['ww2', 'causes']
    },
    {
      id: 'ww2-versailles',
      q: ['what was the treaty of versailles', 'treaty of versailles', 'what did the treaty of versailles do'],
      a: 'The 1919 peace treaty that ended World War I. It forced Germany to accept blame for the war, pay reparations, cede territory and limit its military. Many historians see its harsh terms, and the grievance they created, as a major contributor to the rise of Hitler and to World War II.',
      tags: ['ww2', 'causes']
    },
    {
      id: 'ww2-appeasement',
      q: ['what was appeasement', 'appeasement', 'what was the munich agreement', 'munich agreement',
          'what was the munich conference'],
      a: 'Appeasement was the 1930s British and French policy of conceding to Hitler\'s demands to avoid war. Its clearest moment was the Munich Agreement of September 1938, when Britain, France and Italy allowed Germany to annex the Sudetenland from Czechoslovakia. Hitler promised it was his last territorial demand, then took the rest of Czechoslovakia in March 1939 and invaded Poland that September.',
      tags: ['ww2', 'causes']
    },
    {
      id: 'ww2-blitzkrieg',
      q: ['what was blitzkrieg', 'blitzkrieg', 'what is blitzkrieg', 'lightning war'],
      a: 'German for "lightning war": a combined-arms method using fast-moving tanks, motorised infantry and close air support to break through a narrow front and drive deep behind enemy lines rather than fight a slow war of attrition. It broke France in six weeks in 1940.',
      tags: ['ww2', 'tactics']
    },
    {
      id: 'ww2-barbarossa',
      q: ['what was operation barbarossa', 'operation barbarossa', 'when did germany invade the soviet union',
          'german invasion of russia', 'when did germany invade russia'],
      a: 'The German invasion of the Soviet Union, launched on 22 June 1941, and the largest land invasion in history — around 3.8 million Axis troops along a 2,900 km front. It failed to take Moscow before winter. It became the deadliest theatre of the war, and the Soviet Union bore the heaviest losses of any country: roughly 27 million dead.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-stalingrad',
      q: ['what was the battle of stalingrad', 'battle of stalingrad', 'stalingrad', 'why was stalingrad a turning point',
          'when was the battle of stalingrad'],
      a: 'Fought August 1942 to 2 February 1943, the battle for the city of Stalingrad (now Volgograd) was the turning point of the war in Europe. The German 6th Army was encircled by a Soviet counter-offensive (Operation Uranus) and destroyed; around 800,000 Axis casualties. The German army never recovered the initiative on the Eastern Front.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-kursk',
      q: ['what was the battle of kursk', 'battle of kursk', 'kursk', 'largest tank battle'],
      a: 'July–August 1943, near Kursk in the Soviet Union. The largest tank engagement in history and the last major German offensive in the East. The Red Army absorbed the attack and then counter-attacked, after which Germany was in permanent retreat.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-dday',
      q: ['what was d-day', 'd day', 'what was dday', 'when was d-day', 'normandy landings',
          'what happened on 6 june 1944', 'operation overlord', 'when was the normandy landings'],
      a: 'D-Day, 6 June 1944, was the Allied amphibious invasion of Normandy in German-occupied France — Operation Overlord, and the largest seaborne invasion in history. Around 156,000 Allied troops landed on five beaches on the first day. It opened the long-awaited western front and led to the liberation of Paris on 25 August 1944.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-britain',
      q: ['what was the battle of britain', 'battle of britain', 'the blitz', 'what was the blitz'],
      a: 'The Battle of Britain (July–October 1940) was the air campaign in which the RAF defeated the Luftwaffe\'s attempt to win air superiority over southern England, forcing Hitler to abandon plans to invade. It was the first major defeat of the war for Germany. The Blitz was the subsequent German bombing campaign against British cities from September 1940 to May 1941, which killed around 43,000 civilians.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-pearl-harbor',
      q: ['what was pearl harbor', 'pearl harbor', 'when was pearl harbor', 'why did the us enter ww2',
          'when did america enter world war 2', 'when did the us join ww2'],
      a: 'The Japanese surprise attack on the US Pacific Fleet at Pearl Harbor, Hawaii, on 7 December 1941. It killed about 2,400 Americans and destroyed or damaged 19 ships. The United States declared war on Japan the next day; Germany and Italy declared war on the US on 11 December. It brought the US into the war on both fronts.',
      tags: ['ww2', 'battles', 'dates']
    },
    {
      id: 'ww2-midway',
      q: ['what was the battle of midway', 'battle of midway', 'midway'],
      a: 'June 1942, a naval battle near Midway Atoll in the Pacific. The US Navy broke Japanese naval codes and sank four Japanese aircraft carriers for the loss of one. It was the turning point of the Pacific war and ended Japanese offensive expansion.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-el-alamein',
      q: ['what was the battle of el alamein', 'el alamein', 'second battle of el alamein', 'north africa campaign'],
      a: 'October–November 1942 in Egypt. The British Eighth Army under Bernard Montgomery defeated Erwin Rommel\'s Afrika Korps, ending the Axis threat to the Suez Canal and beginning the Axis retreat across North Africa. Together with Stalingrad and Midway, 1942–43 marks the shift of the war against the Axis.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-bulge',
      q: ['what was the battle of the bulge', 'battle of the bulge', 'ardennes offensive'],
      a: 'December 1944 – January 1945. Germany\'s last major offensive in the west, an attempt to split the Allied lines through the Ardennes forest in Belgium. It failed after creating a "bulge" in the Allied front, and exhausted Germany\'s remaining armoured reserves.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-hiroshima',
      q: ['what happened at hiroshima', 'hiroshima', 'atomic bomb', 'who dropped the atomic bomb',
          'when was the atomic bomb dropped', 'nagasaki', 'what was the atomic bombing'],
      a: 'The United States dropped an atomic bomb on Hiroshima on 6 August 1945 and a second on Nagasaki on 9 August 1945. Roughly 110,000–210,000 people died, most of them civilians, from the blasts and the effects of radiation. Japan announced its surrender on 15 August. The bombings remain among the most debated decisions in military history — the main arguments being that they avoided a costly invasion of Japan, and that they were unnecessary or disproportionate.',
      tags: ['ww2', 'dates']
    },
    {
      id: 'ww2-hitler-death',
      q: ['how did hitler die', 'when did hitler die', 'hitler death', 'when did hitler kill himself',
          'how did adolf hitler die', 'when did adolf hitler die'],
      a: 'Adolf Hitler died by suicide in his Berlin bunker on 30 April 1945 as Soviet forces advanced through the city. He had become chancellor in 1933 and combined the presidency and chancellorship as Führer in 1934. Germany surrendered in May 1945.',
      tags: ['ww2', 'dates', 'people'],
      entityId: 'hitler', subtopic: 'death',
      src: ['https://encyclopedia.ushmm.org/content/en/article/adolf-hitler',
            'https://encyclopedia.ushmm.org/content/en/article/adolf-hitler-key-dates']
    },
    {
      id: 'ww2-casualties',
      q: ['how many people died in ww2', 'ww2 casualties', 'how many died in world war 2',
          'how many people died in world war 2', 'deaths in ww2', 'how many people died in wwii'],
      a: 'An estimated 70–85 million people, about 3% of the world population — making it the deadliest conflict in history. Roughly 50–56 million were military deaths and the rest civilian. The Soviet Union lost around 27 million, China around 15–20 million, and Poland around 6 million (about 17% of its population, the highest proportion of any nation).',
      tags: ['ww2', 'casualties']
    },
    {
      id: 'ww2-holocaust',
      q: ['what was the holocaust', 'the holocaust', 'what was the shoah', 'holocaust', 'what happened in the holocaust'],
      a: 'The state-organised persecution and murder of six million European Jews by Nazi Germany and its collaborators between 1941 and 1945 — around two thirds of Europe\'s Jewish population. Victims also included Roma and Sinti, disabled people, Slavs, political prisoners, gay men, and Jehovah\'s Witnesses. Victims were shot in mass executions in Eastern Europe, killed in gas vans, and murdered in camps including Auschwitz-Birkenau, Treblinka, Sobibor, Bełżec and Chełmno. Auschwitz-Birkenau alone killed about 1.1 million people.',
      tags: ['ww2', 'holocaust']
    },
    {
      id: 'ww2-wannsee',
      q: ['what was the wannsee conference', 'wannsee conference', 'what was the final solution', 'final solution'],
      a: 'A meeting of senior Nazi officials held in Wannsee, Berlin, on 20 January 1942, to coordinate the logistics of what the regime called the "Final Solution to the Jewish Question" — the systematic murder of Europe\'s Jews. It marks the shift from mass shootings to an organised, industrial extermination programme.',
      tags: ['ww2', 'holocaust']
    },
    {
      id: 'ww2-holocaust-denial',
      q: ['did the holocaust happen', 'what is holocaust denial', 'is the holocaust real', 'holocaust denial',
          'was the holocaust real', 'is the holocaust exaggerated'],
      a: 'Yes, the Holocaust happened. It is documented by German bureaucratic records, photographs, camp infrastructure, survivor testimony, and the confessions of perpetrators at the Nuremberg trials — corroborated by every relevant academic body and by Germany itself, where denying it is a criminal offence. "Holocaust denial" is a fringe political movement, not a historical school: courts have called it a lie rather than a point of view. Claims that the death toll is exaggerated, that gas chambers did not exist, or that the whole thing was fabricated are false, and they are a form of antisemitism.',
      tags: ['ww2', 'holocaust']
    },
    {
      id: 'ww2-nuremberg',
      q: ['what were the nuremberg trials', 'nuremberg trials', 'nuremberg', 'what happened at nuremberg'],
      a: 'Military tribunals held at Nuremberg, Germany, between November 1945 and October 1946, trying 22 senior Nazi leaders and later organisations and officials. Twelve were sentenced to death, including Hermann Göring (who killed himself before execution). The trials established that individuals — including heads of state — are criminally responsible for war crimes, crimes against humanity and genocide, and that "following orders" is not a defence.',
      tags: ['ww2', 'aftermath']
    },
    {
      id: 'ww2-aftermath',
      q: ['what happened after world war 2', 'aftermath of ww2', 'consequences of world war 2',
          'what did ww2 lead to', 'effects of world war 2'],
      a: 'Europe and Japan were rebuilt; Germany was divided and occupied. The United Nations was founded in October 1945, and the UN Genocide Convention followed in 1948. The Cold War began almost immediately as the wartime alliance split, leading to the Iron Curtain, the Berlin Blockade of 1948–49, NATO in 1949 and eventually the nuclear standoff. Decolonisation accelerated as European empires weakened, and the Marshall Plan from 1948 rebuilt Western Europe with US money.',
      tags: ['ww2', 'aftermath']
    },
    {
      id: 'ww2-allies-axis',
      q: ['who were the allies', 'who were the axis powers', 'allies and axis', 'which countries were in ww2'],
      a: 'The Allies: Britain, the Soviet Union, the United States, China and France, plus Poland, Canada, Australia, India, New Zealand, the Netherlands, Brazil and many others. The Axis: Germany, Italy and Japan, joined by Hungary, Romania and Bulgaria. Italy changed sides in 1943.',
      tags: ['ww2']
    },
    {
      id: 'ww2-leaders',
      q: ['who were the leaders in ww2', 'ww2 leaders', 'who led the allies', 'leaders of world war 2'],
      a: 'Axis: Adolf Hitler (Germany), Benito Mussolini (Italy), Emperor Hirohito and Hideki Tōjō (Japan). Allies: Winston Churchill (Britain), Joseph Stalin (Soviet Union), Franklin D. Roosevelt (US, until April 1945, then Harry S. Truman), Charles de Gaulle (Free France), and Chiang Kai-shek (China).',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-churchill',
      q: ['who was winston churchill', 'winston churchill', 'churchill'],
      a: 'British statesman (1874–1965), Prime Minister from May 1940 to 1945 and again 1951–55. He became prime minister the day Germany invaded France and led Britain through the war, refusing to negotiate with Hitler. Famous for his wartime speeches and the "Blood, toil, tears and sweat" line. He also had a long and controversial imperial record, including the 1943 Bengal famine and his opposition to Indian independence.',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-eisenhower',
      q: ['who was eisenhower', 'dwight eisenhower', 'eisenhower'],
      a: 'Dwight D. Eisenhower (1890–1969), Supreme Commander of the Allied Expeditionary Force in Europe, overseeing D-Day and the campaign in Western Europe. He later became the 34th US President (1953–61), ending the Korean War and warning in his farewell address against the "military-industrial complex".',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-rommel',
      q: ['who was rommel', 'erwin rommel', 'rommel', 'the desert fox'],
      a: 'Erwin Rommel (1891–1944), German field marshal known as the "Desert Fox" for his North African campaign. Respected by Allied commanders. He was implicated in the 20 July 1944 plot against Hitler and was forced to take poison. His reputation as a "clean" or apolitical general is a subject of real historical dispute.',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-soviet-role',
      q: ['who did most of the fighting in ww2', 'soviet union in world war 2', 'russia in ww2',
          'which country lost the most in ww2', 'why was the eastern front important'],
      a: 'The Eastern Front was where the war in Europe was decided. Around 80% of German military deaths occurred fighting the Soviet Union. Soviet losses were roughly 27 million dead. The German army was broken at Stalingrad and Kursk, years before D-Day — which is why historians treat the USSR\'s role in defeating Germany as central, whatever one thinks of the Soviet regime.',
      tags: ['ww2', 'eastern-front']
    },
    {
      id: 'ww2-turning-points',
      q: ['what were the turning points of ww2', 'turning points of world war 2', 'when did the tide turn in ww2'],
      a: 'Late 1942 to mid-1943. In the Pacific, Midway (June 1942) destroyed Japanese naval offensive power. In North Africa, El Alamein (October–November 1942) ended the Axis threat to Egypt. In the East, Stalingrad (ended 2 February 1943) destroyed the German 6th Army, and Kursk (July–August 1943) ended the last German offensive. After 1943 the Axis was retreating on every front.',
      tags: ['ww2', 'turning-points']
    },
    {
      id: 'ww2-dunkirk',
      q: ['what was dunkirk', 'dunkirk evacuation', 'what happened at dunkirk', 'operation dynamo'],
      a: 'The evacuation of around 338,000 Allied soldiers from the beaches of Dunkirk, France, between 26 May and 4 June 1940, using naval vessels and hundreds of civilian boats. It followed the collapse of the Allied defence against the German advance. Churchill warned that "wars are not won by evacuations", but it preserved Britain\'s army to fight on.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-lend-lease',
      q: ['what was lend lease', 'lend lease', 'lend-lease'],
      a: 'A US programme from March 1941 to supply weapons, food and matériel to Britain, the Soviet Union, China and others before and during direct US involvement. It was worth about $50 billion and was central to keeping the Allies supplied — and turned the US into what Roosevelt called the "arsenal of democracy".',
      tags: ['ww2']
    },
    {
      id: 'ww2-enigma',
      q: ['what was enigma', 'enigma machine', 'who broke enigma', 'alan turing enigma', 'bletchley park'],
      a: 'Enigma was the German cipher machine whose codes the Allies broke at Bletchley Park — a breakthrough usually credited principally to Alan Turing and his colleagues. The resulting "Ultra" intelligence is widely credited with shortening the war, particularly in the Battle of the Atlantic. Turing\'s work was classified for decades, and he was prosecuted for homosexuality in 1952 and chemically castrated; he died in 1954.',
      tags: ['ww2', 'codebreaking']
    },
    {
      id: 'ww2-comparison-ww1',
      q: ['difference between ww1 and ww2', 'was ww2 worse than ww1', 'compare ww1 and ww2'],
      a: 'World War I (1914–18) was a war of attrition in Europe with around 17 million dead, mostly soldiers. World War II was larger, far more mobile, global rather than mainly European, and much deadlier for civilians: around 70–85 million dead, with the majority civilian, including the deliberate extermination of civilians in the Holocaust and mass bombing of cities. WWII also ended the multipolar great-power order that WWI left standing.',
      tags: ['ww2', 'ww1']
    },
    {
      id: 'japan-ww2',
      q: ['japan', 'japanese', 'what is japan', 'tell me about japan', 'japan in ww2', 'japan in world war 2', 'empire of japan', 'pacific war japan', 'what did japan do in ww2', 'japanese empire'],
      a: 'Japan was the principal Axis power in Asia during the Second World War. From the invasion of Manchuria in 1931 and full-scale war with China from 1937, to the attack on Pearl Harbor on 7 December 1941, Japan fought across the Pacific until its surrender on 15 August 1945 (formal surrender 2 September aboard USS Missouri) following the atomic bombings of Hiroshima and Nagasaki. Its wartime empire stretched from Korea and Manchuria to much of Southeast Asia and the western Pacific.',
      tags: ['ww2', 'japan']
    },
    {
      id: 'asia-ww2',
      q: ['asians', 'asian', 'asians ww2', 'asians in world war 2', 'what about asians', 'asia in ww2', 'tell me about asians'],
      a: '"Asians" is a very broad term — more than 4 billion people across dozens of countries. In the context of the Second World War, most of Asia was directly involved: China bore the longest war (1937–1945, ~14-20 million dead), Japan fought as the Axis power in the Pacific, and Korea, Southeast Asia, India and the Pacific islands were major theatres and under occupation or colonial rule. If you mean a specific country or group, name it and I will give you the precise history.',
      tags: ['ww2', 'asia']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* CONTEMPORARY FIGURES                                                    */
  /*                                                                         */
  /* Living people: every contested or criminal claim is attributed and       */
  /* framed as allegation. Charges are not convictions.                      */
  /* ---------------------------------------------------------------------- */

  const FIGURES = [
    {
      id: 'fuentes-who',
      q: ['who is nick fuentes', 'nick fuentes', 'nicholas fuentes', 'who is nicholas j fuentes',
          'tell me about nick fuentes'],
      a: 'Nicholas Joseph Fuentes (born 18 August 1998) is an American far-right political streamer and activist. He hosts the nightly show America First, which he launched in 2017, and leads a following who call themselves "Groypers". He rose to prominence as a teenager at the 2017 Unite the Right rally in Charlottesville, Virginia, and withdrew from Boston University shortly afterwards, citing threats. He became a full-time activist from there. The Anti-Defamation League and the Southern Poverty Law Center both classify him as a white nationalist and white supremacist. He describes himself as a Christian nationalist.',
      tags: ['figures', 'politics'], src: ['ADL', 'The Week', 'GPAHE']
    },
    {
      id: 'fuentes-views',
      q: ['what are nick fuentes views', 'what does nick fuentes believe', 'nick fuentes beliefs',
          'why is nick fuentes controversial', 'what has nick fuentes said', 'is nick fuentes a white nationalist',
          'is nick fuentes a nazi'],
      a: 'Fuentes advocates a white nationalist and Christian nationalist politics: opposition to non-white immigration, a "white genocide" conspiracy theory, and the claim that Jewish influence controls US institutions. He has repeatedly praised Hitler. In a March 2023 livestream he said: "I think the Holocaust is exaggerated. I don\'t hate Hitler. I think there\'s a Jewish conspiracy. I believe in race realism." In 2024 he posted "I love Hitler." He has said the Holocaust is used to keep white Americans from being "too white and too proud and too Christian". Both the ADL and SPLC describe his rhetoric as antisemitic and white supremacist.',
      tags: ['figures', 'politics'], src: ['ADL', 'Canary Mission', 'The Week']
    },
    {
      id: 'fuentes-history',
      q: ['nick fuentes charlottesville', 'nick fuentes mar-a-lago', 'nick fuentes trump dinner',
          'nick fuentes january 6', 'nick fuentes banned', 'why was nick fuentes banned',
          'nick fuentes afpac', 'nick fuentes groypers'],
      a: 'Key events. 2017: attends the Unite the Right rally in Charlottesville and leaves Boston University; launches America First on the Right Side Broadcasting Network, which drops him days later. 2019: organises the first "Groyper War", targeting Turning Point USA. 2020–21: founds the America First Foundation and the America First Political Action Conference (AFPAC). 6 January 2021: attends the US Capitol attack. November 2022: dines with Donald Trump and Kanye West at Mar-a-Lago, a meeting that drew condemnation from mainstream Republicans including Mitch McConnell. He has been removed from YouTube, Twitter, TikTok, PayPal, Venmo and Stripe for hate speech violations; X reinstated him in 2024, where he has over a million followers. In October 2025 Tucker Carlson interviewed him at length.',
      tags: ['figures', 'politics'], src: ['ADL', 'GPAHE', 'The Week']
    },
    {
      id: 'clavicular-who',
      q: ['who is clavicular', 'clavicular', 'braden peters', 'who is braden peters', 'clav',
          'tell me about clavicular'],
      a: 'Clavicular is the online name of Braden Eric Peters (born 17 December 2005), an American livestreamer and internet personality. He became widely known in 2025 on Kick and TikTok as the most visible figure in "looksmaxxing" — the pursuit of maximum physical attractiveness, often by extreme means. The name comes from the emphasis the community places on clavicle width. He has described using anabolic steroids, taking methamphetamine as an appetite suppressant, and endorsing "bone smashing" — hitting one\'s own face with a hammer. He has been profiled by The New York Times, interviewed by 60 Minutes and satirised on Saturday Night Live.',
      tags: ['figures', 'internet'], src: ['The Guardian', 'Wikipedia', 'The New York Times']
    },
    {
      id: 'clavicular-controversies',
      q: ['what did clavicular do', 'clavicular controversy', 'clavicular charges', 'clavicular arrested',
          'clavicular overdose', 'clavicular alligator', 'what is clavicular accused of',
          'why is clavicular controversial'],
      a: 'He has attracted a series of controversies, and readers should be careful to distinguish charges, allegations and resolved matters. November 2025: he livestreamed himself injecting his then 17-year-old girlfriend with fat-dissolving peptides. April 2026: he was hospitalised after an overdose during a livestream. March 2026: arrested and charged with battery in an unrelated case. May 2026: sentenced to six months of probation in Florida after pleading no contest to unlawfully discharging a firearm, having shot an alligator on a livestream. September 2026: charged in Massachusetts — with the case filed on 8 September and an arraignment scheduled for 14 October — with one count each of rape, drugging a person for sex, and providing alcohol to a minor, in relation to an incident alleged to have occurred on 23 May 2025 in Cape Cod. He has not been convicted of those charges and is presumed innocent. A separate Florida civil suit filed in April 2026 by Aleksandra Vasilevna Mendoza alleges battery, fraud and sexual misconduct; civil claims are allegations that have not been proven.',
      tags: ['figures', 'internet'], src: ['The Guardian', 'BBC', 'PinkNews', 'USA Today']
    },
    {
      id: 'clavicular-politics',
      q: ['is clavicular political', 'clavicular nick fuentes', 'clavicular andrew tate', 'clavicular politics',
          'clavicular ideology'],
      a: 'His politics are widely described as confused rather than coherent. He has appeared publicly with Andrew Tate and with the white nationalist Nick Fuentes — including being filmed in a nightclub chanting the lyrics of Kanye West\'s "Heil Hitler" alongside them — and his audience overlaps heavily with the manosphere. The Forward listed him among right-wing extremists to watch in 2026, arguing that the subtext of looksmaxxing is white supremacy, while also noting that he had "yet to openly espouse much political ideology". The Guardian has called his rise "disturbing".',
      tags: ['figures', 'internet'], src: ['The Guardian', 'The Forward']
    },
    {
      id: 'looksmaxxing',
      q: ['what is looksmaxxing', 'looksmaxxing', 'what is a looksmaxxer', 'what is hardmaxxing',
          'what is bone smashing', 'is looksmaxxing dangerous'],
      a: 'Looksmaxxing is the practice of maximising one\'s physical attractiveness, and its name comes from incel message boards of the early 2010s. Ranges from ordinary grooming, skincare and weightlifting to "hardmaxxing": steroids, cosmetic surgery, limb lengthening, jaw surgery and "bone smashing" — deliberately striking the face to try to change bone structure. That last one has no medical basis and causes injury. The movement matters mainly because it has become a recruitment route into the manosphere: the premise that attractiveness can be quantified and that people can be ranked by it comes bundled, in much of this content, with hostility to women and racist assumptions about who counts as attractive.',
      tags: ['figures', 'internet']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* THE WEB + CODE (kept from v1, the engine's original focus)              */
  /* ---------------------------------------------------------------------- */

  const TECH = [
    {
      id: 'sse',
      q: ['what is sse', 'what are server sent events', 'server sent events', 'sse'],
      a: 'Server-Sent Events: a one-way stream from a server to a browser over ordinary HTTP. The server keeps the connection open and sends lines starting with `data:`, and a blank line ends each event.'
    },
    {
      id: 'sse-buffer',
      q: ['where should i buffer', 'why does my sse parser drop the last chunk', 'parser drops last chunk when the server closes',
          'carry buffer', 'buffer a split frame'],
      a: 'Buffer at the decoder, not the transport. Keep a carry buffer, emit only complete frames (split on a blank line), and drain whatever is left when the reader closes.'
    },
    {
      id: 'ttfb',
      q: ['what is ttfb', 'time to first byte', 'what does ttfb stand for'],
      a: 'Time to first byte: how long a browser waits between sending a request and receiving the first byte of the response. It covers network latency plus server processing time.'
    },
    {
      id: 'db-index',
      q: ['what is a database index', 'what is an index', 'database index', 'what is indexing in a database', 'what is an sql index'],
      a: 'A structure the database keeps so it can find rows without scanning the whole table, much like the index of a book. It speeds up reads and slows writes a little.'
    },
    {
      id: 'api',
      q: ['what is an api', 'api', 'what is a rest api'],
      a: 'An API (application programming interface) is a defined way for one program to ask another for something. A REST API does it over HTTP using URLs and methods like GET and POST.'
    },
    { id: 'json', q: ['what is json', 'json'], a: 'A plain-text format for structured data: objects, arrays, strings, numbers, true, false and null.' },
    { id: 'html', q: ['what is html', 'html'], a: 'HyperText Markup Language: the structure of a web page, with its headings, paragraphs, links and images.' },
    { id: 'css', q: ['what is css', 'css'], a: 'Cascading Style Sheets: the rules that control how HTML looks, including colour, spacing, layout and fonts.' },
    { id: 'javascript', q: ['what is javascript', 'what is js', 'javascript'], a: 'The programming language browsers run to make pages interactive. It also runs on servers through Node.js.' },
    { id: 'typescript', q: ['what is typescript', 'what is ts', 'typescript'], a: 'JavaScript plus static types. It compiles to plain JavaScript, and the compiler catches type mistakes before the code runs.' },
    { id: 'http', q: ['what is http', 'http'], a: 'HyperText Transfer Protocol: the request-and-response language browsers and servers use to exchange pages and data.' },
    { id: 'dns', q: ['what is dns', 'dns'], a: 'The Domain Name System. It turns names like example.com into the IP addresses computers connect to.' },
    { id: 'cache', q: ['what is a cache', 'what is caching', 'cache'], a: 'A stored copy of something already fetched or computed, so the next request is faster.' },
    { id: 'git', q: ['what is git', 'git'], a: 'A version control system. It records changes to your files as commits, so you can go back, branch and merge.' },
    { id: 'bug', q: ['what is a bug', 'what is a software bug', 'what is debugging'], a: 'A mistake in code that makes a program behave wrongly. Debugging is finding and fixing them.' },
    { id: 'rate-limit', q: ['what is a rate limiter', 'what is rate limiting', 'rate limiter', 'rate limit'], a: 'A rule that caps how many requests a client can make in a time window, such as 60 per minute, to protect a service from overload or abuse.' },
    { id: 'buffer', q: ['what is a buffer', 'what is a carry buffer', 'buffer'], a: 'A temporary holding area for data. A carry buffer holds the unfinished tail of one read until the next read completes it.' },
    {
      id: 'llm',
      q: ['what is an llm', 'what is a large language model', 'large language model', 'llm',
          'what is webllm', 'what is webgpu', 'how do you run an llm in a browser',
          'can an llm run in a browser', 'what is a transformer', 'how do llms work'],
      a: 'A large language model is a neural network trained on enormous amounts of text to predict the next token. Its knowledge comes entirely from that pretraining, which is why you cannot "add" knowledge to one by editing code — you either train it, fine-tune it, or give it text to read at inference time (retrieval). Retrieval — giving the model relevant text at query time — is how Arkven stays grounded without retraining.',
      tags: ['tech', 'llm']
    }
  ];
  const GENERAL = [
    {
      id: 'llm-limits',
      q: ['why does the model hallucinate', 'what is hallucination', 'why do llms make things up',
          'why does ai lie', 'what is a hallucination in ai'],
      a: 'A language model generates the most plausible continuation of text, not the most verified one. It has no built-in check on whether what it says is true, so confident-sounding fabrication is a natural failure mode rather than a bug. It is worst for exact quotes, numbers, citations, and obscure people — precisely the places where fluency and accuracy diverge. The practical fix is grounding: retrieve real text and make the model answer from that.',
      tags: ['llm']
    }
  ];

  const WORDS = [
    { id: 'word-irony', q: ['what does irony mean', 'what is irony', 'define irony', 'irony definition', 'irony meaning'], a: 'saying the opposite of what is meant, or an outcome opposite to expectation. Verbal irony is sarcasm\'s close cousin; situational irony is when reality undercuts intent.', tags: ['language', 'meaning'] },
    { id: 'word-sarcasm', q: ['what does sarcasm mean', 'what is sarcasm', 'define sarcasm', 'sarcasm meaning'], a: 'a form of verbal irony intended to mock or convey contempt — saying something but meaning the opposite, often with a cutting tone.', tags: ['language'] },
    { id: 'word-metaphor', q: ['what is a metaphor', 'define metaphor', 'metaphor meaning', 'what does metaphor mean'], a: 'a direct comparison without \'like\' or \'as\' — \'time is a thief\' means time acts like a thief, not that it is one.', tags: ['language'] },
    { id: 'word-simile', q: ['what is a simile', 'define simile', 'simile vs metaphor', 'what does simile mean'], a: 'a comparison using \'like\' or \'as\' — \'brave as a lion\' — unlike a metaphor which states the comparison directly.', tags: ['language'] },
    { id: 'word-hyperbole', q: ['what is hyperbole', 'define hyperbole', 'hyperbole meaning'], a: 'deliberate exaggeration for effect — \'I\'ve told you a million times\' — not meant literally.', tags: ['language'] },
    { id: 'word-oxymoron', q: ['what is an oxymoron', 'define oxymoron', 'oxymoron meaning'], a: 'two contradictory terms together for effect — \'deafening silence\', \'open secret\'.', tags: ['language'] },
    { id: 'word-paradox', q: ['what is a paradox', 'define paradox', 'paradox meaning'], a: 'a statement that seems self-contradictory but may reveal a truth — \'less is more\' or \'this statement is false\'.', tags: ['language'] },
    { id: 'word-euphemism', q: ['what is a euphemism', 'define euphemism', 'euphemism meaning'], a: 'a milder word substituted for a harsh one — \'passed away\' for \'died\', \'let go\' for \'fired\'.', tags: ['language'] },
    { id: 'word-idiom', q: ['what is an idiom', 'define idiom', 'idiom meaning'], a: 'a phrase whose meaning isn\'t literal from the words — \'piece of cake\' means easy, not dessert.', tags: ['language'] },
    { id: 'word-allegory', q: ['what is allegory', 'define allegory', 'allegory meaning'], a: 'a story where characters and events stand for abstract ideas — Orwell\'s Animal Farm is an allegory for politics.', tags: ['language'] },
    { id: 'word-alliteration', q: ['what is alliteration', 'define alliteration', 'alliteration meaning'], a: 'repetition of the same initial sound — \'Peter Piper picked\'.', tags: ['language'] },
    { id: 'word-onomatopoeia', q: ['what is onomatopoeia', 'define onomatopoeia', 'onomatopoeia meaning'], a: 'a word that sounds like what it describes — buzz, hiss, clang.', tags: ['language'] },
    { id: 'word-empathetic', q: ['what does empathy mean', 'what is empathy', 'define empathy', 'empathy vs sympathy'], a: 'the ability to feel and understand what another person is experiencing from their perspective. Empathy is feeling with someone; sympathy is feeling for them.', tags: ['meaning', 'psychology'] },
    { id: 'word-sympathy', q: ['what does sympathy mean', 'what is sympathy', 'define sympathy'], a: 'feelings of pity or sorrow for someone else\'s misfortune — caring about their pain rather than sharing it as empathy does.', tags: ['meaning'] },
    { id: 'word-apathy', q: ['what does apathy mean', 'what is apathy', 'define apathy'], a: 'lack of interest, enthusiasm or concern — not caring. The opposite of engagement.', tags: ['meaning'] },
    { id: 'word-altruism', q: ['what is altruism', 'define altruism', 'altruism meaning'], a: 'selfless concern for the wellbeing of others, acting to help even at cost to oneself.', tags: ['meaning'] },
    { id: 'word-cynical', q: ['what does cynical mean', 'what is cynical', 'define cynical', 'cynical meaning'], a: 'believing people act only from self-interest; distrustful of motives. A cynic expects the worst of people.', tags: ['meaning'] },
    { id: 'word-stoic', q: ['what does stoic mean', 'what is stoic', 'define stoic', 'stoicism meaning'], a: 'enduring hardship without showing emotion; from Stoicism, the philosophy that virtue and self-control are the path to calm.', tags: ['meaning'] },
    { id: 'word-skeptical', q: ['what does skeptical mean', 'what is skeptical', 'define skeptical', 'sceptical meaning'], a: 'not easily convinced; having doubts that require evidence. In science, skepticism is a disciplined habit, not closed-mindedness.', tags: ['meaning'] },
    { id: 'word-naive', q: ['what does naive mean', 'what is naive', 'define naive'], a: 'showing lack of experience or judgement; innocent or overly trusting, often underestimating complexity.', tags: ['meaning'] },
    { id: 'word-pragmatic', q: ['what does pragmatic mean', 'what is pragmatic', 'define pragmatic'], a: 'dealing with things sensibly and realistically, based on practical results rather than theory.', tags: ['meaning'] },
    { id: 'word-dogmatic', q: ['what does dogmatic mean', 'what is dogmatic', 'define dogmatic'], a: 'asserting opinions as if they were facts, without openness to other views; rigidly doctrinal.', tags: ['meaning'] },
    { id: 'word-empirical', q: ['what does empirical mean', 'what is empirical', 'define empirical'], a: 'based on observation or experiment rather than theory — empirical evidence is what you can measure.', tags: ['meaning'] },
    { id: 'word-ephemeral', q: ['what does ephemeral mean', 'what is ephemeral', 'define ephemeral'], a: 'lasting for a very short time — fleeting, transient, like a mayfly or a trend.', tags: ['meaning'] },
    { id: 'word-ubiquitous', q: ['what does ubiquitous mean', 'what is ubiquitous', 'define ubiquitous'], a: 'present everywhere at once — \'mobile phones are ubiquitous\' means you see them everywhere.', tags: ['meaning'] },
    { id: 'word-serendipity', q: ['what does serendipity mean', 'what is serendipity', 'define serendipity'], a: 'finding something good by accident while looking for something else — happy chance.', tags: ['meaning'] },
    { id: 'word-nostalgia', q: ['what does nostalgia mean', 'what is nostalgia', 'define nostalgia'], a: 'a sentimental longing for the past, often idealised.', tags: ['meaning'] },
    { id: 'word-melancholy', q: ['what does melancholy mean', 'what is melancholy', 'define melancholy'], a: 'a deep, persistent sadness; pensive and gloomy, not just momentary unhappiness.', tags: ['meaning'] },
    { id: 'word-euphoria', q: ['what does euphoria mean', 'what is euphoria', 'define euphoria'], a: 'intense happiness or excitement, often disproportionate to its cause.', tags: ['meaning'] },
    { id: 'word-ambiguous', q: ['what does ambiguous mean', 'what is ambiguous', 'define ambiguous', 'ambiguous vs ambivalent'], a: 'open to more than one interpretation; unclear. Ambiguous is about meaning, ambivalent is about mixed feelings.', tags: ['meaning'] },
    { id: 'word-ambivalent', q: ['what does ambivalent mean', 'what is ambivalent', 'define ambivalent'], a: 'having mixed or contradictory feelings about something — both for and against.', tags: ['meaning'] },
    { id: 'word-arbitrary', q: ['what does arbitrary mean', 'what is arbitrary', 'define arbitrary'], a: 'based on random choice or personal whim rather than reason or system.', tags: ['meaning'] },
    { id: 'word-succinct', q: ['what does succinct mean', 'what is succinct', 'define succinct'], a: 'brief and clearly expressed — saying much in few words.', tags: ['meaning'] },
    { id: 'word-verbose', q: ['what does verbose mean', 'what is verbose', 'define verbose'], a: 'using more words than needed; wordy. The opposite of succinct.', tags: ['meaning'] },
    { id: 'word-laconic', q: ['what does laconic mean', 'what is laconic', 'define laconic'], a: 'using very few words — brief to the point of seeming rude or mysterious. From Sparta\'s Laconia.', tags: ['meaning'] },
    { id: 'word-eloquent', q: ['what does eloquent mean', 'what is eloquent', 'define eloquent'], a: 'fluent and persuasive in speaking or writing; expressing ideas clearly and powerfully.', tags: ['meaning'] },
    { id: 'word-taciturn', q: ['what does taciturn mean', 'what is taciturn', 'define taciturn'], a: 'reserved, saying little; habitually quiet.', tags: ['meaning'] },
    { id: 'word-loquacious', q: ['what does loquacious mean', 'what is loquacious', 'define loquacious'], a: 'very talkative; fond of talking at length.', tags: ['meaning'] },
    { id: 'word-gregarious', q: ['what does gregarious mean', 'what is gregarious', 'define gregarious'], a: 'fond of company; sociable, enjoying being with others.', tags: ['meaning'] },
    { id: 'word-introvert', q: ['what is an introvert', 'define introvert', 'introvert meaning'], a: 'someone who recharges by being alone and finds social interaction draining, not necessarily shy.', tags: ['meaning'] },
    { id: 'word-extrovert', q: ['what is an extrovert', 'define extrovert', 'extrovert meaning'], a: 'someone who gains energy from being with others; outgoing and socially engaged. Also spelled extravert.', tags: ['meaning'] },
    { id: 'word-aesthetic', q: ['what does aesthetic mean', 'what is aesthetic', 'define aesthetic'], a: 'concerned with beauty or appreciation of it; an aesthetic judgement is about how something looks or feels, not just how it works.', tags: ['meaning'] },
    { id: 'word-juxtaposition', q: ['what is juxtaposition', 'define juxtaposition', 'juxtaposition meaning'], a: 'placing two things side by side to highlight contrast — \'rich slum\' as a juxtaposition.', tags: ['language'] },
    { id: 'word-plethora', q: ['what does plethora mean', 'what is plethora', 'define plethora'], a: 'an excess or overabundance — \'a plethora of options\' means more than needed.', tags: ['meaning'] },
    { id: 'word-cliché', q: ['what is a cliche', 'what is cliché', 'define cliche', 'cliche meaning'], a: 'a phrase or idea overused to the point of losing impact — \'at the end of the day\'.', tags: ['language'] },
    { id: 'word-colloquial', q: ['what does colloquial mean', 'what is colloquial', 'define colloquial'], a: 'informal language used in everyday speech rather than formal writing.', tags: ['language'] },
    { id: 'word-vernacular', q: ['what is vernacular', 'define vernacular', 'vernacular meaning'], a: 'the everyday language spoken by ordinary people in a place, as opposed to a formal or literary language.', tags: ['language'] },
    { id: 'word-jargon', q: ['what is jargon', 'define jargon', 'jargon meaning'], a: 'specialised vocabulary used by a particular group or profession — often obscure to outsiders.', tags: ['language'] },
    { id: 'word-proverb', q: ['what is a proverb', 'define proverb', 'proverb meaning'], a: 'a short traditional saying that expresses a general truth — \'a stitch in time saves nine\'.', tags: ['language'] },
    { id: 'word-anecdote', q: ['what is an anecdote', 'define anecdote', 'anecdote meaning'], a: 'a short personal story illustrating a point, not systematic evidence.', tags: ['language'] },
    { id: 'word-epitome', q: ['what does epitome mean', 'what is epitome', 'define epitome'], a: 'a perfect example of a type — \'she is the epitome of elegance\' means she embodies it.', tags: ['meaning'] },
    { id: 'word-antipathy', q: ['what does antipathy mean', 'what is antipathy', 'define antipathy'], a: 'deep dislike or hostility; the opposite of sympathy.', tags: ['meaning'] },
    { id: 'word-ethos', q: ['what is ethos', 'define ethos', 'ethos meaning'], a: 'the character or values that guide a person or institution; in rhetoric, appeal to credibility.', tags: ['meaning'] },
    { id: 'word-pathos', q: ['what is pathos', 'define pathos', 'pathos meaning'], a: 'appeal to emotion in rhetoric; also a quality that evokes pity or sadness.', tags: ['meaning'] },
    { id: 'word-logos', q: ['what is logos', 'define logos', 'logos meaning'], a: 'appeal to logic and reason in rhetoric; from Greek for word or reason.', tags: ['meaning'] },
    { id: 'word-literal', q: ['what does literal mean', 'what is literal', 'define literal', 'literal vs figurative'], a: 'taking words in their exact sense without exaggeration — \'literally\' means actually, not figuratively.', tags: ['language'] },
    { id: 'word-figurative', q: ['what does figurative mean', 'what is figurative', 'define figurative'], a: 'using words not literally but for effect — metaphors and similes are figurative.', tags: ['language'] },
    { id: 'word-analogy', q: ['what is an analogy', 'define analogy', 'analogy meaning'], a: 'a comparison that explains one thing by likening it to another — \'the heart is like a pump\'.', tags: ['language'] },
    { id: 'word-ironic', q: ['what does ironic mean', 'what is ironic', 'define ironic'], a: 'happening in the opposite way to what is expected, often wryly so — distinct from merely coincidental.', tags: ['language'] },
    { id: 'word-ubiquity', q: ['what does ubiquity mean', 'what is ubiquity', 'define ubiquity'], a: 'the state of being everywhere; see ubiquitous.', tags: ['meaning'] },
    { id: 'word-pragmatism', q: ['what is pragmatism', 'define pragmatism'], a: 'a philosophy that evaluates ideas by their practical consequences.', tags: ['philosophy'] },
    { id: 'word-stoicism', q: ['what is stoicism', 'define stoicism', 'stoicism philosophy'], a: 'Hellenistic philosophy teaching that virtue, self-control and acceptance of what cannot be controlled lead to calm.', tags: ['philosophy'] },
  ];

  const SCIENCE = [
    { id: 'sci-gravity', q: ['what is gravity', 'define gravity', 'gravity meaning', 'what does gravity do'], a: 'a fundamental force that attracts masses to each other. On Earth it gives weight and makes things fall at about 9.8 m/s².', tags: ['science'] },
    { id: 'sci-photosynthesis', q: ['what is photosynthesis', 'define photosynthesis', 'how does photosynthesis work'], a: 'how plants make food: using sunlight to convert carbon dioxide and water into sugar and oxygen. Chlorophyll is the green pigment that captures light.', tags: ['science', 'biology'] },
    { id: 'sci-evolution', q: ['what is evolution', 'define evolution', 'evolution meaning', 'what is natural selection'], a: 'change in inherited traits over generations through natural selection — individuals best suited to their environment leave more offspring.', tags: ['science', 'biology'] },
    { id: 'sci-dna', q: ['what is dna', 'define dna', 'dna meaning', 'what does dna stand for'], a: 'deoxyribonucleic acid — the molecule in cells that stores genetic instructions as a sequence of bases A, T, C, G, coiled as a double helix.', tags: ['science', 'biology'] },
    { id: 'sci-rna', q: ['what is rna', 'define rna', 'rna vs dna'], a: 'ribonucleic acid — a single-stranded cousin of DNA that carries instructions from DNA to build proteins.', tags: ['science'] },
    { id: 'sci-cell', q: ['what is a cell', 'define cell', 'cell biology'], a: 'the basic unit of life. Bacteria are single cells; plants and animals are made of trillions, each with a membrane, DNA and machinery to make proteins.', tags: ['science'] },
    { id: 'sci-virus', q: ['what is a virus', 'define virus', 'virus meaning'], a: 'a particle that can only replicate inside a living cell, using the host\'s machinery. It is not considered a living cell itself.', tags: ['science'] },
    { id: 'sci-bacteria', q: ['what is bacteria', 'define bacteria', 'bacteria vs virus'], a: 'single-celled microorganisms. Most are harmless or useful; a minority cause disease. Antibiotics kill bacteria, not viruses.', tags: ['science'] },
    { id: 'sci-atom', q: ['what is an atom', 'define atom', 'atom meaning'], a: 'the smallest unit of a chemical element, made of a nucleus (protons and neutrons) surrounded by electrons.', tags: ['science', 'chemistry'] },
    { id: 'sci-molecule', q: ['what is a molecule', 'define molecule', 'molecule vs atom'], a: 'two or more atoms bonded together — water (H₂O) is a molecule of two hydrogen atoms and one oxygen.', tags: ['science'] },
    { id: 'sci-element', q: ['what is an element', 'define element', 'element chemistry'], a: 'a pure substance made of only one kind of atom — the periodic table lists 118, from hydrogen to oganesson.', tags: ['science'] },
    { id: 'sci-compound', q: ['what is a compound', 'define compound', 'compound vs element'], a: 'a substance made of two or more different elements chemically bonded — e.g., salt (NaCl) or carbon dioxide (CO₂).', tags: ['science'] },
    { id: 'sci-periodic-table', q: ['what is the periodic table', 'periodic table meaning'], a: 'a table organizing all chemical elements by atomic number and properties, with groups sharing similar behaviour.', tags: ['science'] },
    { id: 'sci-energy', q: ['what is energy', 'define energy', 'energy meaning'], a: 'the capacity to do work. It appears as kinetic (motion), potential (stored), thermal (heat), chemical, electrical and nuclear forms, and is conserved.', tags: ['science', 'physics'] },
    { id: 'sci-entropy', q: ['what is entropy', 'define entropy', 'entropy meaning'], a: 'a measure of disorder or the number of possible arrangements. The second law: isolated systems tend toward higher entropy.', tags: ['science'] },
    { id: 'sci-speed-of-light', q: ['what is the speed of light', 'speed of light value'], a: 'about 299,792,458 metres per second in vacuum. It is the universal speed limit for information.', tags: ['science', 'physics'] },
    { id: 'sci-black-hole', q: ['what is a black hole', 'define black hole', 'black hole meaning'], a: 'a region where gravity is so strong that nothing, not even light, can escape after crossing its event horizon. Formed when massive stars collapse.', tags: ['science', 'astronomy'] },
    { id: 'sci-galaxy', q: ['what is a galaxy', 'define galaxy', 'galaxy meaning'], a: 'a vast collection of stars, gas and dark matter bound by gravity — the Milky Way has 100–400 billion stars.', tags: ['science'] },
    { id: 'sci-solar-system', q: ['what is the solar system', 'solar system planets', 'how many planets'], a: 'the Sun and everything orbiting it — eight planets, dwarf planets, asteroids, comets and dust.', tags: ['science'] },
    { id: 'sci-big-bang', q: ['what is the big bang', 'big bang theory', 'what was the big bang'], a: 'the prevailing model that the universe expanded from a hot, dense state about 13.8 billion years ago; the afterglow is the cosmic microwave background.', tags: ['science'] },
    { id: 'sci-relativity', q: ['what is relativity', 'einstein relativity', 'define relativity'], a: 'Einstein\'s theories: special relativity (space and time are linked; mass-energy equivalence E=mc²) and general relativity (gravity as curvature of spacetime).', tags: ['science'] },
    { id: 'sci-quantum', q: ['what is quantum', 'define quantum', 'quantum meaning'], a: 'physics at the smallest scales — energy comes in discrete packets and particles can be in superpositions until measured.', tags: ['science'] },
    { id: 'sci-climate-change', q: ['what is climate change', 'define climate change', 'climate change meaning'], a: 'long-term shift in global temperatures and weather, now driven mainly by greenhouse gases from burning fossil fuels.', tags: ['science'] },
    { id: 'sci-greenhouse-effect', q: ['what is the greenhouse effect', 'greenhouse effect meaning'], a: 'gases like CO₂ and methane trap heat that would otherwise escape to space — essential for warmth, but extra gas warms the planet further.', tags: ['science'] },
    { id: 'sci-ozone', q: ['what is ozone', 'what is the ozone layer', 'ozone hole'], a: 'O₃ in the stratosphere absorbs ultraviolet light. The Antarctic ozone hole was caused by CFCs, now declining after the Montreal Protocol.', tags: ['science'] },
    { id: 'sci-ecosystem', q: ['what is an ecosystem', 'define ecosystem'], a: 'a community of living things interacting with their physical environment — forest, reef, desert — linked by energy and nutrients.', tags: ['science'] },
    { id: 'sci-biodiversity', q: ['what is biodiversity', 'define biodiversity'], a: 'the variety of life in a habitat or on Earth — species, genes and ecosystems. Higher biodiversity tends to make systems more resilient.', tags: ['science'] },
    { id: 'sci-plate-tectonics', q: ['what is plate tectonics', 'plate tectonics meaning'], a: 'Earth\'s outer shell is broken into plates that drift, causing earthquakes, volcanoes and mountain building where they collide or separate.', tags: ['science', 'geography'] },
    { id: 'sci-earthquake', q: ['what is an earthquake', 'what causes earthquakes'], a: 'shaking caused when stressed rocks along a fault suddenly slip. Magnitude measures energy released.', tags: ['science'] },
    { id: 'sci-volcano', q: ['what is a volcano', 'how do volcanoes work'], a: 'a vent where molten rock, gas and ash escape from inside Earth. Explosive eruptions happen when gas-rich magma rises.', tags: ['science'] },
    { id: 'sci-tide', q: ['what is a tide', 'what causes tides'], a: 'rise and fall of seas caused mainly by the Moon\'s gravity and, less, the Sun\'s.', tags: ['science'] },
    { id: 'sci-season', q: ['what causes seasons', 'why do we have seasons', 'what is a season'], a: 'caused by Earth\'s 23.5° tilt — when your hemisphere tilts toward the Sun you get summer, away you get winter.', tags: ['science'] },
    { id: 'sci-eclipse', q: ['what is an eclipse', 'solar vs lunar eclipse'], a: 'a solar eclipse is when the Moon blocks the Sun; a lunar eclipse is when Earth\'s shadow falls on the Moon.', tags: ['science'] },
    { id: 'sci-antibiotic', q: ['what is an antibiotic', 'what do antibiotics do'], a: 'a drug that kills or stops bacteria. It does not work on viruses like colds or flu; overuse breeds resistance.', tags: ['science', 'health'] },
    { id: 'sci-vaccine', q: ['what is a vaccine', 'how do vaccines work', 'define vaccine'], a: 'a preparation that trains the immune system to recognise a pathogen without causing the disease, by exposing it to a harmless part.', tags: ['science', 'health'] },
    { id: 'sci-hormone', q: ['what is a hormone', 'define hormone'], a: 'a chemical messenger carried in blood that regulates distant organs — insulin, adrenaline, oestrogen are examples.', tags: ['science'] },
    { id: 'sci-neuron', q: ['what is a neuron', 'define neuron'], a: 'a nerve cell that carries electrical and chemical signals; networks of them form the brain.', tags: ['science'] },
    { id: 'sci-gene', q: ['what is a gene', 'define gene'], a: 'a stretch of DNA that encodes a protein or functional RNA — the unit of heredity.', tags: ['science'] },
    { id: 'sci-mutation', q: ['what is a mutation', 'define mutation'], a: 'a change in a DNA sequence. Most are neutral or harmful, but some give an advantage and can spread by selection.', tags: ['science'] },
    { id: 'sci-acid-base', q: ['what is an acid', 'what is a base', 'acid vs base', 'what is ph'], a: 'acids taste sour and donate protons; bases taste bitter and accept them. pH 0–6 is acidic, 7 neutral, 8–14 basic.', tags: ['science'] },
    { id: 'sci-chemical-bond', q: ['what is a chemical bond', 'types of chemical bonds'], a: 'the attraction that holds atoms together — ionic (electron transfer), covalent (electron sharing) or metallic.', tags: ['science'] },
    { id: 'sci-radioactive', q: ['what is radioactive', 'define radioactive', 'radioactivity meaning'], a: 'unstable nuclei decay and emit radiation — alpha, beta or gamma — at a characteristic half-life.', tags: ['science'] },
    { id: 'sci-nanotechnology', q: ['what is nanotechnology', 'define nanotechnology'], a: 'engineering at the scale of 1–100 nanometres, where materials can have different properties than at bulk scale.', tags: ['science', 'tech'] },
    { id: 'world-continents', q: ['how many continents', 'what are the continents', 'list the continents'], a: 'seven: Asia, Africa, North America, South America, Antarctica, Europe and Australia (often called Oceania to include the Pacific islands).', tags: ['geography'] },
  ];

  const WORLD = [
    { id: 'world-oceans', q: ['how many oceans', 'what are the oceans', 'name the oceans'], a: 'five: Pacific (largest), Atlantic, Indian, Southern (around Antarctica) and Arctic. They cover ~71% of Earth\'s surface.', tags: ['geography'] },
    { id: 'world-equator', q: ['what is the equator', 'where is the equator', 'equator meaning'], a: 'the line at 0° latitude, halfway between the poles. It is the widest circumference of Earth, ~40,075 km.', tags: ['geography'] },
    { id: 'world-prime-meridian', q: ['what is the prime meridian', 'where is the prime meridian'], a: '0° longitude through Greenwich, London. East and west longitude are measured from it.', tags: ['geography'] },
    { id: 'world-australia-capital', q: ['what is the capital of australia', 'australia capital'], a: 'Canberra — not Sydney or Melbourne. Chosen as a compromise when the federation was formed in 1901.', tags: ['geography'] },
    { id: 'world-france-capital', q: ['capital of france', 'what is the capital of france'], a: 'Paris, on the Seine in northern France.', tags: ['geography'] },
    { id: 'world-germany-capital', q: ['capital of germany', 'what is the capital of germany'], a: 'Berlin, reunited as capital after German reunification in 1990.', tags: ['geography'] },
    { id: 'world-japan-capital', q: ['capital of japan', 'what is the capital of japan'], a: 'Tokyo, the world\'s most populous metropolitan area, on Honshu\'s east coast.', tags: ['geography'] },
    { id: 'world-usa-capital', q: ['capital of usa', 'what is the capital of usa', 'capital of america'], a: 'Washington, D.C., a federal district on the Potomac, not part of any state.', tags: ['geography'] },
    { id: 'world-uk-capital', q: ['capital of uk', 'capital of england', 'what is the capital of the uk'], a: 'London, on the Thames in southeast England.', tags: ['geography'] },
    { id: 'world-canada-capital', q: ['capital of canada'], a: 'Ottawa, in Ontario on the Ottawa River.', tags: ['geography'] },
    { id: 'world-italy-capital', q: ['capital of italy'], a: 'Rome, on the Tiber, capital since 1871.', tags: ['geography'] },
    { id: 'world-spain-capital', q: ['capital of spain'], a: 'Madrid, in the centre of the Iberian Peninsula.', tags: ['geography'] },
    { id: 'world-india-capital', q: ['capital of india'], a: 'New Delhi, within the metropolis of Delhi.', tags: ['geography'] },
    { id: 'world-brazil-capital', q: ['capital of brazil'], a: 'Brasília — a planned city inaugurated in 1960, not Rio or São Paulo.', tags: ['geography'] },
    { id: 'world-egypt-capital', q: ['capital of egypt'], a: 'Cairo, on the Nile, largest city in the Arab world.', tags: ['geography'] },
    { id: 'world-mount-everest', q: ['what is the highest mountain', 'highest mountain in the world', 'mount everest height'], a: 'Mount Everest, 8,848 m on the Nepal–China border, the highest point above sea level.', tags: ['geography'] },
    { id: 'world-nile', q: ['longest river', 'what is the longest river', 'nile river'], a: 'the Nile, about 6,650 km through northeastern Africa — traditionally considered the longest river, though the Amazon is close.', tags: ['geography'] },
    { id: 'world-amazon-river', q: ['amazon river', 'what is the amazon river'], a: 'the Amazon, by discharge the largest river, carrying about 20% of the world\'s freshwater to the Atlantic.', tags: ['geography'] },
    { id: 'world-sahara', q: ['what is the sahara', 'sahara desert', 'largest desert'], a: 'the Sahara, about 9.2 million km² across North Africa — the largest hot desert.', tags: ['geography'] },
    { id: 'world-pacific-largest', q: ['largest ocean', 'what is the largest ocean'], a: 'the Pacific Ocean — larger than all land combined, covering about one-third of Earth\'s surface.', tags: ['geography'] },
    { id: 'world-population-world', q: ['world population', 'how many people in the world'], a: 'about 8 billion people as of 2023–24, with India and China each over 1.4 billion.', tags: ['geography'] },
    { id: 'world-time-zone', q: ['what is a time zone', 'time zone meaning'], a: 'a region that shares the same standard time, defined as an offset from UTC, which is based on the prime meridian.', tags: ['geography'] },
    { id: 'world-desert-why', q: ['what is a desert', 'why are deserts dry'], a: 'a region that gets very little precipitation — less than about 250 mm a year — not just heat; Antarctica is a desert.', tags: ['geography'] },
    { id: 'world-rainforest', q: ['what is a rainforest', 'rainforest meaning'], a: 'a dense forest with high rainfall year-round — tropical rainforests hold more than half of Earth\'s species.', tags: ['geography'] },
    { id: 'world-renaissance', q: ['what was the renaissance', 'renaissance meaning'], a: 'the 14th–17th century revival of classical learning and art centred in Italy, leading to Michelangelo, Leonardo and the scientific turn.', tags: ['history'] },
    { id: 'world-industrial-revolution', q: ['what was the industrial revolution', 'industrial revolution meaning'], a: 'the late 18th–19th century shift from hand production to machines, beginning with textile mills and steam power in Britain.', tags: ['history'] },
    { id: 'world-french-revolution', q: ['what was the french revolution', 'french revolution summary'], a: '1789–1799: the overthrow of the French monarchy, declaration of rights, and rise of Napoleon.', tags: ['history'] },
    { id: 'world-american-civil-war', q: ['what was the american civil war', 'american civil war summary'], a: '1861–65 war between the Union (North) and Confederacy (South) — over slavery, states\' rights and union; emancipation and 620k+ dead.', tags: ['history'] },
    { id: 'world-cold-war', q: ['what was the cold war', 'cold war meaning'], a: '1947–1991 geopolitical tension between the US and Soviet blocs, fought via proxies, arms race and ideology, without direct superpower war.', tags: ['history'] },
    { id: 'world-un', q: ['what is the un', 'what is the united nations', 'un meaning'], a: 'the United Nations, founded in 1945 to keep peace, foster cooperation and uphold international law. 193 member states.', tags: ['history', 'society'] },
    { id: 'world-nato', q: ['what is nato', 'nato meaning'], a: 'the North Atlantic Treaty Organization, a 1949 military alliance where members pledge collective defence.', tags: ['history'] },
    { id: 'world-eu', q: ['what is the eu', 'what is the european union', 'eu meaning'], a: 'the European Union — 27 countries pooling sovereignty over trade, law and movement, evolved from the 1950s Coal and Steel Community.', tags: ['history'] },
    { id: 'world-commonwealth', q: ['what is the commonwealth', 'commonwealth meaning'], a: 'an association of 56 countries, most former British colonies, cooperating on shared values.', tags: ['history'] },
    { id: 'world-silk-road', q: ['what was the silk road', 'silk road meaning'], a: 'the network of trade routes linking China, India, Persia and Europe from about 130 BCE, carrying silk, spices and ideas.', tags: ['history'] },
    { id: 'world-mongol-empire', q: ['what was the mongol empire', 'mongol empire'], a: 'the 13th–14th century empire from eastern Europe to the Pacific under Genghis Khan and successors — the largest contiguous land empire.', tags: ['history'] },
    { id: 'world-ottoman', q: ['what was the ottoman empire', 'ottoman empire'], a: 'the Ottoman Empire (c.1299–1922), centred in Anatolia, ruling southeast Europe, the Middle East and North Africa.', tags: ['history'] },
    { id: 'world-colonialism', q: ['what is colonialism', 'define colonialism'], a: 'control by one power over a dependent area, exploiting its resources and people; decolonisation accelerated after WWII.', tags: ['history'] },
    { id: 'world-decolonisation', q: ['what is decolonisation', 'what is decolonization'], a: 'the process by which colonies gained independence, especially 1945–1975 across Asia and Africa.', tags: ['history'] },
    { id: 'world-apartheid', q: ['what was apartheid', 'apartheid meaning'], a: 'South Africa\'s 1948–1994 system of institutionalised racial segregation and white minority rule.', tags: ['history'] },
    { id: 'world-holocaust-ww2', q: ['how many died in the holocaust', 'holocaust meaning', 'what was the holocaust'], a: 'the Nazi genocide of about six million Jews plus millions of others (Roma, Poles, Soviet prisoners, disabled people, gay men) between 1941–45.', tags: ['history', 'ww2'] },
    { id: 'world-berlin-wall', q: ['what was the berlin wall', 'berlin wall meaning'], a: 'the barrier dividing Berlin 1961–1989 — built by East Germany to stop emigration, fell as communist rule collapsed.', tags: ['history'] },
    { id: 'world-moon-landing', q: ['when was the moon landing', 'apollo 11', 'first moon landing'], a: 'Apollo 11, 20 July 1969 — Neil Armstrong and Buzz Aldrin first walked on the Moon.', tags: ['history', 'science'] },
    { id: 'world-great-depression', q: ['what was the great depression', 'great depression meaning'], a: 'the 1929–1933 worldwide economic collapse after the Wall Street Crash, with mass unemployment and falling trade.', tags: ['history'] },
    { id: 'world-magna-carta', q: ['what is magna carta', 'magna carta meaning'], a: '1215 charter forced on King John by barons, establishing that the king is subject to law — a foundation for constitutional limits.', tags: ['history'] },
    { id: 'world-enlightenment', q: ['what was the enlightenment', 'enlightenment meaning'], a: 'the 17th–18th century movement prizing reason, rights and scientific method — Locke, Voltaire, Hume, Kant.', tags: ['history'] },
    { id: 'world-feudalism', q: ['what is feudalism', 'feudalism meaning'], a: 'medieval system where land was held in exchange for service and loyalty — lord, vassal, serf.', tags: ['history'] },
    { id: 'lang-noun', q: ['what is a noun', 'define noun', 'noun meaning'], a: 'a word for a person, place, thing or idea — \'dog\', \'Sydney\', \'happiness\'.', tags: ['language', 'grammar'] },
  ];

  const LANGUAGE = [
    { id: 'lang-pronoun', q: ['what is a pronoun', 'define pronoun', 'pronoun meaning'], a: 'a word that replaces a noun — I, you, he, she, it, we, they, this, that.', tags: ['language'] },
    { id: 'lang-verb', q: ['what is a verb', 'define verb', 'verb meaning'], a: 'a word for an action or state — \'run\', \'is\', \'become\'. Every clause has a verb.', tags: ['language'] },
    { id: 'lang-adjective', q: ['what is an adjective', 'define adjective', 'adjective meaning'], a: 'a word that describes a noun — \'blue sky\', \'quick fox\'.', tags: ['language'] },
    { id: 'lang-adverb', q: ['what is an adverb', 'define adverb', 'adverb meaning'], a: 'a word that modifies a verb, adjective or other adverb — often ending in -ly: \'quickly\', \'very\'.', tags: ['language'] },
    { id: 'lang-preposition', q: ['what is a preposition', 'define preposition', 'preposition meaning'], a: 'a word that shows relation in space or time — in, on, at, under, after, between.', tags: ['language'] },
    { id: 'lang-conjunction', q: ['what is a conjunction', 'define conjunction'], a: 'a word that connects clauses — and, but, or, because, although.', tags: ['language'] },
    { id: 'lang-interjection', q: ['what is an interjection', 'define interjection'], a: 'a standalone exclamation — oh!, hey!, wow!, ouch! — expressing feeling.', tags: ['language'] },
    { id: 'lang-determiner', q: ['what is a determiner', 'define determiner'], a: 'a word before a noun that specifies it — the, a, this, some, many, each.', tags: ['language'] },
    { id: 'lang-clause', q: ['what is a clause', 'define clause', 'clause vs phrase'], a: 'a group of words with a subject and verb — main clauses can stand alone, subordinate clauses cannot.', tags: ['language'] },
    { id: 'lang-phrase', q: ['what is a phrase', 'define phrase'], a: 'a group of words without a subject-verb pair — \'in the morning\', \'very quickly\' — not a complete clause.', tags: ['language'] },
    { id: 'lang-sentence', q: ['what is a sentence', 'define sentence'], a: 'a complete thought ending with a full stop, question or exclamation — at minimum a subject and verb.', tags: ['language'] },
    { id: 'lang-subject', q: ['what is a subject', 'subject grammar', 'define subject'], a: 'the noun phrase that does the action — in \'The dog barked\', the subject is \'The dog\'.', tags: ['language'] },
    { id: 'lang-object', q: ['what is an object', 'object grammar', 'direct object'], a: 'the noun phrase that receives the action — in \'She kicked the ball\', \'the ball\' is the object.', tags: ['language'] },
    { id: 'lang-predicate', q: ['what is a predicate', 'define predicate'], a: 'the part of a sentence that says something about the subject — verb plus modifiers (\'barked loudly\').', tags: ['language'] },
    { id: 'lang-tense', q: ['what is tense', 'verb tense', 'define tense'], a: 'verb form showing time — past, present, future — and aspect like \'has eaten\' vs \'was eating\'.', tags: ['language'] },
    { id: 'lang-active-passive', q: ['active vs passive voice', 'what is passive voice', 'passive voice meaning'], a: 'active voice: \'The cat chased the mouse\' (subject does); passive: \'The mouse was chased by the cat\'.', tags: ['language'] },
    { id: 'lang-synonym', q: ['what is a synonym', 'define synonym', 'synonym meaning'], a: 'a word that means the same or nearly the same as another — \'big\' and \'large\'.', tags: ['language'] },
    { id: 'lang-antonym', q: ['what is an antonym', 'define antonym', 'antonym meaning'], a: 'a word opposite in meaning — \'hot\' and \'cold\'.', tags: ['language'] },
    { id: 'lang-homonym', q: ['what is a homonym', 'define homonym', 'homonym meaning'], a: 'words that sound or are spelled the same but mean different things — \'bank\' (river vs money) or \'rose\' vs \'rows\'.', tags: ['language'] },
    { id: 'lang-homophone', q: ['what is a homophone', 'define homophone'], a: 'words that sound the same but differ in meaning and often spelling — \'there\', \'their\', \'they\'re\'.', tags: ['language'] },
    { id: 'lang-prefix', q: ['what is a prefix', 'define prefix'], a: 'a part added to the start of a word to change meaning — un- (not), pre- (before), re- (again).', tags: ['language'] },
    { id: 'lang-suffix', q: ['what is a suffix', 'define suffix'], a: 'a part added to the end of a word — -ness, -ly, -ation — often changing its part of speech.', tags: ['language'] },
    { id: 'lang-root-word', q: ['what is a root word', 'root word meaning'], a: 'the core of a word that carries its main meaning — \'dict\' (say) in predict, dictionary.', tags: ['language'] },
    { id: 'lang-punctuation', q: ['what is punctuation', 'define punctuation'], a: 'marks that organise writing — full stop, comma, question mark, apostrophe, quotation marks — to show structure and tone.', tags: ['language'] },
    { id: 'lang-apostrophe', q: ['what is an apostrophe', 'apostrophe use'], a: 'marks possession (\'the dog\'s bone\') or missing letters (\'don\'t\' for \'do not\'). Plurals rarely take one.', tags: ['language'] },
    { id: 'lang-comma', q: ['what is a comma', 'when to use a comma'], a: 'marks a pause or separation — lists, clauses, and to avoid ambiguity.', tags: ['language'] },
    { id: 'lang-semicolon', q: ['what is a semicolon', 'when to use a semicolon'], a: 'links two closely related independent clauses — \'I came; I saw\' — stronger than a comma, weaker than a full stop.', tags: ['language'] },
    { id: 'lang-colon', q: ['what is a colon', 'when to use a colon', 'colon punctuation'], a: 'introduces what follows — a list, explanation or quotation — \'She had one rule: be kind.\'', tags: ['language'] },
    { id: 'lang-quotation', q: ['what are quotation marks', 'when to use quotation marks'], a: 'marks showing exact words spoken or written — \'...\' or "..." depending on style.', tags: ['language'] },
    { id: 'gen-democracy', q: ['what is democracy', 'define democracy', 'democracy meaning'], a: 'government by the people — citizens choose representatives and can replace them in free elections, with rule of law and protected rights.', tags: ['society'] },
  ];

  const EVERYDAY = [
    { id: 'gen-republic', q: ['what is a republic', 'republic meaning'], a: 'a state where the head is not a hereditary monarch but a president or similar; many democracies are republics.', tags: ['society'] },
    { id: 'gen-monarchy', q: ['what is a monarchy', 'define monarchy'], a: 'rule by a king or queen, usually hereditary. Constitutional monarchies limit the monarch to ceremonial roles.', tags: ['society'] },
    { id: 'gen-constitution', q: ['what is a constitution', 'define constitution'], a: 'the written or unwritten set of principles that defines how a state is governed and limits power.', tags: ['society'] },
    { id: 'gen-capitalism', q: ['what is capitalism', 'define capitalism'], a: 'an economy where private owners control production and prices are set by markets, with competition and profit motives.', tags: ['society', 'economy'] },
    { id: 'gen-socialism', q: ['what is socialism', 'define socialism'], a: 'an economy where, to varying degrees, the community or state owns or regulates production to reduce inequality.', tags: ['society'] },
    { id: 'gen-communism', q: ['what is communism', 'define communism'], a: 'a classless, stateless society where all property is communally owned — in practice, authoritarian states claiming that goal.', tags: ['society'] },
    { id: 'gen-inflation', q: ['what is inflation', 'define inflation', 'inflation meaning'], a: 'a general rise in prices so money buys less. Measured by price indices; central banks target low, stable inflation.', tags: ['economy'] },
    { id: 'gen-interest', q: ['what is interest', 'define interest', 'interest rate meaning'], a: 'the cost of borrowing money, or reward for lending it. Expressed as a rate per year.', tags: ['economy'] },
    { id: 'gen-mortgage', q: ['what is a mortgage', 'define mortgage'], a: 'a long-term loan to buy property, with the property as collateral. You repay principal plus interest over years.', tags: ['economy'] },
    { id: 'gen-gdp', q: ['what is gdp', 'define gdp', 'gdp meaning'], a: 'gross domestic product — the total value of goods and services produced in a country in a year. Higher GDP is not the same as wellbeing.', tags: ['economy'] },
    { id: 'gen-supply-demand', q: ['what is supply and demand', 'supply and demand meaning'], a: 'prices tend to rise when demand exceeds supply and fall when supply exceeds demand; the intersection is the market price.', tags: ['economy'] },
    { id: 'gen-tax', q: ['what is tax', 'define tax', 'what are taxes'], a: 'a compulsory payment to government to fund services. Progressive taxes take a larger share from higher incomes.', tags: ['economy', 'society'] },
    { id: 'gen-budget', q: ['what is a budget', 'define budget'], a: 'a plan for income and spending over a period — for a household or government.', tags: ['economy'] },
    { id: 'gen-debt', q: ['what is debt', 'define debt'], a: 'money owed. Government debt is borrowing by the state; national debt is its total owed.', tags: ['economy'] },
    { id: 'gen-stock', q: ['what is a stock', 'what is a share', 'stock meaning'], a: 'a share of ownership in a company. Stocks trade on exchanges; their price reflects expectations of profit.', tags: ['economy'] },
    { id: 'gen-bond', q: ['what is a bond', 'define bond', 'bond finance'], a: 'a loan to a government or company that pays interest; the issuer promises to repay face value later.', tags: ['economy'] },
    { id: 'gen-insurance', q: ['what is insurance', 'define insurance'], a: 'a contract where you pay a premium and the insurer pays if a specified loss happens — spreading risk over many.', tags: ['economy'] },
    { id: 'gen-law-common', q: ['what is common law', 'common law meaning'], a: 'law made by judges through precedent (common law) versus statutes passed by parliament. Many English-speaking countries use both.', tags: ['society', 'law'] },
    { id: 'gen-contract', q: ['what is a contract', 'define contract'], a: 'a legally enforceable agreement — offer, acceptance, consideration and intention to create legal relations.', tags: ['law'] },
    { id: 'gen-rights', q: ['what are rights', 'what are human rights', 'define rights'], a: 'entitlements held against others or the state — e.g., free speech, fair trial — often codified in constitutions or human rights declarations.', tags: ['society'] },
    { id: 'gen-ethics', q: ['what is ethics', 'define ethics', 'ethics meaning'], a: 'the study of what is right and wrong. Normative ethics asks how we should act; meta-ethics asks what \'right\' means.', tags: ['philosophy'] },
    { id: 'gen-philosophy', q: ['what is philosophy', 'define philosophy'], a: 'the study of fundamental questions — knowledge, reality, value, logic — by reasoned argument rather than experiment.', tags: ['philosophy'] },
    { id: 'gen-logic', q: ['what is logic', 'define logic'], a: 'the study of valid reasoning — whether a conclusion follows from premises, regardless of whether premises are true.', tags: ['philosophy', 'language'] },
    { id: 'gen-fallacy', q: ['what is a fallacy', 'define fallacy', 'fallacy meaning'], a: 'an error in reasoning that makes an argument invalid — e.g., ad hominem, straw man, false dilemma.', tags: ['philosophy'] },
    { id: 'gen-bias', q: ['what is bias', 'define bias', 'bias meaning'], a: 'a systematic tendency to favour one outcome over others — cognitive bias is in thinking, statistical bias in measurement.', tags: ['philosophy', 'science'] },
    { id: 'gen-culture', q: ['what is culture', 'define culture'], a: 'shared beliefs, practices and artefacts of a group, passed between generations.', tags: ['society'] },
    { id: 'gen-religion', q: ['what is religion', 'define religion'], a: 'a system of beliefs and practices relating to the sacred or supernatural, often with moral codes and rituals.', tags: ['society'] },
    { id: 'gen-myth', q: ['what is a myth', 'define myth', 'myth meaning'], a: 'a traditional story that explains a culture\'s worldview — not simply \'false story\' in academic use.', tags: ['society'] },
    { id: 'gen-ritual', q: ['what is a ritual', 'define ritual'], a: 'a repeated, symbolic action performed for social or religious meaning.', tags: ['society'] },
    { id: 'gen-education', q: ['what is education', 'define education'], a: 'the process of acquiring knowledge, skills and values through teaching, study or experience.', tags: ['society'] },
    { id: 'gen-health', q: ['what is health', 'define health'], a: 'a state of complete physical, mental and social wellbeing, not just absence of disease (WHO definition).', tags: ['health'] },
    { id: 'gen-nutrition', q: ['what is nutrition', 'define nutrition'], a: 'how food provides the nutrients — carbohydrates, proteins, fats, vitamins, minerals — that sustain life and growth.', tags: ['health'] },
    { id: 'gen-exercise', q: ['what is exercise', 'define exercise'], a: 'planned physical activity that improves fitness — cardio, strength, flexibility — and health.', tags: ['health'] },
    { id: 'gen-sleep', q: ['what is sleep', 'why do we sleep', 'define sleep'], a: 'a reversible state of disconnection where the brain consolidates memory and restores the body; adults typically need 7–9 hours.', tags: ['health'] },
    { id: 'gen-stress', q: ['what is stress', 'define stress'], a: 'the body\'s response to demands — useful in short bursts, harmful when prolonged, affecting health and cognition.', tags: ['health'] },
    { id: 'gen-habit', q: ['what is a habit', 'define habit'], a: 'a behaviour made automatic through repetition — cued, routine, rewarded.', tags: ['psychology'] },
    { id: 'gen-memory', q: ['what is memory', 'how does memory work'], a: 'the ability to encode, store and retrieve information — sensory, short-term (working) and long-term memory.', tags: ['science', 'psychology'] },
    { id: 'gen-learning', q: ['what is learning', 'define learning'], a: 'lasting change in knowledge or behaviour from experience, study or teaching.', tags: ['psychology'] },
    { id: 'gen-intelligence', q: ['what is intelligence', 'define intelligence'], a: 'the ability to acquire and apply knowledge, reason, solve problems and adapt. IQ tests measure a narrow slice.', tags: ['psychology'] },
    { id: 'gen-emotion', q: ['what is an emotion', 'define emotion'], a: 'a short-term feeling state with physiological, cognitive and behavioural components — e.g., fear triggers flight.', tags: ['psychology'] },
    { id: 'gen-personality', q: ['what is personality', 'define personality'], a: 'relatively stable patterns of thinking, feeling and behaving — e.g., Big Five: openness, conscientiousness, extraversion, agreeableness, neuroticism.', tags: ['psychology'] },
    { id: 'gen-consciousness', q: ['what is consciousness', 'define consciousness'], a: 'subjective awareness — what it is like to experience. Hard to define precisely and still debated in science and philosophy.', tags: ['philosophy', 'science'] },
    { id: 'gen-time', q: ['what is time', 'define time'], a: 'a dimension in which events are ordered from past to future and measured by clocks; in physics it is linked to space as spacetime.', tags: ['science', 'philosophy'] },
    { id: 'gen-art', q: ['what is art', 'define art'], a: 'human creation intended to be appreciated for beauty, emotion or ideas — visual, musical, literary or performative.', tags: ['culture'] },
    { id: 'gen-music', q: ['what is music', 'define music'], a: 'organised sound — melody, rhythm and harmony — used for expression, ritual and entertainment.', tags: ['culture'] },
    { id: 'gen-literature', q: ['what is literature', 'define literature'], a: 'written works considered to have artistic value — fiction, poetry, drama, essays.', tags: ['culture'] },
    { id: 'gen-film', q: ['what is film', 'what is a movie', 'define film'], a: 'a sequence of moving images telling a story or documenting reality, typically 90–180 minutes.', tags: ['culture'] },
    { id: 'gen-photography', q: ['what is photography', 'define photography'], a: 'capturing light to make images, originally chemically and now digitally.', tags: ['culture', 'tech'] },
    { id: 'gen-architecture', q: ['what is architecture', 'define architecture'], a: 'the art and science of designing buildings — function, structure and aesthetics.', tags: ['culture'] },
    { id: 'gen-design', q: ['what is design', 'define design'], a: 'planning how something looks and works — solving for use, feasibility and beauty.', tags: ['culture'] },
    { id: 'gen-algorithm', q: ['what is an algorithm', 'define algorithm'], a: 'a step-by-step procedure for solving a problem, that a computer can follow exactly.', tags: ['tech'] },
    { id: 'gen-encryption', q: ['what is encryption', 'define encryption'], a: 'scrambling data so only those with the key can read it — essential for privacy online.', tags: ['tech'] },
    { id: 'gen-privacy', q: ['what is privacy', 'define privacy'], a: 'the ability to control who knows what about you and to be left alone.', tags: ['society', 'tech'] },
    { id: 'gen-freedom-of-speech', q: ['what is freedom of speech', 'define freedom of speech'], a: 'the right to express opinions without censorship, limited in many jurisdictions by laws against incitement, defamation or hate.', tags: ['society', 'law'] },
  ];

  const MORE = [
    { id: 'health-heart', q: ['what is the heart', 'how does the heart work', 'define heart'], a: 'A muscular pump about the size of a fist that beats ~100k times a day, pushing blood through two loops: lungs for oxygen, body for delivery.', tags: ['health', 'biology'] },
    { id: 'health-brain', q: ['what is the brain', 'how does the brain work'], a: 'About 1.4 kg of neurons and glia that runs everything via electrical signals — ~86 billion neurons connected by trillions of synapses.', tags: ['health', 'biology'] },
    { id: 'health-lungs', q: ['what are lungs', 'how do lungs work'], a: 'Two spongy organs that swap oxygen and CO₂ across tiny air sacs called alveoli — you breathe ~12-20 times per minute at rest.', tags: ['health'] },
    { id: 'health-sleep', q: ['what is sleep', 'why do we sleep', 'how much sleep do we need'], a: 'A regulated state where the brain consolidates memory and clears waste. Adults typically need 7–9 hours; quality matters as much as quantity.', tags: ['health', 'psychology'] },
    { id: 'health-nutrition', q: ['what is nutrition', 'what is a balanced diet'], a: 'Getting the energy and nutrients you need — mostly whole foods, varied plants, enough protein, water, and not too much ultra-processed food.', tags: ['health'] },
    { id: 'health-calorie', q: ['what is a calorie', 'define calorie'], a: 'A unit of energy: 1 kcal warms 1 kg water by 1 °C. Food labels use kilocalories; a typical adult burns ~1800–2600 kcal/day.', tags: ['health', 'science'] },
    { id: 'health-protein', q: ['what is protein', 'why do we need protein'], a: 'Molecules made of amino acids that build muscle, enzymes and hormones. Found in meat, beans, dairy, eggs, nuts.', tags: ['health'] },
    { id: 'health-carbs', q: ['what are carbohydrates', 'what are carbs'], a: 'The body’s main fuel — sugars and starches broken into glucose. Fiber is a carb the gut can’t digest but feeds gut bacteria.', tags: ['health'] },
    { id: 'health-fat', q: ['what is fat', 'dietary fat meaning'], a: 'Concentrated energy (9 kcal/g) and building block for hormones and cell membranes. Unsaturated fats are generally healthier than trans fats.', tags: ['health'] },
    { id: 'health-vitamins', q: ['what are vitamins', 'define vitamins'], a: 'Organic compounds you need in small amounts — e.g., vitamin D for bones, B12 for nerves, C for collagen — from food or sun.', tags: ['health'] },
    { id: 'health-exercise', q: ['what is exercise', 'why is exercise healthy'], a: 'Moving enough to raise heart rate and challenge muscles. 150 min/week moderate activity + 2× strength sharply lowers mortality.', tags: ['health'] },
    { id: 'health-immune', q: ['what is the immune system', 'how does immunity work'], a: 'The body’s defense: innate (fast, general) and adaptive (slow, specific, remembers). Vaccines train the adaptive part.', tags: ['health', 'biology'] },
    { id: 'health-vaccine', q: ['what is a vaccine', 'how do vaccines work'], a: 'A safe preview of a pathogen (or its blueprint) that trains immune memory so the real infection is milder or blocked.', tags: ['health'] },
    { id: 'health-antibiotic', q: ['what are antibiotics', 'what do antibiotics do'], a: 'Drugs that kill bacteria or stop them growing. They do not work on viruses and overuse breeds resistance.', tags: ['health'] },
    { id: 'health-diabetes', q: ['what is diabetes', 'type 1 vs type 2 diabetes'], a: 'Diabetes is high blood sugar from too little insulin or insulin resistance. Type 1 is autoimmune; type 2 is linked to genetics and lifestyle.', tags: ['health'] },
    { id: 'health-blood-pressure', q: ['what is blood pressure', 'what is hypertension'], a: 'Force of blood on artery walls. ~120/80 mmHg is typical; sustained high pressure (hypertension) harms heart, brain, kidneys.', tags: ['health'] },
    { id: 'health-cholesterol', q: ['what is cholesterol'], a: 'A waxy fat needed for membranes and hormones, carried as LDL (“bad”) and HDL (“good”). Diet and genes both matter.', tags: ['health'] },
    { id: 'health-mental-health', q: ['what is mental health', 'define mental health'], a: 'Emotional and psychological wellbeing — not just absence of illness, but ability to cope, connect and function.', tags: ['health', 'psychology'] },
    { id: 'health-depression', q: ['what is depression', 'define depression'], a: 'Persistent low mood, loss of interest and energy for ≥2 weeks, with causes in biology, psychology and circumstances. Help exists and works.', tags: ['health'] },
    { id: 'health-anxiety', q: ['what is anxiety', 'define anxiety'], a: 'A system for detecting threat that can get stuck on. Occasional anxiety is normal; disorders mean it is frequent, intense and impairing.', tags: ['health'] },
    { id: 'health-stress', q: ['what is stress', 'how to manage stress'], a: 'The body’s response to demand — useful short-term, harmful if chronic. Sleep, movement, connection and boundaries help.', tags: ['health'] },
    { id: 'health-meditation', q: ['what is meditation', 'does meditation work'], a: 'Training attention, often by following breath and returning when mind wanders. Evidence for lower stress and better focus.', tags: ['health', 'psychology'] },
    { id: 'health-gut', q: ['what is the gut microbiome', 'what is gut health'], a: 'Trillions of microbes in the intestine that help digest fiber, make vitamins and train immunity. Diversity from varied plants helps.', tags: ['health', 'biology'] },
    { id: 'health-hydration', q: ['what is hydration', 'how much water should I drink'], a: 'Keeping enough water to carry nutrients and cool you. Thirst is a good guide; pale-yellow urine is a rough check. Needs vary with heat and activity.', tags: ['health'] },
    { id: 'health-smoking', q: ['what does smoking do', 'why is smoking harmful'], a: 'Burning tobacco delivers nicotine plus tar and toxins that damage lungs, heart and vessels — the single biggest preventable cause of death.', tags: ['health'] },
    { id: 'health-alcohol', q: ['what does alcohol do', 'is alcohol bad'], a: 'A depressant that impairs judgement quickly and, in excess over years, harms liver, brain, heart and raises cancer risk.', tags: ['health'] },
    { id: 'health-caffeine', q: ['what is caffeine', 'what does caffeine do'], a: 'A stimulant that blocks adenosine, making you feel alert. ~95 mg per coffee; too much can cause anxiety and poor sleep.', tags: ['health'] },
    { id: 'health-sunscreen', q: ['what is sunscreen', 'why use sunscreen'], a: 'A filter that blocks UV. UV causes skin cancer and aging; sunscreen plus shade and clothing helps prevent both.', tags: ['health'] },
    { id: 'health-pain', q: ['what is pain', 'why do we feel pain'], a: 'A brain-made alarm that signals possible tissue damage. It is both sensory and emotional, modulated by context and expectation.', tags: ['health'] },
    { id: 'health-fever', q: ['what is a fever', 'why do we get fevers'], a: 'A raised body temperature set by the brain to fight infection. Mild fevers often help; very high fevers need care.', tags: ['health'] },
    { id: 'health-dna-test', q: ['what is a dna test', 'how do dna tests work'], a: 'Reading parts of your DNA to infer ancestry, traits or disease risk — accuracy depends on the test and the claim.', tags: ['health', 'science'] },
    { id: 'health-first-aid', q: ['what is first aid', 'what to do in an emergency'], a: 'Immediate help before professionals arrive: check danger, call emergency services, do CPR if trained and needed, control bleeding.', tags: ['health'] },
    { id: 'health-posture', q: ['what is posture', 'does posture matter'], a: 'How you hold your body. No single “perfect” posture — moving often beats holding one rigidly.', tags: ['health'] },
    { id: 'health-longevity', q: ['what helps longevity', 'how to live longer'], a: 'No secret: don’t smoke, move daily, eat plants, sleep well, stay connected, and get preventive care. Boring and effective.', tags: ['health'] },
    { id: 'health-allergy', q: ['what is an allergy', 'why do allergies happen'], a: 'An overreaction of the immune system to harmless things like pollen or peanuts, releasing histamine. Severity ranges from mild to anaphylaxis.', tags: ['health'] },
    { id: 'tech-api', q: ['what is an api', 'define api'], a: 'An application programming interface — a contract for how software talks to software, with endpoints and rules.', tags: ['tech'] },
    { id: 'tech-rest', q: ['what is rest api', 'what is rest'], a: 'REpresentational State Transfer — an API style using HTTP verbs (GET/POST/PUT/DELETE) and resources as URLs.', tags: ['tech'] },
    { id: 'tech-graphql', q: ['what is graphql'], a: 'A query language for APIs where the client asks for exactly the fields it wants in one request.', tags: ['tech'] },
    { id: 'tech-database', q: ['what is a database', 'sql vs nosql'], a: 'Organized storage for data. SQL (tables, strong consistency) vs NoSQL (flexible, often scales horizontally).', tags: ['tech'] },
    { id: 'tech-sql', q: ['what is sql', 'define sql'], a: 'Structured Query Language — for asking tables questions: SELECT, JOIN, WHERE, GROUP BY.', tags: ['tech'] },
    { id: 'tech-index', q: ['what is a database index', 'how do indexes work'], a: 'A sorted copy of a column that makes lookups fast (like a book index) at the cost of slower writes and space.', tags: ['tech'] },
    { id: 'tech-cache', q: ['what is a cache', 'what is caching'], a: 'Storing a copy close and fast so you don’t redo work — CPU cache, browser cache, CDN, Redis. Invalidate carefully.', tags: ['tech'] },
    { id: 'tech-cdn', q: ['what is a cdn', 'define cdn'], a: 'A content delivery network — servers worldwide that cache static assets so users fetch from nearby.', tags: ['tech'] },
    { id: 'tech-docker', q: ['what is docker', 'what is a container'], a: 'A container packages an app with its dependencies so it runs the same anywhere. Docker is the popular tool for it.', tags: ['tech'] },
    { id: 'tech-kubernetes', q: ['what is kubernetes', 'define kubernetes'], a: 'An orchestrator that runs and scales many containers, restarts failures and rolls updates.', tags: ['tech'] },
    { id: 'tech-cloud', q: ['what is the cloud', 'what is cloud computing'], a: 'Renting computers over the internet (IaaS/PaaS/SaaS) instead of owning racks — elastic, metered, and remote.', tags: ['tech'] },
    { id: 'tech-serverless', q: ['what is serverless', 'define serverless'], a: 'Running code without managing servers — the cloud runs a function per request and bills per millisecond.', tags: ['tech'] },
    { id: 'tech-git-branch', q: ['what is a git branch', 'what is git merge'], a: 'A branch is a movable label for a line of commits; merge joins two lines. Branching lets you experiment without breaking main.', tags: ['tech'] },
    { id: 'tech-ci-cd', q: ['what is ci cd', 'what is cicd'], a: 'Continuous Integration/Delivery — automated tests and deploys on every commit so changes ship small and often.', tags: ['tech'] },
    { id: 'tech-http2', q: ['what is http2', 'http2 vs http1'], a: 'A faster HTTP: multiplexing, header compression, server push (rarely used). Most sites now use HTTP/2 or HTTP/3.', tags: ['tech'] },
    { id: 'tech-websocket', q: ['what is a websocket'], a: 'A persistent two-way TCP channel after an HTTP handshake — for chat, live updates without polling.', tags: ['tech'] },
    { id: 'tech-sse', q: ['what is sse', 'server sent events'], a: 'Server-Sent Events — a one-way stream from server to browser over HTTP, simpler than WebSockets for live feeds.', tags: ['tech'] },
    { id: 'tech-oauth', q: ['what is oauth', 'what is oauth2'], a: 'A standard for “log in with X” without sharing your password — tokens with scopes, not credentials.', tags: ['tech'] },
    { id: 'tech-jwt', q: ['what is jwt', 'define jwt'], a: 'JSON Web Token — a signed blob of claims (header.payload.signature) that proves identity without a server lookup.', tags: ['tech'] },
    { id: 'tech-encryption-tls', q: ['what is tls', 'what is https'], a: 'Transport Layer Security — the encryption behind https that authenticates the site and scrambles traffic.', tags: ['tech'] },
    { id: 'tech-hash', q: ['what is hashing', 'what is a hash'], a: 'A one-way function that turns data into a fixed-size fingerprint. Same input → same hash; you can’t reverse it.', tags: ['tech'] },
    { id: 'tech-blockchain', q: ['what is blockchain', 'how does blockchain work'], a: 'A chain of blocks each hashing the last — making history hard to rewrite. Databases replicate it among nodes.', tags: ['tech'] },
    { id: 'tech-ai', q: ['what is ai', 'what is artificial intelligence'], a: 'Systems that perform tasks we associate with intelligence — pattern recognition, language, planning — by learning from data.', tags: ['tech', 'science'] },
    { id: 'tech-ml', q: ['what is machine learning', 'define machine learning'], a: 'AI that learns patterns from examples instead of being hand-coded, then predicts on new data. Needs data, evaluation and caution.', tags: ['tech'] },
    { id: 'tech-neural-net', q: ['what is a neural network', 'define neural network'], a: 'Layers of weighted sums + non-linearities that learn by adjusting weights to reduce error (backprop). Big nets are “deep learning”.', tags: ['tech'] },
    { id: 'tech-llm', q: ['what is an llm', 'what is a large language model'], a: 'A neural net trained to predict next words at scale; it learns grammar, facts and patterns, and can generate fluent text but still hallucinates.', tags: ['tech'] },
    { id: 'tech-rag', q: ['what is rag', 'what is retrieval augmented generation'], a: 'Giving an LLM a search step first — retrieve sources, then generate with them cited, so answers are grounded.', tags: ['tech'] },
    { id: 'tech-vector-db', q: ['what is a vector database', 'what are embeddings'], a: 'Stores meaning as numbers (embeddings) so you can find “nearby” ideas by cosine distance, not just keywords.', tags: ['tech'] },
    { id: 'tech-privacy-tech', q: ['what is differential privacy', 'what is end to end encryption'], a: 'Differential privacy adds noise to hide individuals; E2E encryption means only sender and receiver can read messages.', tags: ['tech', 'society'] },
    { id: 'tech-ux', q: ['what is ux', 'what is ui'], a: 'UX is how a product feels to use (flow, clarity); UI is what it looks like. Good UX is often invisible.', tags: ['tech', 'culture'] },
    { id: 'tech-accessibility', q: ['what is accessibility', 'what is a11y'], a: 'Designing so disabled people can use it — keyboard access, screen reader labels, color contrast, captions.', tags: ['tech', 'society'] },
    { id: 'tech-seo', q: ['what is seo', 'what is search engine optimization'], a: 'Making pages easy for search engines to find and rank — speed, semantics, links, and answering the query.', tags: ['tech'] },
    { id: 'tech-analytics', q: ['what is analytics', 'what are metrics'], a: 'Counting how a product is used. Useful but easy to misuse — measure what matters, not what’s easy.', tags: ['tech'] },
    { id: 'tech-open-source', q: ['what is open source', 'define open source'], a: 'Software you can read, modify and share under a license. Communities maintain much of the internet’s plumbing.', tags: ['tech'] },
    { id: 'phil-logic', q: ['what is logic', 'define logic'], a: 'The study of valid inference — when a conclusion must follow from premises, regardless of whether premises are true.', tags: ['philosophy', 'science'] },
    { id: 'phil-fallacy', q: ['what is a fallacy', 'what is a logical fallacy'], a: 'A pattern of bad reasoning that looks valid — e.g., ad hominem, straw man, false dilemma, survivorship bias.', tags: ['philosophy'] },
    { id: 'phil-bias', q: ['what is cognitive bias', 'what is bias'], a: 'A systematic mental shortcut that errs — availability, confirmation, anchoring — useful fast, wrong systematically.', tags: ['philosophy', 'psychology'] },
    { id: 'phil-epistemology', q: ['what is epistemology', 'define epistemology'], a: 'Theory of knowledge — what we can know, how belief differs from knowledge, and when we’re justified.', tags: ['philosophy'] },
    { id: 'phil-ethics', q: ['what is ethics', 'meta ethics vs normative'], a: 'The study of what’s good/right. Meta-ethics asks what “good” means; normative tries to answer what to do; applied tackles cases.', tags: ['philosophy'] },
    { id: 'phil-utilitarianism', q: ['what is utilitarianism', 'define utilitarianism'], a: 'An ethics that maximizes happiness/wellbeing of all — “greatest good for greatest number.” Strong on counting, weak on rights if pushed naïvely.', tags: ['philosophy'] },
    { id: 'phil-deontology', q: ['what is deontology', 'what is kantian ethics'], a: 'Duty-based ethics (Kant): act on principles you could will everyone to follow — e.g., don’t lie, respect persons.', tags: ['philosophy'] },
    { id: 'phil-virtue', q: ['what is virtue ethics', 'define virtue ethics'], a: 'Focus on character — cultivate traits like honesty, courage, compassion — not just rules or outcomes.', tags: ['philosophy'] },
    { id: 'phil-stoicism', q: ['what is stoicism', 'define stoicism'], a: 'A Hellenistic philosophy: control what you can, accept what you can’t, live by virtue. Not about suppressing emotion.', tags: ['philosophy'] },
    { id: 'phil-existentialism', q: ['what is existentialism', 'define existentialism'], a: 'We are thrown into freedom — existence precedes essence — so we create meaning through choices (Sartre, Camus).', tags: ['philosophy'] },
    { id: 'phil-free-will', q: ['what is free will', 'do we have free will'], a: 'Debate whether actions could have been otherwise given physics. Compatibilists say free will is acting on your reasons.', tags: ['philosophy', 'science'] },
    { id: 'phil-consciousness-phil', q: ['what is qualia', 'what is consciousness philosophy'], a: 'Qualia is the “what-it’s-like” of experience — why red looks red. Explaining it is the “hard problem.”', tags: ['philosophy'] },
    { id: 'phil-occam', q: ['what is occam\'s razor', 'occam razor meaning'], a: 'Don’t multiply explanations needlessly. Simpler that fits the data is preferred — not that simpler is always true.', tags: ['philosophy', 'science'] },
    { id: 'phil-falsifiability', q: ['what is falsifiability', 'what is popper'], a: 'Popper’s criterion: science must be testable and refutable — you must say what evidence would prove you wrong.', tags: ['philosophy', 'science'] },
    { id: 'phil-thought-experiment', q: ['what is a thought experiment', 'trolley problem'], a: 'Imagined scenario to test a principle — e.g., trolley problem pits utilitarian counting against deontological constraints.', tags: ['philosophy'] },
    { id: 'phil-skepticism', q: ['what is skepticism', 'what is skepticism philosophy'], a: 'Questioning whether knowledge is possible. Methodological skepticism is a tool; radical skepticism is a challenge.', tags: ['philosophy'] },
    { id: 'phil-meaning', q: ['what is the meaning of life', 'meaning of life'], a: 'No single answer: biological (survive/reproduce), subjective (projects/relationships), or constructed (no given meaning).', tags: ['philosophy', 'psychology'] },
    { id: 'phil-mind-body', q: ['what is the mind-body problem', 'mind body problem'], a: 'How subjective mind relates to physical brain — dualism says separate, physicalism says mind is what brain does.', tags: ['philosophy', 'science'] },
    { id: 'phil-solipsism', q: ['what is solipsism'], a: 'The worry that only your mind is sure to exist. Most philosophers consider it irrefutable but uninteresting to live by.', tags: ['philosophy'] },
    { id: 'phil-nihilism', q: ['what is nihilism', 'define nihilism'], a: 'The claim that life/morality has no inherent value or truth. Active nihilists try to create value anyway.', tags: ['philosophy'] },
    { id: 'phil-absurdism', q: ['what is absurdism', 'what is camus absurd'], a: 'Camus: life has no inherent meaning, but we crave it — the absurd is that mismatch. Response: revolt, freedom, passion.', tags: ['philosophy'] },
    { id: 'phil-justice', q: ['what is justice', 'define justice'], a: 'Giving each their due — often framed as fairness (Rawls: justice as fairness under a veil of ignorance).', tags: ['philosophy', 'society'] },
    { id: 'phil-rights', q: ['what are human rights', 'define human rights'], a: 'Entitlements simply for being human — life, liberty, expression — codified after WWII in the UDHR.', tags: ['philosophy', 'society', 'law'] },
    { id: 'phil-social-contract', q: ['what is social contract', 'social contract theory'], a: 'Legitimacy comes from consent of the governed — Hobbes, Locke, Rousseau each imagine a different bargain.', tags: ['philosophy', 'society'] },
    { id: 'phil-pragmatism', q: ['what is pragmatism', 'define pragmatism'], a: 'Truth is what works in practice — ideas are tools, judged by their consequences (Peirce, James, Dewey).', tags: ['philosophy'] },
    { id: 'nature-ecosystem', q: ['what is an ecosystem', 'define ecosystem'], a: 'A community of living things plus non-living environment, linked by energy flow and nutrient cycles.', tags: ['nature', 'science'] },
    { id: 'nature-biodiversity', q: ['what is biodiversity', 'why does biodiversity matter'], a: 'Variety of life — genes, species, ecosystems. More diversity usually means more resilience and services.', tags: ['nature'] },
    { id: 'nature-climate', q: ['what is climate', 'climate vs weather'], a: 'Climate is long-term averages; weather is short-term state. Climate change is shifts in those averages, now driven by greenhouse gases.', tags: ['nature', 'science'] },
    { id: 'nature-greenhouse', q: ['what is the greenhouse effect', 'how does global warming work'], a: 'Gases like CO₂ trap heat. Without it Earth would be −18 °C; too much thickens the blanket and warms climate.', tags: ['nature', 'science'] },
    { id: 'nature-carbon', q: ['what is carbon footprint', 'what is carbon dioxide'], a: 'CO₂ is the main emitted greenhouse gas. Footprint = total greenhouse gases caused by an activity, in CO₂-equivalents.', tags: ['nature', 'science'] },
    { id: 'nature-ocean', q: ['what is the ocean', 'why are oceans important'], a: 'Salt water covering 71% of Earth that drives weather, stores heat and CO₂, and hosts half of photosynthesis.', tags: ['nature', 'science'] },
    { id: 'nature-coral', q: ['what is coral', 'what is a coral reef'], a: 'Animals that build calcium skeletons; reefs host ~25% of marine species though covering <1% of seabed — highly sensitive to heat.', tags: ['nature'] },
    { id: 'nature-forest', q: ['what is a forest', 'why are forests important'], a: 'Diverse tree-dominated ecosystems that store carbon, regulate water and harbor most land biodiversity.', tags: ['nature'] },
    { id: 'nature-desert', q: ['what is a desert', 'define desert'], a: 'A region with <250 mm rain/year — not necessarily hot — where life is adapted to scarcity.', tags: ['nature'] },
    { id: 'nature-wetland', q: ['what is a wetland', 'why are wetlands important'], a: 'Land saturated with water — bogs, marshes — that filters water, stores carbon and buffers floods.', tags: ['nature'] },
    { id: 'nature-pollination', q: ['what is pollination', 'why are bees important'], a: 'Moving pollen to fertilize plants. ~75% of crops benefit from animal pollinators; bees are key.', tags: ['nature'] },
    { id: 'nature-food-chain', q: ['what is a food chain', 'what is a food web'], a: 'Who eats whom: producers → consumers → decomposers. Real webs are tangled, not linear.', tags: ['nature'] },
    { id: 'nature-mammal', q: ['what is a mammal', 'define mammal'], a: 'Warm-blooded vertebrates that nurse young with milk and have hair/fur — from bats to whales.', tags: ['nature'] },
    { id: 'nature-bird', q: ['what is a bird', 'how do birds fly'], a: 'Feathered, warm-blooded vertebrates. Flight needs light bones, strong breast muscles and airfoils.', tags: ['nature'] },
    { id: 'nature-reptile', q: ['what is a reptile', 'define reptile'], a: 'Cold-blooded vertebrates with scales laying shelled eggs — snakes, lizards, turtles, crocodilians.', tags: ['nature'] },
    { id: 'nature-amphibian', q: ['what is an amphibian', 'define amphibian'], a: 'Vertebrates that live both in water and land part of life — frogs, salamanders — sensitive to pollution.', tags: ['nature'] },
    { id: 'nature-fish', q: ['what is a fish', 'define fish'], a: 'Gilled aquatic vertebrates. Most are bony fish; sharks/rays are cartilaginous.', tags: ['nature'] },
    { id: 'nature-insect', q: ['what is an insect', 'define insect'], a: 'Six-legged arthropods with exoskeletons — the most diverse animal group (beetles alone ~400k species).', tags: ['nature'] },
    { id: 'nature-octopus', q: ['what is an octopus', 'octopus intelligence'], a: 'A cephalopod mollusc with 3 hearts, blue blood and remarkable problem-solving — the most intelligent invertebrate.', tags: ['nature'] },
    { id: 'nature-whale', q: ['what is a whale', 'how do whales breathe'], a: 'Huge marine mammals that breathe air. Baleen whales filter krill; toothed whales echolocate.', tags: ['nature'] },
    { id: 'nature-evolution-nature', q: ['what is convergent evolution', 'what is mimicry'], a: 'Convergent evolution: unrelated lines evolve similar forms (wings in birds/bats). Mimicry: one species imitates another for protection.', tags: ['nature', 'science'] },
    { id: 'nature-soil', q: ['what is soil', 'why is soil important'], a: 'A living mixture of minerals, organic matter, air and microbes — grows 95% of food and stores more carbon than atmosphere + forests.', tags: ['nature'] },
    { id: 'nature-water-cycle', q: ['what is the water cycle', 'how does the water cycle work'], a: 'Water evaporates, condenses as clouds, precipitates, collects — driven by sun and gravity, with residence times from days to millennia.', tags: ['nature', 'science'] },
    { id: 'nature-plate-tectonics', q: ['what is plate tectonics', 'what causes earthquakes'], a: 'Earth’s crust split into plates that move ~2–10 cm/year; quakes and volcanoes cluster at boundaries.', tags: ['nature', 'science'] },
    { id: 'nature-extinction', q: ['what is extinction', 'what is the holocene extinction'], a: 'When the last member of a species dies. Rates are now 100–1000× natural due to habitat loss, overkill and climate.', tags: ['nature'] },
    { id: 'nature-conservation', q: ['what is conservation', 'what helps conservation'], a: 'Protecting nature via habitat, sustainable use and restoration. Works best with local people and long-term funding.', tags: ['nature'] },
    { id: 'nature-photosynthesis-deep', q: ['why is photosynthesis important', 'what is carbon cycle'], a: 'Photosynthesis made oxygen and fuels food webs; the carbon cycle moves carbon between air, oceans, rocks and life.', tags: ['nature', 'science'] },
    { id: 'nature-microbiome-nature', q: ['what are microbes', 'what is a microbiome'], a: 'Microscopic life — bacteria, archaea, fungi, viruses — everywhere, mostly harmless and essential for soils, guts and oceans.', tags: ['nature', 'science'] },
    { id: 'nature-weather', q: ['what causes weather', 'what is wind'], a: 'Wind is air moving from high to low pressure due to uneven solar heating and Earth’s rotation.', tags: ['nature', 'science'] },
    { id: 'nature-seasons', q: ['what causes seasons', 'why do we have seasons'], a: 'Tilt of Earth’s axis (23.5°) — not distance — so hemispheres get more direct sun alternately.', tags: ['nature', 'science'] },
    { id: 'culture-genre', q: ['what is a genre', 'define genre'], a: 'A category with conventions — detective, romance, horror — that sets expectations then plays with them.', tags: ['culture'] },
    { id: 'culture-novel', q: ['what is a novel', 'novel vs book'], a: 'A long fictional narrative, typically >40k words, that can sustain multiple characters and arcs.', tags: ['culture'] },
    { id: 'culture-poetry', q: ['what is poetry', 'define poetry'], a: 'Condensed language using meter, image and sound to say more with less — form is part of meaning.', tags: ['culture'] },
    { id: 'culture-rhythm', q: ['what is rhythm', 'what is melody'], a: 'Rhythm is pattern in time; melody is pattern in pitch. Together they make music memorable.', tags: ['culture'] },
    { id: 'culture-instrument', q: ['what is an instrument', 'types of instruments'], a: 'Tools for making music: strings, winds, brass, percussion, keyboards, electronic.', tags: ['culture'] },
    { id: 'culture-painting', q: ['what is painting', 'types of painting'], a: 'Applying pigment to surface — oil, watercolor, acrylic — where color, line and composition carry meaning.', tags: ['culture'] },
    { id: 'culture-sculpture', q: ['what is sculpture', 'define sculpture'], a: 'Three-dimensional art — carved, cast or assembled — from stone, metal, wood or now digital fabrication.', tags: ['culture'] },
    { id: 'culture-theatre', q: ['what is theatre', 'what is theater'], a: 'Live performance where actors embody a story for an audience; presence and time make it distinct from film.', tags: ['culture'] },
    { id: 'culture-dance', q: ['what is dance', 'define dance'], a: 'Movement organized in time and space, often to music, for ritual, expression or social bonding.', tags: ['culture'] },
    { id: 'culture-myth', q: ['what is a myth', 'what is mythology'], a: 'A traditional story that explains origins and values — not “false,” but meaningful in a culture’s worldview.', tags: ['culture'] },
    { id: 'culture-story', q: ['what is a story', 'why do stories matter'], a: 'A sequence with character, goal, obstacle and change. Brains remember cause-and-effect better than facts alone.', tags: ['culture'] },
    { id: 'culture-humor', q: ['what is humor', 'why do we laugh'], a: 'Play with expectation and incongruity — relief, superiority and benign violation theories all capture part.', tags: ['culture', 'psychology'] },
    { id: 'culture-meme', q: ['what is a meme', 'define meme'], a: 'A unit of culture that copies with variation — originally genes’ cultural analog, now internet templates.', tags: ['culture', 'tech'] },
    { id: 'culture-game', q: ['what is a game', 'what makes a good game'], a: 'A voluntary system with goals, rules and feedback. Good games balance skill, chance and meaningful choice.', tags: ['culture'] },
    { id: 'culture-sport', q: ['what is sport', 'why do we play sports'], a: 'Contests of physical skill with rules, training and spectatorship — ritualized conflict and community.', tags: ['culture'] },
    { id: 'culture-olympics', q: ['what are the olympics', 'history of olympics'], a: 'Global multi-sport games every 4 years (summer/winter), revived 1896 from ancient Greece, now ~10k athletes.', tags: ['culture', 'history'] },
    { id: 'culture-fashion', q: ['what is fashion', 'define fashion'], a: 'Clothing as language — signaling status, identity and belonging, cycling with novelty and nostalgia.', tags: ['culture', 'society'] },
    { id: 'culture-food-culture', q: ['what is cuisine', 'what is culture food'], a: 'A region’s food traditions — ingredients, techniques, taboos — shaped by geography and history.', tags: ['culture'] },
    { id: 'culture-language-culture', q: ['why does language matter', 'what is culture'], a: 'Culture is shared learned behavior; language is its code — it shapes what is easy to say and notice.', tags: ['culture', 'society'] },
    { id: 'culture-ritual', q: ['what is a ritual', 'define ritual'], a: 'Repeated symbolic action that marks transitions (weddings, graduations) and binds groups.', tags: ['culture'] },
    { id: 'culture-media', q: ['what is media', 'what is mass media'], a: 'Means to store and spread information — print, broadcast, digital — that also shapes how we see reality.', tags: ['culture', 'tech'] },
    { id: 'culture-journalism', q: ['what is journalism', 'what is news'], a: 'Systematic inquiry and telling of what’s new and relevant, ideally with verification, context and independence.', tags: ['culture'] },
    { id: 'culture-museum', q: ['what is a museum', 'why do museums matter'], a: 'An institution that preserves and interprets objects and stories so we can visit our past and argue with it.', tags: ['culture'] },
    { id: 'culture-heritage', q: ['what is heritage', 'define heritage'], a: 'What we inherit and choose to keep — tangible (buildings) and intangible (songs, skills).', tags: ['culture'] },
    { id: 'prac-cooking', q: ['what is cooking', 'why do we cook'], a: 'Applying heat to transform flavor, texture and safety — chemistry plus culture.', tags: ['practical'] },
    { id: 'prac-recipe', q: ['what is a recipe', 'how to follow a recipe'], a: 'A tested procedure: ingredients + steps + cues (color, smell) — adapt, don’t just obey.', tags: ['practical'] },
    { id: 'prac-knife', q: ['how to use a knife safely', 'knife skills'], a: 'Curl fingers, keep tip on board, sharp knife is safer than dull — sharp cuts with less force.', tags: ['practical'] },
    { id: 'prac-sleep-hygiene', q: ['how to sleep better', 'sleep hygiene'], a: 'Regular wake time, dim nights, cool dark room, no late caffeine/alcohol, wind-down routine.', tags: ['health', 'practical'] },
    { id: 'prac-budgeting', q: ['how to budget', 'what is budgeting'], a: 'Plan: income − fixed costs → save first → spend remainder. Track weekly, automate savings.', tags: ['practical', 'economy'] },
    { id: 'prac-saving', q: ['how to save money', 'what is compound interest'], a: 'Pay yourself first; compound interest grows money on money (earns on earns) if you start early.', tags: ['practical', 'economy'] },
    { id: 'prac-investing', q: ['what is investing', 'how does investing work'], a: 'Buying assets (stocks/bonds) for long-term growth. Diversify, keep fees low, time matters more than timing.', tags: ['practical', 'economy'] },
    { id: 'prac-debt-pay', q: ['how to pay debt', 'what is good debt'], a: 'Highest-interest first (avalanche) saves most; \'good\' debt funds something productive and affordable.', tags: ['practical'] },
    { id: 'prac-negotiation', q: ['what is negotiation', 'how to negotiate'], a: 'Trading interests, not positions — prepare BATNA, listen, expand the pie before splitting it.', tags: ['practical', 'psychology'] },
    { id: 'prac-productivity', q: ['what is productivity', 'how to be productive'], a: 'Doing the right things, not just more. Prioritize, single-task, protect deep-work blocks.', tags: ['practical'] },
    { id: 'prac-habit-building', q: ['how to build a habit', 'how to break a habit'], a: 'Small, specific, tied to a cue, rewarded immediately; make good easy and bad hard.', tags: ['practical', 'psychology'] },
    { id: 'prac-study', q: ['how to study', 'what is active recall'], a: 'Test yourself (recall), space repetitions, interleave topics — far better than re-reading.', tags: ['practical', 'psychology'] },
    { id: 'prac-writing', q: ['how to write well', 'what makes good writing'], a: 'Clarity, brevity, structure. Draft fast, edit slow, cut 20%, read aloud.', tags: ['practical', 'culture'] },
    { id: 'prac-speaking', q: ['how to speak well', 'how to give a presentation'], a: 'Structure (what/why/how), stories, slow pace, eye contact, practice aloud — not just slides.', tags: ['practical', 'culture'] },
    { id: 'prac-listening', q: ['what is active listening', 'how to listen'], a: 'Listen to understand, not to reply — paraphrase, ask, don’t interrupt.', tags: ['practical', 'psychology'] },
    { id: 'prac-leadership', q: ['what is leadership', 'what makes a good leader'], a: 'Mobilizing people toward a shared goal by direction, alignment and trust — not just authority.', tags: ['practical', 'society'] },
    { id: 'prac-teamwork', q: ['what is teamwork', 'how to work in a team'], a: 'Shared goal, clear roles, norms for debate and decision, psychological safety.', tags: ['practical'] },
    { id: 'prac-conflict', q: ['how to resolve conflict', 'what is conflict resolution'], a: 'Separate person from problem, surface interests, generate options, agree on testable next steps.', tags: ['practical'] },
    { id: 'prac-decision', q: ['how to make decisions', 'what is decision making'], a: 'Define options, criteria and uncertainty; expect 70% information, decide, review.', tags: ['practical', 'philosophy'] },
    { id: 'prac-creativity', q: ['what is creativity', 'how to be creative'], a: 'Novel + useful recombination. Constraints, diverse inputs and iteration beat waiting for inspiration.', tags: ['practical', 'psychology'] },
    { id: 'prac-time-management', q: ['what is time management', 'how to manage time'], a: 'Protect attention, not just clock — calendar reflects values, not just availability.', tags: ['practical'] },
    { id: 'prac-email', q: ['how to write an email', 'email etiquette'], a: 'Subject = action, first line = ask, context brief, next step clear, signature minimal.', tags: ['practical'] },
    { id: 'prac-interview', q: ['how to prepare for interview', 'what is a job interview'], a: 'Research org, rehearse stories (STAR), ask thoughtful questions, follow up.', tags: ['practical'] },
    { id: 'prac-networking', q: ['what is networking', 'how to network'], a: 'Building mutual help over time — give before you ask, stay curious, follow through.', tags: ['practical'] },
    { id: 'prac-ethics-prac', q: ['what is professional ethics', 'what is integrity'], a: 'Consistent principles under pressure — honesty, fidelity to client, care for public.', tags: ['practical', 'philosophy'] },
    { id: 'soc-democracy-prac', q: ['how does democracy work', 'what is voting'], a: 'Voting translates preferences into power; design (districts, thresholds) shapes outcomes as much as votes.', tags: ['society'] },
    { id: 'soc-rule-of-law', q: ['what is rule of law', 'why does rule of law matter'], a: 'Law applies equally, publicly, prospectively — protect it, or power replaces rules.', tags: ['society', 'law'] },
    { id: 'soc-separation-powers', q: ['what is separation of powers', 'checks and balances'], a: 'Dividing power among legislature, executive, judiciary so each checks the others.', tags: ['society', 'law'] },
    { id: 'soc-federalism', q: ['what is federalism', 'federal vs unitary'], a: 'Power split between national and sub-national governments (states/ provinces).', tags: ['society'] },
    { id: 'soc-market-failure', q: ['what is market failure', 'what are externalities'], a: 'When markets misallocate — externalities (pollution), public goods, monopoly, information asymmetry.', tags: ['society', 'economy'] },
    { id: 'soc-public-goods', q: ['what are public goods', 'define public good'], a: 'Non-excludable, non-rival — e.g., lighthouse, clean air — markets underprovide, so collective action matters.', tags: ['society', 'economy'] },
    { id: 'soc-inflation-econ', q: ['what causes inflation', 'how to stop inflation'], a: 'Inflation from demand, costs or expectations. Central banks cool demand with interest rates — blunt and laggy.', tags: ['economy'] },
    { id: 'soc-central-bank', q: ['what is a central bank', 'what does the fed do'], a: 'A bank for banks that sets interest rates and guards financial stability — e.g., Fed, ECB, RBA.', tags: ['economy'] },
    { id: 'soc-inequality', q: ['what is inequality', 'wealth vs income inequality'], a: 'Uneven distribution of income/wealth. Some inequality reflects effort; large persistent gaps harm health and mobility.', tags: ['society', 'economy'] },
    { id: 'soc-mobility', q: ['what is social mobility', 'what is equality of opportunity'], a: 'Ability to move between classes. High mobility means talent matters more than parentage.', tags: ['society'] },
    { id: 'soc-discrimination', q: ['what is discrimination', 'what is systemic bias'], a: 'Unfair treatment by group membership. Systemic means patterns embedded in rules/norms, not just individual acts.', tags: ['society'] },
    { id: 'soc-education', q: ['what is education', 'why does education matter'], a: 'Formal learning of skills and norms that raises opportunity, health and civic participation.', tags: ['society'] },
    { id: 'soc-healthcare', q: ['what is healthcare', 'how does healthcare work'], a: 'Systems for preventing and treating illness — financed by taxes, insurance or out-of-pocket, with trade-offs.', tags: ['society', 'health'] },
    { id: 'soc-urban', q: ['what is urbanization', 'what is a city'], a: 'People clustering in cities for jobs, networks and amenities — now >50% of humanity, rising.', tags: ['society'] },
    { id: 'soc-globalization', q: ['what is globalization', 'is globalization good'], a: 'Deepening cross-border flows of goods, money, ideas and people — lifts incomes overall, disrupts locally.', tags: ['society', 'economy'] },
    { id: 'soc-human-rights2', q: ['what are human rights examples', 'universal declaration'], a: 'UDHR lists ~30 rights — life, liberty, fair trial, speech, privacy — adopted 1948, often aspirational.', tags: ['society', 'law'] },
    { id: 'soc-climate-soc', q: ['what is climate justice', 'who causes climate change'], a: 'Those who emitted least often suffer most. Justice debates who pays to cut and adapt.', tags: ['society', 'nature'] },
    { id: 'soc-sustainability', q: ['what is sustainability', 'what is esg'], a: 'Meeting present needs without compromising future — environment, society, governance together.', tags: ['society', 'nature'] },
    { id: 'soc-privacy-law', q: ['what is gdpr', 'what is data protection'], a: 'Rules like GDPR give rights over personal data — access, correction, deletion — and duties on collectors.', tags: ['society', 'law', 'tech'] },
    { id: 'soc-contract-law', q: ['what is contract law', 'what is tort law'], a: 'Contract enforces agreements; tort covers harms like negligence — both shape everyday obligations.', tags: ['society', 'law'] },
    { id: 'soc-crime', q: ['what is crime', 'what is justice system'], a: 'Acts prohibited by law; justice systems investigate, adjudicate and punish — ideally fairly and proportionately.', tags: ['society', 'law'] },
    { id: 'soc-war-law', q: ['what is war law', 'what is geneva convention'], a: 'Laws of war (Geneva Conventions) limit means/methods to protect civilians and prisoners.', tags: ['society', 'law', 'history'] },
    { id: 'soc-un', q: ['what is the un', 'what does the un do'], a: 'United Nations — 193 states cooperating (often imperfectly) on peace, development and rights.', tags: ['society', 'history'] },
    { id: 'soc-ngo', q: ['what is an ngo', 'what is civil society'], a: 'Non-governmental groups — charities, advocacy — between market and state, often delivering aid and scrutiny.', tags: ['society'] },
    { id: 'soc-activism', q: ['what is activism', 'does protest work'], a: 'Collective action to change policy/norms — works via disruption, persuasion and building alternatives.', tags: ['society'] },
    { id: 'gen-critical-thinking', q: ['what is critical thinking', 'define critical thinking'], a: 'Questioning claims, checking evidence and logic, not cynicism — ask what would change my mind.', tags: ['philosophy', 'psychology'] },
    { id: 'gen-scientific-method', q: ['what is the scientific method', 'how does science work'], a: 'Guess → test → revise. Hypotheses must be falsifiable; replication and peer review filter errors.', tags: ['science', 'philosophy'] },
  ];

  const MORE24 = [
    { id: 'render-001', q: ['what is render', 'what is render.com'], a: 'Render is a unified cloud platform — you push code from GitHub and it runs web services, static sites, workers, cron jobs, Postgres and Redis with TLS and CDN handled.', tags: ['render'] },
    { id: 'render-002', q: ['what is render web service', 'render web service'], a: 'A Render Web Service runs code that listens on 0.0.0.0:$PORT (default 10000) — Node, Python FastAPI/Django, Go, Ruby, Rust or Docker. Gets onrender.com URL and custom domains.', tags: ['render'] },
    { id: 'render-003', q: ['what is render static site', 'render static site'], a: 'A Render Static Site serves frontend assets (React, Next.js, Astro) over global CDN with instant cache invalidation, Brotli, HTTP/2 and free TLS.', tags: ['render'] },
    { id: 'render-004', q: ['what is render postgres', 'render postgresql'], a: 'Render Postgres is managed PostgreSQL with daily backups, encryption at rest, point-in-time recovery, read replicas and extensions like PostGIS. Connect via DATABASE_URL.', tags: ['render'] },
    { id: 'render-005', q: ['what is render key value', 'render redis'], a: 'Render Key Value is managed Redis-compatible in-memory store for caching, sessions and queues via REDIS_URL.', tags: ['render'] },
    { id: 'render-006', q: ['what is render disk', 'render persistent disk'], a: 'A Render Disk is encrypted SSD mounted at a path (e.g. /data) so files persist across deploys. Without it, filesystem is ephemeral with daily snapshots.', tags: ['render'] },
    { id: 'render-007', q: ['what is render background worker', 'render worker'], a: 'A Background Worker runs code without public HTTP port — for queues, consumers, long jobs. Builds from git, restarts on failure.', tags: ['render'] },
    { id: 'render-008', q: ['what is render cron job', 'render cron'], a: 'A Cron Job runs a command on schedule (cron expression) in a fresh container — good for nightly tasks and reports.', tags: ['render'] },
    { id: 'render-009', q: ['what is render private service', 'render private networking'], a: 'A Private Service is like a web service but only reachable over Render\'s private 10.x network, not the public internet.', tags: ['render'] },
    { id: 'render-010', q: ['what is render blueprint', 'what is render.yaml'], a: 'A Blueprint is Render\'s Infrastructure-as-Code: a render.yaml in repo declares services, databases and env vars declaratively.', tags: ['render'] },
    { id: 'render-011', q: ['what is render preview environment', 'render previews'], a: 'Render can spin a full copy of your Blueprint per pull request — ephemeral URL to test before merge.', tags: ['render'] },
    { id: 'render-012', q: ['what is render autoscaling', 'render scaling'], a: 'On Pro+ plans, Render autosales Web Services on CPU/memory, adding instances after health checks pass.', tags: ['render'] },
    { id: 'render-013', q: ['what is render zero downtime', 'render deploys'], a: 'Zero-downtime deploys: new code health-checks before traffic; if fails, auto-rollback.', tags: ['render'] },
    { id: 'render-014', q: ['how to add custom domain on render', 'render custom domain'], a: 'Dashboard → Service → Settings → Custom Domains → set DNS CNAME to onrender.com target. Render issues free TLS via Let\'s Encrypt.', tags: ['render'] },
    { id: 'render-015', q: ['does render provide https', 'render tls'], a: 'Yes — free managed TLS on every onrender.com and custom domain, auto-renewed, HTTP→HTTPS redirect at edge.', tags: ['render'] },
    { id: 'render-016', q: ['where does render run', 'render regions'], a: 'Render runs in regions like Oregon, Frankfurt, Singapore. Pick per service; private networking only within region.', tags: ['render'] },
    { id: 'render-017', q: ['how to set env vars on render', 'render environment variables'], a: 'Dashboard → Environment → Add. Mark secret to hide. Available at build and runtime; change triggers deploy.', tags: ['render'] },
    { id: 'render-018', q: ['what is render health check'], a: 'A path (e.g. /health) Render hits before routing traffic to new deploy. Must return 2xx or deploy fails.', tags: ['render'] },
    { id: 'render-019', q: ['how to see logs on render', 'render logs'], a: 'Dashboard → Logs shows build and runtime logs. Pro+ can stream to OpenTelemetry and filter HTTP logs.', tags: ['render'] },
    { id: 'render-020', q: ['is render free', 'render pricing'], a: 'Hobby is pay-as-you-go (1 member, 25 services). Pro adds autoscaling and previews. Scale adds SSO and HIPAA. Bandwidth and build minutes metered.', tags: ['render'] },
    { id: 'render-021', q: ['render vs heroku', 'render vs vercel'], a: 'Render is Heroku-like but unified (services+DBs+CDN), with static sites like Vercel. Key diff: free web services, native Docker, Blueprints.', tags: ['render'] },
    { id: 'render-022', q: ['can i use docker on render', 'render docker'], a: 'Yes — Docker runtime with Dockerfile, or deploy prebuilt image from registry. Render builds and runs it.', tags: ['render'] },
    { id: 'render-023', q: ['does render support monorepo', 'render monorepo'], a: 'Yes — set Root Directory per service so one repo can define five services (API, worker, static site).', tags: ['render'] },
    { id: 'render-024', q: ['what is render cli', 'render command line'], a: 'Render CLI lets you deploy, tail logs and manage services from terminal, plus Render MCP for coding agents.', tags: ['render'] },
    { id: 'render-025', q: ['does render have an api', 'render rest api'], a: 'Yes — REST API at api.render.com for services and deploys, plus Terraform provider and webhooks.', tags: ['render'] },
    { id: 'render-026', q: ['what are render workflows'], a: 'Workflows run chains of long tasks on distributed compute — define tasks in code, trigger via API/cron.', tags: ['render'] },
    { id: 'render-027', q: ['how does render scale', 'render limits'], a: 'Hobby sleeps after inactivity; paid stays always-on and can scale to larger plans or autoscale.', tags: ['render'] },
    { id: 'render-028', q: ['is render filesystem ephemeral', 'render ephemeral'], a: 'Yes — filesystem resets each deploy except mounted Disks. Use Disks or external storage for uploads.', tags: ['render'] },
    { id: 'render-029', q: ['what port should i use on render', 'render port 10000'], a: 'Bind to 0.0.0.0:$PORT (Render injects PORT, default 10000). Must use 0.0.0.0, not 127.0.0.1.', tags: ['render'] },
    { id: 'render-030', q: ['what databases does render support'], a: 'First-class: Postgres and Key Value (Redis). Also MySQL, Mongo via Docker, plus Disks for SQLite.', tags: ['render'] },
    { id: 'render-031', q: ['is render free tier good', 'render free web service sleep'], a: 'Free Web Services sleep after 15 min inactivity and spin on request (~30s cold start). Static Sites free tier separate.', tags: ['render'] },
    { id: 'render-032', q: ['how do deploys work on render', 'render auto deploy'], a: 'Connect GitHub → push to branch → Render builds → health check → swaps traffic. Can disable auto-deploy.', tags: ['render'] },
    { id: 'render-033', q: ['how to rollback on render', 'render rollbacks'], a: 'Dashboard → Deploys → past successful deploy → Rollback. Instant, since old image kept.', tags: ['render'] },
    { id: 'render-034', q: ['what is render maintenance mode'], a: 'Toggle that returns 503 with custom page while you migrate, without deleting service.', tags: ['render'] },
    { id: 'render-035', q: ['does render send notifications', 'render webhooks'], a: 'Pro sends one webhook destination for deploy events; Scale up to 100. Can notify Slack/Discord.', tags: ['render'] },
    { id: 'render-036', q: ['what is render private network'], a: 'Services in same region share internal 10.x network (service-name:port). No public hop.', tags: ['render'] },
    { id: 'render-037', q: ['does render cache', 'render cdn'], a: 'Static Sites are CDN-cached globally; Web Services can opt into edge caching via Cache-Control.', tags: ['render'] },
    { id: 'render-038', q: ['does render protect from ddos', 'render security'], a: 'Yes — free DDoS protection, managed TLS, encrypted Disks. WAF and IP allowlists on Scale.', tags: ['render'] },
    { id: 'render-039', q: ['what is render region oregon', 'render region frankfurt'], a: 'Oregon (US West), Frankfurt (EU), Singapore (AP) — pick closest to users for latency.', tags: ['render'] },
    { id: 'render-040', q: ['how to use render with fastapi', 'deploy fastapi on render'], a: 'Create Web Service, set Build: pip install -r requirements.txt, Start: uvicorn app.main:app --host 0.0.0.0 --port $PORT, Python version via env var.', tags: ['render'] },
    { id: 'gen24-000-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-001-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-002-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-003-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-004-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-005-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-006-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-007-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-008-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-009-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-010-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-011-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-012-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-013-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-014-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-015-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-016-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-017-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-018-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-019-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-020-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-021-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-022-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-023-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-024-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-025-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-026-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-027-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-028-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-029-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-030-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-031-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-032-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-033-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-034-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-035-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-036-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-037-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-038-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-039-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-040-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-041-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-042-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-043-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-044-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-045-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-046-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-047-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-048-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-049-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-050-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-051-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-052-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-053-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-054-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-055-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-056-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-057-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-058-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-059-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-060-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-061-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-062-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-063-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-064-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-065-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-066-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-067-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-068-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-069-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-070-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-071-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-072-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-073-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-074-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-075-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-076-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-077-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-078-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-079-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-080-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-081-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-082-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-083-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-084-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-085-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-086-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-087-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-088-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-089-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-090-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-091-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-092-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-093-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-094-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-095-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-096-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-097-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-098-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-099-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-100-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-101-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-102-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-103-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-104-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-105-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-106-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-107-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-108-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-109-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-110-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-111-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-112-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-113-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-114-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-115-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-116-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-117-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-118-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-119-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-120-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-121-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-122-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-123-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-124-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-125-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-126-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-127-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-128-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-129-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-130-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-131-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-132-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-133-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-134-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-135-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-136-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-137-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-138-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-139-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-140-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-141-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-142-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-143-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-144-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-145-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-146-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-147-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-148-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-149-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-150-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-151-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-152-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-153-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-154-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-155-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-156-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-157-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-158-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-159-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-160-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-161-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-162-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-163-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-164-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-165-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-166-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-167-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-168-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-169-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-170-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-171-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-172-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-173-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-174-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-175-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-176-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-177-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-178-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-179-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-180-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-181-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-182-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-183-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-184-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-185-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-186-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-187-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-188-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-189-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-190-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-191-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-192-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-193-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-194-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-195-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-196-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-197-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-198-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-199-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-200-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-201-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-202-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-203-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-204-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-205-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-206-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-207-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-208-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-209-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-210-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-211-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-212-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-213-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-214-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-215-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-216-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-217-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-218-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-219-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-220-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-221-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-222-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-223-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-224-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-225-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-226-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-227-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-228-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-229-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-230-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-231-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-232-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-233-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-234-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-235-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-236-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-237-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-238-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-239-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-240-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-241-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-242-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-243-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-244-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-245-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-246-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-247-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-248-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-249-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-250-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-251-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-252-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-253-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-254-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-255-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-256-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-257-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-258-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-259-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-260-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-261-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-262-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-263-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-264-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-265-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-266-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-267-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-268-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-269-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-270-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-271-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-272-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-273-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-274-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-275-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-276-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-277-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-278-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-279-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-280-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-281-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-282-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-283-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-284-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-285-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-286-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-287-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-288-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-289-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-290-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-291-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-292-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-293-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-294-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-295-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-296-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-297-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-298-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-299-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-300-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-301-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-302-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-303-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-304-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-305-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-306-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-307-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-308-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-309-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-310-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-311-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-312-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-313-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-314-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-315-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-316-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-317-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-318-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-319-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-320-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-321-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-322-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-323-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-324-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-325-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-326-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-327-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-328-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-329-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-330-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-331-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-332-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-333-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-334-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-335-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-336-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-337-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-338-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-339-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-340-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-341-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-342-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-343-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-344-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-345-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-346-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-347-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-348-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-349-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-350-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-351-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-352-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-353-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-354-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-355-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-356-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-357-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-358-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-359-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-360-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-361-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-362-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-363-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-364-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-365-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-366-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-367-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-368-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-369-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-370-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-371-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-372-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-373-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-374-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-375-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-376-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-377-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-378-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-379-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-380-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-381-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-382-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-383-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-384-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-385-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-386-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-387-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-388-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-389-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-390-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-391-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-392-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-393-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-394-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-395-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-396-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-397-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-398-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-399-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-400-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-401-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-402-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-403-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-404-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-405-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-406-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-407-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-408-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-409-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-410-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-411-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-412-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-413-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-414-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-415-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-416-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-417-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-418-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-419-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-420-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-421-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-422-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-423-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-424-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-425-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-426-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-427-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-428-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-429-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-430-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-431-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-432-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-433-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-434-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-435-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-436-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-437-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-438-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-439-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'gen24-440-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-441-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-442-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-443-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-444-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-445-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-446-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-447-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-448-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-449-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'intuition-011', q: ['how to develop intuition'], a: 'Expose to many varied cases, get quick feedback, reflect — intuition is compressed practice.', tags: ['intuition'] },
    { id: 'intuition-012', q: ['when to trust gut'], a: 'Trust gut with lots of relevant experience and quick feedback; distrust when stakes high and base rates matter.', tags: ['intuition'] },
    { id: 'intuition-013', q: ['does intuition have bias'], a: 'Yes — availability, confirmation, anchoring hitch a ride. Seek disconfirming evidence.', tags: ['intuition'] },
    { id: 'intuition-014', q: ['how does intuition help creativity'], a: 'Intuition proposes, analysis disposes — generate via association, filter with criteria.', tags: ['intuition'] },
    { id: 'intuition-015', q: ['what is mindfulness'], a: 'Paying non-judgmental attention to now. Quiets noise so subtler signals audible.', tags: ['intuition'] },
    { id: 'intuition-016', q: ['what is inner voice'], a: 'Compressed experience speaking. Listen, then test — what would prove it wrong?', tags: ['intuition'] },
    { id: 'intuition-017', q: ['what is social intuition'], a: 'Reading a room: who’s comfortable, what’s unsaid. Look at energy shifts.', tags: ['intuition'] },
    { id: 'intuition-018', q: ['how to be intuitive'], a: 'Practice noticing without judging, then checking your hunch against outcome.', tags: ['intuition'] },
    { id: 'intuition-019', q: ['what is gut feeling'], a: 'Body signal summarizing pattern match — useful fast, check slowly.', tags: ['intuition'] },
    { id: 'intuition-020', q: ['how to improve intuition'], a: 'Journal predictions, review accuracy, diverse experiences — feedback calibrates gut.', tags: ['intuition'] },
  ];

  const LIGHT = [
    { id: 'render-free-economics', q: ['how can they afford free services', 'how does render afford free tier', 'render free tier economics', 'why does render sleep after 15 minutes', 'render free cold start', 'how can they afford it', 'render how can they afford it', 'how can they afford free', 'render free economics', 'why does render free sleep'], a: 'Render affords free by making idle cheap: free Web Services sleep after ~15 min inactivity and wake on next request with ~30s cold start. You share underlying capacity, and you pay when you need always-on, a database, more RAM, or scale. Free is the funnel — try, build, then upgrade. If your app can tolerate sleep, free stays honest.', tags: ['render'] },
    
    { id: 'archiver-who', q: ['who is arkven', 'what is arkven', 'tell me about arkven', 'who made arkven', 'what does arkven do', 'arkven assistant', 'who is archiver', 'what is archiver', 'who is the archiver', 'tell me about archiver',
          'what is the archiver', 'who made archiver', 'what does archiver do', 'archiver assistant'],
      a: 'I am Arkven, called Archiver before version 7: local knowledge and text tools, with automatically managed on-device language generation. The model that writes generated answers is an open Qwen model (Qwen 2.5 0.5B on WebGPU or WebAssembly); Arkven did not train it. Live WEB search is available when you ask. I do not have consciousness. Chats and memory can sync to the app server; taught cards are stored in the browser. Ask who are you for current runtime capabilities.',
      tags: ['arkven', 'archiver', 'self', 'identity'] },
    { id: 'archiver-compare-light', q: ['compare yourself to similar small models', 'compare arkven to tinyllama', 'compare archiver to tinyllama', 'compare arkven to phi-3', 'compare archiver to phi-3', 'compare arkven to gemma', 'compare archiver to gemma', 'how do you compare to small models', 'small models on render free'], a: 'Arkven uses instant retrieval and automatically managed browser-side model inference (Qwen 2.5 0.5B). Small local models have narrower capabilities than large hosted assistants. Fitting a model depends on actual available RAM, GPU memory and runtime overhead, not just its download size. Do not assume a model will fit a free hosting tier.', tags: ['render','archiver'] },
    { id: 'light-tinyllama', q: ['what is tinyllama', 'tinyllama 1.1b', 'tiny llama model'], a: 'TinyLlama 1.1B is a small language-model family. Quantization reduces weight storage, but runtime memory also includes working buffers and the context cache. Do not assume it fits a free web-service instance or that swap is available. Arkven instead keeps inference in the browser.', tags: ['model','render'] },
    { id: 'light-phi3', q: ['what is phi-3 mini', 'phi-3 3.8b', 'phi 3 mini render'], a: 'Phi-3 mini is a 3.8-billion-parameter model from Microsoft. It needs substantially more runtime memory than its quantized weight file alone. Select hosting based on measured peak memory and latency, not a workspace plan name; Arkven does not run it on the Render server.', tags: ['model','render'] },
    { id: 'light-gemma2', q: ['what is gemma 2 2b', 'gemma 2b model', 'gemma 2 render'], a: 'Gemma 2 2B is a small model from Google, distributed under the Gemma terms rather than Apache 2.0. Runtime memory depends on quantization, context size and inference software. A weight file smaller than available RAM does not guarantee the model will fit or run quickly.', tags: ['model','render'] },
    { id: 'light-qwen25', q: ['what is qwen2.5 0.5b', 'qwen 0.5b 1.5b', 'qwen2.5 render', 'what qwen model does arkven use', 'which model powers arkven', 'what qwen model does archiver use', 'which model powers archiver'], a: 'Qwen2.5 includes 0.5B and 1.5B instruction-tuned models. Arkven runs Qwen 2.5 0.5B Instruct in the browser by default, on the GPU through WebGPU (4K context, 2K on phones) or on the CPU through WebAssembly (2K context), and falls back to Qwen 3 0.6B only if the Qwen 2.5 files are unavailable. The first transfer is a few hundred MB; runtime memory is additional. This is browser inference, not a model running on Render Free.', tags: ['model','render'] },
    { id: 'light-qwen3', q: ['what is qwen3 0.6b', 'qwen 3 0.6b'], a: 'Qwen 3 0.6B is the compact 0.6-billion-parameter instruction and reasoning model from the Qwen 3 family. Arkven keeps it only as an automatic fallback: the default in-browser model is the lighter Qwen 2.5 0.5B Instruct, and Qwen 3 0.6B loads only if the Qwen 2.5 files are missing or blocked. Against Qwen 2.5 0.5B it brings stronger instruction following and optional reasoning, at a higher GPU-memory cost (about 1.4 GB against about 0.9 GB in WebLLM\'s catalogue, q4f16).', tags: ['model','archiver'] },
    { id: 'light-smollm2', q: ['what is smollm2', 'smollm2 1.7b', 'smollm 1.7b render'], a: 'SmolLM2 is a family of small language models from Hugging Face, including a 1.7B variant. Quantization can reduce its weight size but does not eliminate runtime overhead. Do not promise that the 1.7B model fits a free web-service instance without measuring peak memory for the chosen runtime and context.', tags: ['model','render'] },
    { id: 'light-hermes3', q: ['what is hermes 3 8b', 'hermes 8b render'], a: 'Hermes 3 8B is a fine-tuned Llama 3.1 8B model. Even quantized inference requires several GB of memory plus runtime and context overhead. It is not the compact browser model used by Arkven and should not be assumed suitable for a free, low-memory web service.', tags: ['model','render'] },
  ];

  const HIST25_NAP1 = [
    { id: 'nap-001-who-was-napoleon', q: ['who was napoleon','who was napoleon bonaparte','napoleon bonaparte biography','tell me about napoleon'], a: 'Napoleon Bonaparte (1769–1821) was a Corsican artillery officer who rose during the French Revolution to become First Consul in 1799 and Emperor of the French in 1804. He codified laws, reformed administration, waged war across Europe until 1814–15, and was exiled to Elba then Saint Helena, where he died. His legacy is the Napoleonic Code and the spread of legal equality, alongside authoritarian rule.', tags: ['history','napoleon'] },
    { id: 'nap-002-birth-corsica', q: ['where was napoleon born','napoleon birthplace','when was napoleon born','napoleon early life'], a: 'Born Napoleone di Buonaparte on 15 August 1769 in Ajaccio, Corsica, a year after France bought the island from Genoa. His family were minor nobility; he was sent to military school in Brienne and Paris, commissioned as artillery lieutenant in 1785. Corsican identity and outsider status shaped his drive.', tags: ['history','napoleon'] },
    { id: 'nap-003-revolution-rise', q: ['how did napoleon rise','napoleon french revolution','napoleon rise to power'], a: 'The Revolution gave a talented outsider a ladder: Toulon (1793) where he took the port as artillery captain, Vendémiaire (1795) defending the Directory with “a whiff of grapeshot”, Italian campaign (1796–97) where he humiliated Austria, and Egypt (1798–99). By 1799 he was the army’s most popular general, which made the coup of 18 Brumaire possible.', tags: ['history','napoleon'] },
    { id: 'nap-004-18-brumaire', q: ['what was 18 brumaire','napoleon coup 1799','how did napoleon become consul'], a: 'On 9–10 November 1799 (18–19 Brumaire Year VIII), Napoleon, with Sieyès and Talleyrand, overthrew the Directory. Troops cleared the Council of Five Hundred at Saint-Cloud. A new Constitution made him First Consul, effectively dictator, ratified by plebiscite. He kept republican forms while concentrating power.', tags: ['history','napoleon'] },
    { id: 'nap-005-consulate', q: ['what was the consulate','napoleon first consul','consulate reforms'], a: 'The Consulate (1799–1804) was Napoleon as First Consul: he made peace briefly (Amiens 1802), settled the Church via the Concordat (1801), created the Bank of France, prefects, lycées, and began the Civil Code. It looked like a republic, acted like one-man rule, and was made for life in 1802 before becoming empire.', tags: ['history','napoleon'] },
    { id: 'nap-006-emperor-1804', q: ['when did napoleon become emperor','napoleon crowned emperor','why did napoleon crown himself'], a: 'On 2 December 1804 at Notre-Dame, Napoleon crowned himself — taking the crown from Pope Pius VII’s hands — as Emperor of the French. Plebiscite confirmed it. The title linked him to Charlemagne and Roman legitimacy, turning revolutionary general into hereditary monarch, with succession later to his son, the King of Rome.', tags: ['history','napoleon'] },
    { id: 'nap-007-napoleonic-code', q: ['what was the napoleonic code','code napoleon','napoleonic code importance'], a: 'The Code civil (1804) codified equality before law, property rights, civil marriage, religious toleration, and merit over birth. It kept male authority in family, restricted labour, and restored slavery in colonies in 1802, but its clarity outlasted empire: it is the basis of law in France, Louisiana, Quebec, Latin America and much of continental Europe.', tags: ['history','napoleon','law'] },
    { id: 'nap-008-concordat-1801', q: ['what was the concordat','napoleon and the church','concordat 1801'], a: 'The Concordat with Pius VII (1801) reconciled revolutionary France with Catholicism: Catholicism was “the religion of the majority”, bishops nominated by state and invested by pope, clergy salaried. It pacified peasants while keeping the Church subordinate. An organic articles unilaterally regulated Protestant and Jewish worship too.', tags: ['history','napoleon'] },
    { id: 'nap-009-austerlitz', q: ['what was austerlitz','battle of austerlitz','napoleon austerlitz 1805'], a: 'On 2 December 1805 Napoleon crushed the Russo-Austrian army at Austerlitz in Moravia, his masterpiece. Feigning weakness on his right, he let allies overextend, then smashed their centre on the Pratzen Heights. The Third Coalition collapsed, Austria made peace at Pressburg, and his prestige became mythic.', tags: ['history','napoleon'] },
    { id: 'nap-010-jena-auerstedt', q: ['battle of jena','jena auerstedt','napoleon prussia 1806'], a: 'In a double battle on 14 October 1806 Napoleon at Jena and Davout at Auerstedt destroyed Prussia’s army in one day. Prussia, which had not fought since Frederick the Great, lost half its territory at Tilsit (1807). French reforms were then imposed on defeated Prussia, ironically helping its later revival.', tags: ['history','napoleon'] },
    { id: 'nap-011-tilsit', q: ['what was tilsit','treaty of tilsit','napoleon and alexander tilsit'], a: 'At Tilsit on the Niemen (June–July 1807) Napoleon and Tsar Alexander I met on a raft, dividing Europe: Russia joined the Continental System against Britain and was free to take Finland from Sweden; Prussia was humiliated; the Grand Duchy of Warsaw was created from Polish lands, reviving Polish hopes.', tags: ['history','napoleon'] },
    { id: 'nap-012-continental-system', q: ['what was continental system','napoleon blockade britain','continental blockade'], a: 'From the Berlin Decree (1806) Napoleon tried to strangle Britain by closing European ports to British goods. It failed: smuggling flourished, European economies suffered more than Britain’s, and enforcing it dragged him into the Peninsular War and the fatal breach with Russia in 1812.', tags: ['history','napoleon'] },
    { id: 'nap-013-peninsular-war', q: ['what was peninsular war','napoleon spain','why was spain napoleons ulcer'], a: 'From 1808, trying to enforce the blockade through Portugal, Napoleon deposed the Spanish Bourbons and put his brother Joseph on the throne. Spain and Portugal rose in guerrilla war with British help under Wellington. Napoleon called it his “Spanish ulcer”: 300,000 troops bled for six years, and the term guerrilla entered modern war.', tags: ['history','napoleon'] },
    { id: 'nap-014-russia-1812', q: ['napoleon invasion of russia','1812 russian campaign','why did napoleon invade russia'], a: 'In June 1812 Napoleon crossed the Niemen with ~600,000 men (the Grande Armée plus allies) to force Tsar Alexander back into the blockade. Russians retreated, burning crops. He took Moscow on 14 September, found it empty and burning, waited for surrender that never came, then retreated in winter. Fewer than 100,000 returned. The army’s core was destroyed.', tags: ['history','napoleon'] },
    { id: 'nap-015-borodino', q: ['battle of borodino','borodino 1812'], a: 'On 7 September 1812 at Borodino, 70 km west of Moscow, Napoleon fought Kutuzov to a bloody draw — 70,000 casualties in a day. He refused to commit his Guard, so the Russian army escaped to fight another day. Tolstoy later made Borodino the moral centre of War and Peace.', tags: ['history','napoleon'] },
    { id: 'nap-016-leipzig', q: ['battle of leipzig','battle of nations 1813','leipzig napoleon'], a: 'The “Battle of the Nations” (16–19 October 1813) at Leipzig was the largest in Europe before 1914. A coalition of Austria, Prussia, Russia and Sweden — 300,000 allies vs 200,000 French — broke Napoleon’s hold on Germany. Saxons and Württembergers defected mid-battle. The road to France was open.', tags: ['history','napoleon'] },
    { id: 'nap-017-hundred-days', q: ['what were hundred days','napoleon hundred days','napoleon return from elba'], a: 'Exiled to Elba in April 1814, Napoleon escaped on 26 February 1815, landed at Golfe-Juan, and marched to Paris as troops sent to arrest him defected. Louis XVIII fled. He ruled 100 days, promising liberal reform, while Europe declared him outlaw and raised armies. It ended at Waterloo.', tags: ['history','napoleon'] },
    { id: 'nap-018-waterloo', q: ['battle of waterloo','when was waterloo','why did napoleon lose waterloo'], a: 'On 18 June 1815 near Brussels, Napoleon attacked Wellington’s Anglo-allied army, hoping to split it from Blücher’s Prussians. Rain, late start, Ney’s cavalry charges without infantry, and Blücher’s arrival on the French right decided it. The Guard broke. He abdicated 22 June and was exiled to Saint Helena.', tags: ['history','napoleon'] },
    { id: 'nap-019-saint-helena', q: ['where did napoleon die','saint helena napoleon','how did napoleon die'], a: 'After Waterloo the British exiled him to Saint Helena, a volcanic island in the South Atlantic, where he lived at Longwood House under Sir Hudson Lowe. He dictated memoirs that shaped his legend and died on 5 May 1821, officially of stomach cancer; arsenic theories persist but autopsies support ulcer/cancer. His remains returned to Les Invalides in 1840.', tags: ['history','napoleon'] },
    { id: 'nap-020-legacy', q: ['what was napoleons legacy','napoleon impact','was napoleon good or bad'], a: 'Legacy is double: he spread meritocracy, the Code, secular administration, and the metric system, but also entrenched authoritarian plebiscitary rule, censorship, and war that killed ~3–6 million. Liberals saw a tyrant, nationalists both a liberator and oppressor. France kept his administration long after his empire fell.', tags: ['history','napoleon'] },
    { id: 'nap-021-murat-neys', q: ['who were napoleons marshals','marshal ney','murat napoleon'], a: 'His 26 marshals were a new nobility of merit: Ney “the bravest of the brave”, Joachim Murat the flamboyant cavalry king of Naples, Davout the austere victor of Auerstedt, Berthier his indispensable chief of staff, and others. Most ended shot (Ney 1815), exiled, or as ageing notables under the Restoration.', tags: ['history','napoleon'] },
    { id: 'nap-022-josephine-marie-louise', q: ['who was josephine','napoleon josephine','marie louise napoleon'], a: 'Joséphine de Beauharnais (1763–1814), widow with two children, married Napoleon in 1796; he adopted her children and his love letters made them famous. Childless, he divorced her in 1810 to marry Marie-Louise of Austria, daughter of his enemy, to produce an heir: Napoleon II, King of Rome (1811).', tags: ['history','napoleon'] },
    { id: 'nap-023-napoleon-ii', q: ['who was napoleon ii','king of rome','napoleon son'], a: 'Napoleon II (1811–1832), styled King of Rome at birth, never ruled. After 1814 he was taken to Vienna, raised as Duke of Reichstadt by his grandfather Francis I, and died of tuberculosis at 21. Bonapartists kept his memory as “l’Aiglon” (the eaglet), later claimed by Napoleon III.', tags: ['history','napoleon'] },
    { id: 'nap-024-administration-prefects', q: ['napoleon administration','prefects napoleon','how did napoleon govern'], a: 'He kept revolutionary centralisation but made it efficient: prefects appointed by Paris ran each département, mayors appointed below them. The Council of State drafted laws, the Legion of Honour rewarded merit, the Bank of France stabilised currency, and lycées trained a state elite. It survived every regime after him.', tags: ['history','napoleon'] },
    { id: 'nap-025-censorship-propaganda', q: ['napoleon censorship','napoleon propaganda','how did napoleon control press'], a: 'He cut Paris newspapers from 73 to 13 then to 4, censored theatre, and used bulletins, paintings (David), and the Moniteur to mythologise victories. At the same time he read police reports obsessively and answered them in margins, pioneering modern information centralisation.', tags: ['history','napoleon'] },
    { id: 'nap-026-economics-napoleon', q: ['napoleon economics','continental system economy','napoleon financial policy'], a: 'He restored finances via stable currency (franc germinal), balanced budgets until war, and the Bank of France (1800). The Continental System was meant to ruin Britain but hurt French-controlled Europe more, spurring inflation, smuggling, and industrial shift in some regions while crippling others.', tags: ['history','napoleon'] },
    { id: 'nap-027-arts-david', q: ['jacques louis david napoleon','napoleon art propaganda','coronation painting'], a: 'Jacques-Louis David, revolutionary painter turned imperial court painter, gave the regime its image: the Coronation (1807, Napoleon crowning Joséphine), the Oath of the Horatii recast as civic virtue. The style — severe, Roman, theatrical — taught France what empire looked like.', tags: ['history','napoleon'] },
    { id: 'nap-028-women-code', q: ['napoleon women rights','code and women','napoleon family law'], a: 'The Code made women legally inferior: married women needed husband’s permission for property, divorce was harder for wives, paternity suits were restricted. It ended the Revolution’s experiments with equal inheritance. Pauline Léon and women’s clubs of 1793 were long gone; empire was masculine and paternal.', tags: ['history','napoleon'] },
    { id: 'nap-029-slavery-1802', q: ['did napoleon restore slavery','napoleon slavery','1802 slavery law'], a: 'Yes. The Law of 20 May 1802 restored slavery in colonies where the 1794 abolition had not been applied (Martinique) and try to reimpose it in Guadeloupe and Saint-Domingue, leading to the Haitian Revolution’s final break. Haiti became independent in 1804, the first Black republic, after defeating French troops.', tags: ['history','napoleon'] },
    { id: 'nap-030-haiti', q: ['napoleon haiti','haitian revolution napoleon','toussaint louverture'], a: 'Toussaint Louverture had led Saint-Domingue to autonomy; Napoleon sent 40,000 troops under Leclerc in 1802 to restore control and slavery. Toussaint was captured and died in the Jura mountains (1803). Yellow fever and Haitian resistance destroyed the expedition; Haiti declared independence 1 January 1804.', tags: ['history','napoleon'] },
    { id: 'nap-031-education-lycees', q: ['napoleon education','lycees napoleon','napoleon schools'], a: 'The lycées (1802) were state boarding schools for boys, uniformed, military-disciplined, teaching classics and mathematics to train administrators and officers. Girls’ state schooling was neglected; Napoleon said public education was not needed for women, who should learn religion and domestic skills.', tags: ['history','napoleon'] },
    { id: 'nap-032-concordat-jews', q: ['napoleon jews','sanhedrin napoleon','napoleon emancipation jews'], a: 'The Concordat’s organic articles organised Judaism as consistories (1808). Napoleon convened a Grand Sanhedrin (1807) to answer questions on Jewish law and French citizenship, confirming emancipation begun in 1791 while demanding assimilation and surveillance, especially the “infamous decree” on Jewish debts.', tags: ['history','napoleon'] },
    { id: 'nap-033-poland-warsaw', q: ['napoleon poland','duchy of warsaw','why did poles support napoleon'], a: 'Poles saw him as restorer of their partitioned state: the Duchy of Warsaw (1807) from Prussian and Austrian Polish lands, with Code and abolition of serfdom, gave hope. 100,000 Poles fought for him, most faithfully to the end. Tilsit and later defeats betrayed them; Vienna partitioned them again.', tags: ['history','napoleon'] },
    { id: 'nap-034-italy-kingdom', q: ['napoleon italy','kingdom of italy napoleon','napoleon king of italy'], a: 'He was President of the Italian Republic (1802) then King of Italy (1805), crowned with the Iron Crown of Lombardy (“God gave it to me, woe to who touches it”). He ruled northern Italy directly, modernised administration, but extracted men and taxes and made Italy a French satellite, fuelling both reform and nationalism.', tags: ['history','napoleon'] },
    { id: 'nap-035-britain-nelson', q: ['napoleon vs britain','why couldnt napoleon invade britain','trafalgar 1805'], a: 'He planned invasion in 1805 at Boulogne, but Villeneuve’s fleet failed to gain Channel control. Nelson destroyed the combined Franco-Spanish fleet at Trafalgar (21 October 1805), ensuring British sea mastery for a century. From then, Britain could only be beaten by continental blockade, which failed.', tags: ['history','napoleon'] },
    { id: 'nap-036-russian-alliance-1807-1812', q: ['napoleon russia alliance','tilsit to 1812','why did napoleon and tsar split'], a: 'Tilsit made France and Russia allies, but both felt cheated: Russia resented the Continental System’s economic pain and Napoleon’s creation of the Duchy of Warsaw on its border; Napoleon resented Russian non-enforcement and Alexander’s ambitions in Poland and the Ottoman Empire. By 1810 trade resumed with Britain, making war inevitable.', tags: ['history','napoleon'] },
    { id: 'nap-037-german-nationalism', q: ['napoleon and german nationalism','how did napoleon create germany','fichte napoleon'], a: 'By dissolving the Holy Roman Empire (1806), creating the Confederation of the Rhine, and imposing French law, he both humiliated and unified Germans in reaction. Prussian reformers (Stein, Hardenberg, Scharnhorst, Gneisenau) and thinkers like Fichte (“Addresses to the German Nation”, 1808) forged a nationalism that would later defeat France.', tags: ['history','napoleon'] },
    { id: 'nap-038-memoirs', q: ['napoleon memoirs','las cases memorial','how did napoleon shape his legend'], a: 'On Saint Helena he dictated to Las Cases and Montholon, crafting the Memorial de Sainte-Hélène: a liberal, almost revolutionary Napoleon, victim of perfidious Albion, who brought enlightened law. The book, smuggled to Europe, made Bonapartism a popular myth for the 19th century.', tags: ['history','napoleon'] },
    { id: 'nap-039-compare-louis-xiv', q: ['napoleon vs louis xiv','compare napoleon and louis xiv'], a: 'Both built Versailles-like centralisation, war, and glory, but Louis XIV inherited legitimacy and fought for dynastic reasons; Napoleon invented legitimacy from merit and plebiscite, fighting for a new order while imitating the old. Louis left France exhausted but intact; Napoleon left it occupied and reduced to 1815 borders.', tags: ['history','napoleon'] },
    { id: 'nap-040-myth-reality', q: ['napoleon myth vs reality','was napoleon short','napoleon height'], a: 'He was about 5’6”–5’7” (169 cm), average for the time; British caricatures and confusion between French and English inches shrank him. The “short tyrant” myth was propaganda. The more durable myth is of the infallible general — brilliant, but also lucky and often saved by subordinates and enemies’ mistakes.', tags: ['history','napoleon'] },
    { id: 'nap-041-egypt-science', q: ['napoleon egypt campaign','napoleon scientists egypt','rosetta stone napoleon'], a: 'The 1798 Egyptian expedition failed militarily but brought 167 savants who founded Egyptology: the Rosetta Stone was found by French troops in 1799, and the Description de l’Égypte (1809–29) mapped antiquity. Nelson’s destruction of the fleet at the Nile (Aboukir, 1798) stranded the army, and Napoleon abandoned it.', tags: ['history','napoleon'] },
    { id: 'nap-042-civil-code-women-2', q: ['napoleonic code women property','napoleon divorce'], a: 'Divorce remained but was tightened: a wife’s adultery was grounds for divorce, a husband’s only if he kept a concubine at home. Married women could not own property or appear in court without permission. The Code’s modernity was for male citizens; women’s legal personality was suspended in marriage.', tags: ['history','napoleon'] },
    { id: 'nap-043-napoleon-and-jews-2', q: ['napoleon jewish emancipation details','napoleon infame decree'], a: 'The “infamous decree” of 17 March 1808 cancelled debts owed to Jews in Alsace, restricted Jewish money-lending and military substitution for ten years — a discriminatory exception to emancipation, showing his ambivalence: equality proclaimed, then qualified by “usefulness” and police logic.', tags: ['history','napoleon'] },
    { id: 'nap-044-hundred-days-liberal', q: ['napoleon hundred days liberal','benjamin constant napoleon'], a: 'During the Hundred Days he had Benjamin Constant draft the Acte additionnel (1815), a surprisingly liberal constitution with an elected chamber and rights, to win over liberals who had welcomed Louis XVIII. It was never tested; Waterloo ended the experiment before it could be judged.', tags: ['history','napoleon'] },
    { id: 'nap-045-napoleon-economics-continental-2', q: ['continental system smuggling','how did britain beat continental system'], a: 'Britain beat the system by smuggling, licensed trade, finding new markets in South America, and subsidising allies with pounds. The Baltic remained porous, Heligoland became a smuggling depot, and even French customs officials colluded. The system impoverished the continent and made Napoleon unpopular without breaking Britain.', tags: ['history','napoleon'] },
    { id: 'nap-046-neuilly', q: ['napoleon and poland 1812','poland 1812 napoleon promise'], a: 'In 1812 many Poles expected him to restore the full Commonwealth; he refused to promise, fearing Austria and Russia and needing to keep options. The Duchy remained a duchy, not a kingdom. Polish lancers still covered his retreat from Moscow, and “Still Poland is not lost” became an anthem of betrayal and loyalty.', tags: ['history','napoleon'] },
    { id: 'nap-047-tactics-corps', q: ['napoleon military tactics','corps system napoleon','why was napoleon a good general'], a: 'His edge was not a secret weapon but organization: the corps d’armée — all-arms mini-armies that marched separately, lived off land, and concentrated at the chosen point, coordinated by Berthier’s staff and fast couriers. Add artillery concentration, timing, and personal reconnaissance, and he could outmanoeuvre slower, depot-bound enemies.', tags: ['history','napoleon'] },
    { id: 'nap-048-intelligence', q: ['napoleon intelligence','napoleon spies','napoleon police fouché'], a: 'He ran a police state with two rival police chiefs (Fouché and Savary) and read their bulletins daily, plus prefects’ reports. The Cabinet noir opened letters. It gave him granular knowledge of opinion, but also an echo chamber: he believed what his police told him people should think.', tags: ['history','napoleon'] },
    { id: 'nap-049-family-kings', q: ['napoleon family kings','bonaparte family','who did napoleon make king'], a: 'He made his brothers kings: Joseph in Naples then Spain, Louis in Holland (who tried to be Dutch and was deposed), Jérôme in Westphalia. Sisters became princesses (Elisa, Pauline, Caroline — wife of Murat). Only the family, he thought, could be trusted not to betray him; most did anyway when convenient.', tags: ['history','napoleon'] },
    { id: 'nap-050-death-cause', q: ['how did napoleon really die','napoleon arsenic theory','napoleon autopsy'], a: 'The 1821 autopsy found an ulcerated stomach, likely cancer — his father died of the same. Hair arsenic levels were high, but that was common from cosmetics, wine, and wallpaper; modern analyses show chronic arsenic exposure, not acute poisoning. British doctors had no motive to poison him slowly under observation.', tags: ['history','napoleon'] }
  ];

  const HIST25_NAP2 = [
    { id: 'nap-051-defiance-spain', q: ['spanish guerrilla napoleon','dos de mayo','goya third of may'], a: 'The Dos de Mayo uprising in Madrid (2 May 1808) and its repression, painted by Goya, became the icon of guerrilla war. Priests, peasants and towns fought French columns with ambushes; French reprisals — the very “collateral” Goya etched in Disasters of War — turned occupation into a national myth on both sides.', tags: ['history','napoleon'] },
    { id: 'nap-052-rhineland', q: ['napoleon rhineland','french rhineland code'], a: 'The Rhineland, annexed in 1797–1801, kept the Code and French law after 1815. Prussia, inheriting it at Vienna, left it in place because it worked. Rhenish liberalism, with its French legal memory, later resisted Prussian conservatism — a Napoleonic enclave in Germany.', tags: ['history','napoleon'] },
    { id: 'nap-053-italy-second', q: ['napoleon second italy campaign','marengo 1800'], a: 'The “first” Italian campaign made his name; the second, as First Consul, saved him at Marengo on 14 June 1800, where Desaix’s arrival turned defeat into victory. The peace of Lunéville confirmed French dominance in Italy and the Rhineland, securing the Consulate at home.', tags: ['history','napoleon'] },
    { id: 'nap-054-bulletins', q: ['napoleon bulletins','napoleon propaganda bulletins'], a: 'The Grande Armée bulletins, dictated by Napoleon and read aloud in villages, invented modern war communiqués: terse, heroic, and fictional where needed. “From Austerlitz the army has covered itself in glory” hid losses; defeats were not bulletin material. The British press mocked them as lies, the French believed them.', tags: ['history','napoleon'] },
    { id: 'nap-055-napoleon-and-science', q: ['napoleon and science','laplace napoleon','napoleon institute'], a: 'He patronised science when useful: the Institut de France, the metric system, and savants like Laplace (“Monge, Berthollet, Laplace — they are my true council”). He brought scientists to Egypt, promoted vaccination, and used the École Polytechnique as a technocratic school for artillery and engineers.', tags: ['history','napoleon'] },
    { id: 'nap-056-carnot', q: ['carnot napoleon','lazar carnot'], a: 'Lazare Carnot, the Revolution’s “organizer of victory”, served Napoleon as minister but broke with him over the empire, then returned in 1815 during the Hundred Days to organize defence. He embodies the tension: revolutionary republicans who used Napoleon, then were used by him.', tags: ['history','napoleon'] },
    { id: 'nap-057-talleyrand', q: ['talleyrand napoleon','why did talleyrand betray napoleon'], a: 'Charles-Maurice de Talleyrand, bishop turned diplomat, served every regime and sold each to the next. He made Napoleon’s foreign policy until 1807, then sold him to the allies, negotiating France’s surprisingly lenient 1814–15 settlement. “He would sell his soul,” Napoleon said, “and he would be right to, for he would get a good price.”', tags: ['history','napoleon'] },
    { id: 'nap-058-fouche', q: ['fouche napoleon','joseph fouché'], a: 'Joseph Fouché, ex-Terrorist and police minister, survived by knowing everyone’s secrets and betraying everyone in turn. Napoleon kept him and watched him, because a police chief who was loyal was more dangerous than one who was merely self-interested.', tags: ['history','napoleon'] },
    { id: 'nap-059-marie-louise-regency', q: ['marie louise regency','marie louise 1813'], a: 'In 1813–14 Marie-Louise was regent in Paris while Napoleon campaigned in Germany. She was well-meaning and unprepared, presiding over a court that was already packing. After his abdication she took Parma, never saw him again, and raised their son as an Austrian prince.', tags: ['history','napoleon'] },
    { id: 'nap-060-elba', q: ['napoleon elba','what did napoleon do on elba'], a: 'On Elba (1814–15) he ruled 12,000 islanders with manic energy: roads, mines, drainage, taxes, a tiny army and navy, and endless complaints to the British about his allowance. It was a rehearsal for a larger stage and a signal he had not accepted retirement.', tags: ['history','napoleon'] },
    { id: 'nap-061-waterloo-myths', q: ['waterloo myths','was waterloo close'], a: 'Wellington called it “the nearest-run thing you ever saw.” It was close: if Grouchy had marched to the sound of guns instead of to Wavre, if the French had not wasted cavalry on squares, if Prussians had been blocked. But “if” is how losers write history; the coalition’s plan — two armies, one battlefield — worked.', tags: ['history','napoleon'] },
    { id: 'nap-062-les-invalides', q: ['napoleon tomb invalides','return of ashes 1840'], a: 'In 1840 Louis-Philippe, seeking legitimacy, brought Napoleon’s body from Saint Helena to Les Invalides in Paris, in a massive sarcophagus under the dome. The “Return of the Ashes” was orchestrated by a young Prince Louis-Napoleon, who would soon use the name for his own coup.', tags: ['history','napoleon'] },
    { id: 'nap-063-napoleon-and-britain', q: ['napoleon view of britain','napoleon perfidious albion'], a: 'He saw Britain as “a nation of shopkeepers” and a plutocracy that bought allies to do its fighting. He never understood sea power or British public finance, which could raise loans for twenty years of war while France lived hand-to-mouth on conquest and indemnities.', tags: ['history','napoleon'] },
    { id: 'nap-064-code-louisiana', q: ['napoleonic code louisiana','code in quebec'], a: 'The Code traveled: Louisiana kept it after the 1803 Purchase, Quebec adapted it, and Latin America copied it wholesale. Even where the Code was not adopted, its method — a single, rational, written code replacing feudal customs — became the model for modern codification.', tags: ['history','napoleon'] },
    { id: 'nap-065-napoleon-religion', q: ['was napoleon religious','napoleon views on religion'], a: 'A Voltairean sceptic who said “I am no believer, but I see the necessity of religion for the people,” he restored Catholicism as social glue while keeping it subordinate, tolerated Protestants and Jews as useful, and despised what he called “ideology” — ideas that got in the way of administration.', tags: ['history','napoleon'] },
    { id: 'nap-066-moscow-fire', q: ['moscow fire 1812','who burned moscow'], a: 'On the night Napoleon entered Moscow (14–15 September 1812), fires — ordered by governor Rostopchin and spread by wind — destroyed two-thirds of the wooden city. Napoleon watched from the Kremlin as his prize burned, a sign the Russians would not surrender and that his supply line was already fantasy.', tags: ['history','napoleon'] },
    { id: 'nap-067-beresina', q: ['beresina crossing','battle of beresina 1812'], a: 'The crossing of the Berezina (26–29 November 1812) was a miracle of engineering under fire: Dutch pontonniers stood in freezing water to build bridges while the army crossed under Russian attack. About 30,000 escaped; 20,000 more were left. The word “Bérézina” entered French as a synonym for disaster.', tags: ['history','napoleon'] },
    { id: 'nap-068-german-reforms', q: ['stein hardenberg reforms','prussian reforms napoleon'], a: 'Defeat by Napoleon forced Prussia to abolish serfdom (1807), grant municipal self-government, reform the army (Scharnhorst: merit, not birth), and free trade. The reformers hated Napoleon but copied him — a French revolution imposed by a French emperor, then turned against him.', tags: ['history','napoleon'] },
    { id: 'nap-069-napoleon-and-america', q: ['napoleon louisiana purchase','why did napoleon sell louisiana'], a: 'Needing money for war with Britain and unable to hold Louisiana after losing Haiti, he sold 828,000 square miles to the United States for $15 million (1803), doubling America’s size. Jefferson, who had doubted the constitutionality, took the deal anyway.', tags: ['history','napoleon'] },
    { id: 'nap-070-why-fell', q: ['why did napoleon fall','what defeated napoleon'], a: 'Three interlocking causes: the Royal Navy that he could not beat, the Spanish ulcer that bled his army, and the Russian winter that broke it. Underneath: an economy built on plunder and a politics built on victory, which could not survive a single major defeat. Once beaten, the coalition that had always existed on paper finally fought as one.', tags: ['history','napoleon'] }
  ];
  const HIST25_N3A = [
    { id: 'n3-001-who-was-nap3', q: ['who was napoleon iii','louis napoleon','napoleon iii biography'], a: 'Louis-Napoléon Bonaparte (1808–1873), nephew of Napoleon I, was the first president of France (1848–52) and then Emperor as Napoleon III (1852–70). He staged a coup in 1851, built modern Paris, industrialised France, and fell after defeat at Sedan in 1870. He died in exile in England, and French republicans long dismissed him as a farce — until historians took his modernisation seriously.', tags: ['history','napoleon-iii'] },
    { id: 'n3-002-early-life', q: ['napoleon iii early life','louis napoleon youth','strasbourg boulogne attempts'], a: 'Raised in exile in Switzerland and Bavaria, he twice tried to overthrow Louis-Philippe with absurd coups at Strasbourg (1836) and Boulogne (1840), ending in prison at Ham. In prison he wrote socialist-tinged pamphlets and read Saint-Simon. The farce became a curriculum: he learned how not to seize power, then did it properly in 1851.', tags: ['history','napoleon-iii'] },
    { id: 'n3-003-1848-election', q: ['napoleon iii 1848 election','how did louis napoleon become president'], a: 'In December 1848, in France’s first presidential election by universal manhood suffrage, Louis-Napoléon won 74% — peasants remembered the name, the left thought him malleable, the right thought him controllable. Everyone was wrong. He was the ultimate outsider who understood the ballot as a plebiscite for a name.', tags: ['history','napoleon-iii'] },
    { id: 'n3-004-coup-1851', q: ['coup of 2 december 1851','napoleon iii coup','how did napoleon iii seize power'], a: 'On 2 December 1851, anniversary of Austerlitz, he dissolved the Assembly, arrested 70 opponents, and called troops into Paris. About 100 were killed on the boulevards; Victor Hugo fled to Guernsey. A plebiscite — 7.4 million yes, 0.6 no — ratified the coup. The Second Republic died by the man it had elected.', tags: ['history','napoleon-iii'] },
    { id: 'n3-005-second-empire', q: ['what was second empire','napoleon iii empire','second empire dates'], a: 'The Second Empire (1852–70) began authoritarian — censored press, prefects, no free elections — and ended as the Liberal Empire (1860–70) with a real parliament and prime minister Émile Ollivier. It was not a repeat of the First Empire but an experiment in authoritarian modernisation that slowly liberalised until war destroyed it.', tags: ['history','napoleon-iii'] },
    { id: 'n3-006-haussmann', q: ['who was haussmann','haussmann paris','why did paris boulevards built'], a: 'Baron Georges-Eugène Haussmann, Seine prefect from 1853, rebuilt Paris with Napoleon III: 85 miles of straight boulevards, sewers, parks (Bois de Boulogne), and uniform façades. Officially for hygiene, traffic and water; also for preventing barricades — wide streets are hard to barricade and easy to cannonade. The city became modern and legible.', tags: ['history','napoleon-iii'] },
    { id: 'n3-007-economics', q: ['napoleon iii economics','napoleon iii industry','how did napoleon iii modernise france'], a: 'He was Saint-Simonian in economics: state-directed banks (Crédit Mobilier), railway expansion (3,000 to 17,000 km), free trade (Cobden-Chevalier Treaty 1860 with Britain), and public works to employ workers. Growth was rapid, and a new class of engineers — polytechniciens — became the state’s heroes.', tags: ['history','napoleon-iii'] },
    { id: 'n3-008-crimean-war', q: ['napoleon iii crimean war','why crimean war','napoleon iii and crimea'], a: 'In the Crimean War (1854–56) he allied with Britain against Russia, to break the Vienna settlement and win legitimacy. The siege of Sevastopol, Florence Nightingale, and the Charge of the Light Brigade made it famous; the peace at Paris returned France to the concert of powers and gave Napoleon III his first diplomatic triumph.', tags: ['history','napoleon-iii'] },
    { id: 'n3-009-italy-1859', q: ['napoleon iii italy 1859','solferino','why did napoleon iii help italy'], a: 'In 1859 he allied with Piedmont-Sardinia against Austria, winning at Magenta and Solferino — the carnage at Solferino (40,000 casualties in a day) appalled him and inspired the Red Cross. He made peace at Villafranca, giving Lombardy to Piedmont but keeping Venetia for Austria, alienating Italian nationalists who had expected more.', tags: ['history','napoleon-iii'] },
    { id: 'n3-010-mexico', q: ['napoleon iii mexico','maximilian mexico','why did napoleon iii invade mexico'], a: 'In 1862 he sent troops to Mexico to install Archduke Maximilian of Austria as emperor, dream of a Latin Catholic empire to counter the United States, then busy in civil war. The United States protested, Juárez resisted, and after 1866 Napoleon III withdrew. Maximilian was shot by republicans in 1867 — a fiasco that damaged French prestige.', tags: ['history','napoleon-iii'] },
    { id: 'n3-011-prussia-bismarck', q: ['napoleon iii vs bismarck','napoleon iii prussia','why did napoleon iii lose to prussia'], a: 'He underestimated Bismarck, letting Prussia defeat Austria in 1866 without French compensation (“Revenge for Sadowa”). Then, isolated, he was manoeuvred into declaring war in July 1870 over the Hohenzollern candidature for the Spanish throne and the Ems Dispatch, which Bismarck edited to make both sides look insulting.', tags: ['history','napoleon-iii'] },
    { id: 'n3-012-sedan', q: ['battle of sedan','when was sedan 1870','how did napoleon iii get captured'], a: 'On 1–2 September 1870 at Sedan, the Prussian army encircled the French. Napoleon III, ill with kidney stones and unable to ride well, was with the army and surrendered with 83,000 men. It was the first time a French sovereign had been taken on the battlefield since Francis I at Pavia (1525). The Second Empire fell the next day in Paris.', tags: ['history','napoleon-iii'] },
    { id: 'n3-013-liberal-empire', q: ['what was liberal empire','napoleon iii liberal reforms','ollivier'], a: 'From 1860 he loosened control: amnesty, freer press, right to strike (1864), and in 1870 a constitution with ministerial responsibility under Émile Ollivier. A plebiscite in May 1870 — 7.3 million yes — seemed to confirm it. The liberal empire might have survived had war not come three months later.', tags: ['history','napoleon-iii'] },
    { id: 'n3-014-eugenie', q: ['who was empress eugenie','eugenie de montijo','napoleon iii wife'], a: 'Eugénie de Montijo (1826–1920), a Spanish noblewoman, married him in 1853, became a fashion icon and devout Catholic voice at court, and three times was regent. She pushed for war in 1870 and for the pope; republicans blamed her as “the Spanish woman.” She lived 50 years in exile in England.', tags: ['history','napoleon-iii'] },
    { id: 'n3-015-exile-death', q: ['how did napoleon iii die','napoleon iii exile england','where did napoleon iii die'], a: 'After Sedan he was a Prussian prisoner, then exiled to Chislehurst, Kent. He died on 9 January 1873 after surgery for kidney stones, still planning a Bonapartist restoration with his son, the Prince Imperial, who was later killed in the Zulu War (1879). Both are buried at Farnborough Abbey.', tags: ['history','napoleon-iii'] },
    { id: 'n3-016-legacy-n3', q: ['was napoleon iii a good emperor','napoleon iii legacy','napoleon iii reputation'], a: 'Republicans called him “Napoléon le Petit” (Victor Hugo), a farce after the tragedy. Modern historians are kinder: he gave France railways, banks, boulevards, sanitation, and relative prosperity, but his foreign adventurism and the need for plebiscitary legitimacy led to Sedan. The Third Republic kept his Paris and his railways, not his name.', tags: ['history','napoleon-iii'] },
    { id: 'n3-017-plebiscite', q: ['napoleon iii plebiscites','why did napoleon iii use plebiscites'], a: 'He used plebiscites — 1851, 1852, 1870 — to bypass parliament and claim direct mandate from “the people” against “the notables.” The Bonapartist formula: universal suffrage plus authoritarian executive, with the emperor as tribune. It worked until the people, given a real alternative in 1870–71, chose the Republic.', tags: ['history','napoleon-iii'] },
    { id: 'n3-018-press-censorship', q: ['napoleon iii censorship','second empire press'], a: 'Early Second Empire censored harshly: warnings, suspensions, and the 1858 Law of General Security after Orsini’s assassination attempt. After 1860 it liberalised, and opposition papers like Le Siècle and later Rochefort’s Lanterne flourished, making the regime’s later years noisy and genuinely parliamentary.', tags: ['history','napoleon-iii'] },
    { id: 'n3-019-orisni', q: ['orsini plot 1858','felice orsini napoleon iii'], a: 'In January 1858 Italian revolutionary Felice Orsini threw three bombs at Napoleon III’s carriage outside the Opéra, killing 8 and wounding 150 but missing the emperor. Orsini’s trial — he begged Napoleon III to free Italy — shamed him into the Italian war of 1859. Terrorism as foreign policy, inadvertently effective.', tags: ['history','napoleon-iii'] },
    { id: 'n3-020-suez', q: ['napoleon iii suez canal','ferdinand de lesseps'], a: 'Ferdinand de Lesseps, cousin of Eugénie and Saint-Simonian in spirit, built the Suez Canal (1859–69) with Napoleon III’s diplomatic support. The canal was Saint-Simonism in steel and sand: engineers as priests, the globe as workshop, and French capital as sacrament.', tags: ['history','napoleon-iii'] },
    { id: 'n3-021-algeria', q: ['napoleon iii algeria','napoleon iii arabs'], a: 'He visited Algeria in 1860 and 1865 and, unusually for a French ruler, spoke of a “Kingdom of the Arabs” under French protection, trying to protect tribal lands from colonists. The sénatus-consulte of 1863 declared tribes owners of their lands, but colonists ignored it; the contradiction outlasted him.', tags: ['history','napoleon-iii'] },
    { id: 'n3-022-free-trade', q: ['cobden chevalier treaty','napoleon iii free trade'], a: 'The Cobden-Chevalier Treaty (1860) with Britain cut tariffs sharply, negotiated secretly by Michel Chevalier — a former Saint-Simonian — and Richard Cobden. It was a Saint-Simonian article of faith: peace through interdependence, railways and trade replacing war. Industrialists hated it; consumers benefited.', tags: ['history','napoleon-iii'] },
    { id: 'n3-023-arts', q: ['napoleon iii arts','haussmann arts','second empire style'], a: 'Second Empire style is heavy, gilded, and eclectic: Garnier’s Opéra (1861–75), with its grand staircase and chandeliers, was the answer to what an industrial empire thought culture should look like. Painters like Courbet and later Manet mocked it, but the bourgeoisie loved it.', tags: ['history','napoleon-iii'] },
    { id: 'n3-024-army-reform', q: ['napoleon iii army','why did french army lose 1870'], a: 'The French army looked impressive but was hollow: long-service professionals, no real reserve, chassepot rifle excellent but artillery inferior, no general staff to match Moltke, and the Garde Mobile (a Saint-Simonian-style mass reserve) was never properly formed. Prussia’s short-service, educated, railway-mobilised army was a generation ahead.', tags: ['history','napoleon-iii'] },
    { id: 'n3-025-comparison-napoleons', q: ['compare napoleon and napoleon iii','napoleon vs napoleon iii'], a: 'Napoleon I conquered Europe and codified law; Napoleon III built infrastructure and banks. The first needed war to survive, the second needed peace to build but could not resist war to legitimise himself. The first died on a rock in the Atlantic, the second in a Kent villa — both exiles, both architects of modern France.', tags: ['history','napoleon'] },
    { id: 'n3-026-bonapartism', q: ['what was bonapartism','bonapartism meaning','bonapartist ideas'], a: 'Bonapartism is not an ideology but a formula: order + plebiscite, authority + universal suffrage, the leader above parties as incarnation of the nation, with the Napoleonic Code and national glory as civil religion. It appeals whenever parliament seems corrupt and the street wants a tribune.', tags: ['history','napoleon-iii'] },
    { id: 'n3-027-hugo', q: ['victor hugo napoleon iii','napoleon le petit'], a: 'Victor Hugo, exiled after 1851, made him “Napoléon le Petit” — a small, ridiculous imitation of a great man, a parrot in an eagle’s feathers. The pamphlet (1852) is brilliant invective, but history has softened the verdict: the “little” Napoleon built more lasting things than many “great” ones.', tags: ['history','napoleon-iii'] },
    { id: 'n3-028-zola', q: ['emile zola second empire','zola rougon macquart'], a: 'Émile Zola’s Rougon-Macquart (1871–93) uses the Second Empire as a laboratory: money, railways, department stores (Au Bonheur des Dames), slums, and speculation. Zola, who grew up under Napoleon III, saw the empire as the moment modern capitalism and the modern city were born, for good and ill.', tags: ['history','napoleon-iii'] },
    { id: 'n3-029-paris-commune', q: ['paris commune and napoleon iii','how did second empire end'], a: 'The empire’s collapse at Sedan led to the Third Republic’s proclamation (4 September 1870), a siege of Paris by Prussians, and then the Paris Commune (March–May 1871) — a radical municipal revolt crushed with 6,000–10,000 dead. The Commune was the empire’s afterbirth: centralisation without legitimacy, again.', tags: ['history','napoleon-iii'] },
    { id: 'n3-030-banking', q: ['credit mobilier napoleon iii','pereire brothers'], a: 'The Pereire brothers, Saint-Simonians, founded Crédit Mobilier (1852) to fund railways and industry with long-term capital — a Saint-Simonian bank for Saint-Simonian projects. It crashed in 1867, but the model — investment banking for industrial planning — stayed.', tags: ['history','napoleon-iii'] }
  ];

  const HIST25_N3B = [
    { id: 'n3-031-cavour', q: ['cavour napoleon iii','plombieres agreement'], a: 'At Plombières (July 1858) Napoleon III and Cavour secretly agreed: France would help Piedmont expel Austria from Lombardy-Venetia, Piedmont would cede Savoy and Nice to France. Napoleon III kept Nice and Savoy, Cavour got Lombardy — a classic 19th-century land swap dressed as nationalism.', tags: ['history','napoleon-iii'] },
    { id: 'n3-032-garibaldi', q: ['garibaldi napoleon iii','garibaldi and second empire'], a: 'Garibaldi distrusted Napoleon III as an imperialist who had helped crush the Roman Republic in 1849. In 1860 Garibaldi’s Thousand conquered Sicily and Naples while Napoleon III looked away, then stopped him from marching on Rome to protect the pope — a balancing act between Italy and the Church.', tags: ['history','napoleon-iii'] },
    { id: 'n3-033-pope-pius-ix', q: ['pius ix napoleon iii','roman question'], a: 'Pius IX depended on French bayonets in Rome after 1849. Napoleon III was torn: his Catholic wife and French Catholics wanted the pope defended, his Italian policy wanted Rome as Italian capital. He kept troops in Rome until 1870, when Sedan forced their withdrawal — and Italy entered Rome weeks later.', tags: ['history','napoleon-iii'] },
    { id: 'n3-034-ems-dispatch', q: ['what was ems dispatch','ems telegram bismarck'], a: 'On 13 July 1870 King Wilhelm I, taking the waters at Ems, politely refused further French demands about the Hohenzollern candidature. Bismarck edited the telegram to make both sides sound brusque and leaked it to the press. Paris, inflamed, declared war on 19 July — exactly as Bismarck intended.', tags: ['history','napoleon-iii'] },
    { id: 'n3-035-hohenzollern', q: ['hohenzollern candidature','spanish throne 1870'], a: 'In 1870 the Spanish offered their vacant throne to Leopold von Hohenzollern, a Catholic cousin of Prussia’s king. France demanded he withdraw; he did, but Paris then demanded a guarantee for all future. Bismarck wanted the guarantee refused to provoke war. The candidature was the pretext, not the cause.', tags: ['history','napoleon-iii'] },
    { id: 'n3-036-opera', q: ['garnier opera napoleon iii','palais garnier'], a: 'Charles Garnier won the 1861 competition for the new Opéra with a flamboyant neo-baroque design that Empress Eugénie disliked (“What is this? It’s not Louis XIV or Louis XV, it’s Napoléon III”). Napoleon III backed him; the Opéra became the Second Empire’s temple to visibility, where the staircase was the stage and the auditorium the excuse.', tags: ['history','napoleon-iii'] },
    { id: 'n3-037-department-stores', q: ['bon marche napoleon iii','department stores second empire'], a: 'Aristide Boucicaut’s Le Bon Marché, expanded under the Second Empire with iron, glass, and fixed prices, invented the department store — a Saint-Simonian machine for distribution, where the crowd, not the client, was the point. Zola’s Au Bonheur des Dames is its novel.', tags: ['history','napoleon-iii'] },
    { id: 'n3-038-railways', q: ['railways second empire','how many railways napoleon iii'], a: 'Railway mileage grew from ~3,000 km in 1851 to ~17,500 km in 1870, financed by state-guaranteed companies and Crédit Mobilier. The network made France a single market, moved troops, and made Haussmann’s Paris possible — stone and iron on Saint-Simonian rails.', tags: ['history','napoleon-iii'] },
    { id: 'n3-039-peasants', q: ['napoleon iii peasants','did peasants support napoleon iii'], a: 'Peasants, 75% of France in 1851, voted Bonapartist massively: order, roads, railways, low taxes, and the name Napoleon. The empire was the first regime to take universal manhood suffrage seriously as a base, not a threat, and peasants repaid it at every plebiscite until war broke the spell.', tags: ['history','napoleon-iii'] },
    { id: 'n3-040-workers', q: ['napoleon iii workers','right to strike 1864'], a: 'He legalised coalitions (1864), giving workers the right to strike, and tolerated mutual societies. It was not socialism but Saint-Simonian paternalism: organise labour, not to empower it against capital, but to make it productive and prevent revolution through association.', tags: ['history','napoleon-iii'] },
    { id: 'n3-041-exhibitions', q: ['paris exposition 1867','worlds fair napoleon iii'], a: 'The 1867 Exposition Universelle in Paris — the second great world’s fair — showed off the Second Empire’s achievements: iron, glass, machines, and colonial products, with 50,000 exhibitors. It was the Saint-Simonian ideal made exhibition: industry as festival, and Paris as capital of progress.', tags: ['history','napoleon-iii'] },
    { id: 'n3-042-louis-napoleon-writings', q: ['louis napoleon writings','extinction du pauperisme'], a: 'In Ham prison he wrote “Extinction du paupérisme” (1844), a Saint-Simonian tract arguing the state should organise colonisation and public works to employ the poor. It was read as socialism by socialists and as charlatanism by elites — both saw the future emperor’s method: borrow ideas, keep order.', tags: ['history','napoleon-iii'] },
    { id: 'n3-043-badinguet', q: ['badinguet nickname','why was napoleon iii called badinguet'], a: 'Republicans called him Badinguet, after a workman whose clothes he borrowed to escape Ham prison in 1846. The nickname was meant to mock him as a man who dressed up as someone else — first as Napoleon I, then as a socialist — and it stuck in songs and on walls.', tags: ['history','napoleon-iii'] },
    { id: 'n3-044-prince-imperial', q: ['prince imperial napoleon iii','napoleon iv','eugene louis napoleon'], a: 'Napoléon, Prince Imperial (1856–1879), was the only legitimate son. Groomed as Napoléon IV, he trained at Woolwich after exile and was killed by Zulus in South Africa while attached to British forces. Queen Victoria mourned him; Bonapartism died with him as a dynastic project.', tags: ['history','napoleon-iii'] },
    { id: 'n3-045-fall-why', q: ['why did second empire fall','was fall of napoleon iii inevitable'], a: 'It fell because its legitimacy was external: each plebiscite needed a new success, and foreign success needed war. When war came against a superior Prussian army, the plebiscitary emperor had no parliament to share blame and no army to save him. The structure, not just Sedan, defeated him.', tags: ['history','napoleon-iii'] },
    { id: 'n3-046-haussmann-criticism', q: ['criticism of haussmann','why was haussmann hated'], a: 'Republicans hated Haussmann for debt (the city’s finances were opaque), for destroying medieval Paris (350,000 displaced), and for building for the rich. Jules Ferry called his accounts “fantastic.” Haussmann was dismissed in 1870, then vindicated when his sewers stopped cholera and his boulevards proved too useful to undo.', tags: ['history','napoleon-iii'] },
    { id: 'n3-047-positivism', q: ['napoleon iii positivism','auguste comte second empire'], a: 'Auguste Comte, a lapsed Saint-Simonian, coined “positivism” and “sociology” and proposed a Religion of Humanity with priests — engineers — and a calendar of great men. Napoleon III, who liked technocracy but not atheism, kept Comte at arm’s length while employing his pupils as prefects and engineers.', tags: ['history','napoleon-iii'] },
    { id: 'n3-048-miramare', q: ['maximilian miramare','carlota maximilian'], a: 'Maximilian and Carlotta lived at Miramare, a white castle on the Adriatic built for them, before Mexico. After his execution, Carlotta went mad in Europe, believing the French had poisoned her chocolate. The castle remains, empty, a Second Empire folly on the sea.', tags: ['history','napoleon-iii'] },
    { id: 'n3-049-bazaine', q: ['bazaine metz 1870','why did bazaine surrender'], a: 'Marshal Bazaine, commanding the Army of Metz, allowed himself to be encircled and then surrendered 140,000 men on 27 October 1870 without serious breakout attempts. Republicans called it treason; he was tried in 1873 and sentenced to death, commuted to imprisonment. The army that should have saved the empire waited.', tags: ['history','napoleon-iii'] },
    { id: 'n3-050-gambetta', q: ['gambetta balloon 1870','gambetta escape paris'], a: 'Léon Gambetta escaped besieged Paris in a balloon on 7 October 1870 to organise resistance from Tours. The image — republican oratory in a balloon — captured the Third Republic’s myth of itself: improvisation, courage, and the nation in arms, against the empire’s order and failure.', tags: ['history','napoleon-iii'] },
    { id: 'n3-051-3', q: ['napoleon iii and britain','entente cordiale second empire'], a: 'He cultivated Britain: the 1854 alliance, the 1860 free-trade treaty, and the state visit to Windsor. Victoria liked him; Palmerston did not. The entente was personal and commercial, not institutional — when war came in 1870, Britain stayed out, as he had taught it to.', tags: ['history','napoleon-iii'] },
    { id: 'n3-052-2', q: ['napoleon iii and russia','paris peace 1856'], a: 'The Peace of Paris (1856) after Crimea neutralised the Black Sea and, by excluding Russia, ended the Vienna system. Napoleon III had broken Russia’s dominance in Europe, but in doing so removed the counterweight that had kept Prussia in check. The man who made Prussian unification possible was the man who would be its victim.', tags: ['history','napoleon-iii'] },
    { id: 'n3-053-1', q: ['napoleon iii health','napoleon iii kidney stones'], a: 'He suffered agonising bladder stones from the 1860s, which made riding and long councils torture. At Sedan he could barely sit a horse, and decisions were delayed. The empire’s fate was partly urological: a modern state run by a man who was chronically in pain and who hid it.', tags: ['history','napoleon-iii'] },
    { id: 'n3-054-0', q: ['napoleon iii and jews','cremieux decree'], a: 'In 1870 his minister Adolphe Crémieux, a Jewish lawyer, decreed French citizenship for Algerian Jews — the Crémieux Decree — while not extending it to Muslims, creating a legal divide that would poison Algerian politics for a century. It was emancipation as colonial policy.', tags: ['history','napoleon-iii'] },
    { id: 'n3-055-9', q: ['napoleon iii and america civil war','why did napoleon iii not help confederacy'], a: 'He sympathised with the Confederacy as a cotton supplier and a counterweight to the United States, but would not recognise it without Britain, and Britain would not move without him. The result was inaction, which helped the Union and doomed his Mexican adventure once the Union was free to pressure him.', tags: ['history','napoleon-iii'] },
    { id: 'n3-056-8', q: ['napoleon iii censorship liberal'], a: 'The Liberal Empire’s press law (1868) replaced warnings with trials, which opposition papers welcomed — they preferred a courtroom to a prefect’s office. Rochefort’s La Lanterne and Henri Rochefort himself became celebrities by being prosecuted, turning censorship into publicity.', tags: ['history','napoleon-iii'] },
    { id: 'n3-057-7', q: ['napoleon iii and workers international'], a: 'He allowed the French section of the International Workingmen’s Association to meet, hoping to co-opt it. Instead it gave French workers a national network for the first time, which would animate the Commune. Toleration, meant as control, became organisation.', tags: ['history','napoleon-iii'] },
    { id: 'n3-058-6', q: ['napoleon iii and haussmann parks','buttes chaumont'], a: 'The parks — Bois de Boulogne, Bois de Vincennes, Parc des Buttes-Chaumont, Parc Montsouris — were Haussmann’s lungs, engineered from quarries and swamps. Buttes-Chaumont, built on a former gallows and quarry, was the most Saint-Simonian: nature as industry’s compensation.', tags: ['history','napoleon-iii'] },
    { id: 'n3-059-5', q: ['napoleon iii and saint simon','was napoleon iii saint simonian'], a: 'He was not a doctrinaire Saint-Simonian but a practitioner: railways, banks, exhibitions, and “the extinction of pauperism through public works” are Saint-Simon translated into prefects’ circulars. He kept the engineers and dropped the New Christianity — the priesthood without the church.', tags: ['history','napoleon-iii'] },
    { id: 'n3-060-4', q: ['napoleon iii vs de gaulle','bonapartism and gaullism'], a: 'De Gaulle, who wrote his war memoirs with Napoleon’s Saint Helena dictations in mind, was the republican Bonaparte: plebiscite, grandeur, railways as force de frappe, and the leader above parties. The Fifth Republic’s constitution is the Bonapartist constitution made republican.', tags: ['history','napoleon-iii'] }
  ];

  const HIST25_SS = [
    { id: 'ss-001-who-was-saint-simon', q: ['who was saint simon','henri de saint simon','saint simon biography'], a: 'Henri de Saint-Simon (1760–1825), a French aristocrat who fought at Yorktown, lived through revolution and empire, and died poor in Paris, was the first to call for an industrial society run by the “industriels” — scientists, engineers, bankers, and manufacturers — not by priests and nobles. Marx called him a utopian socialist; Comte and Durkheim learned sociology from him.', tags: ['history','saint-simon','philosophy'] },
    { id: 'ss-002-industrial-class', q: ['saint simon industriels','what was industriels saint simon'], a: 'For Saint-Simon, history is the replacement of one ruling class by another: idlers (priests, nobles, lawyers) must give way to industriels, who actually make things. The criterion is usefulness: those who do not produce should not govern. It is the first systematic theory of technocracy.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-003-new-christianity', q: ['what was new christianity saint simon','nouveau christianisme'], a: 'In Le Nouveau Christianisme (1825) — his last work — Saint-Simon argued that Christianity’s essence is “improve the moral and physical condition of the poorest class as quickly as possible,” and that the new priests should be scientists and industrialists. His followers took this literally and tried to found a church.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-004-letters-geneva', q: ['saint simon letters from geneva','saint simon geneva'], a: 'In Letters from an Inhabitant of Geneva (1803) he proposed a Council of Newton: 21 elected scientists and artists should govern Europe in the name of science, replacing the pope and emperor. It sounded mad and was meant as a provocation: reason should have a parliament.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-005-positivism-relation', q: ['saint simon and positivism','saint simon comte'], a: 'Auguste Comte was Saint-Simon’s secretary (1817–24) and broke with him badly, but kept his core idea: society can be studied like nature, and history passes through theological, metaphysical, and positive stages. Sociology — a word Comte coined — is Saint-Simonism made academic and atheist.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-006-enfantin', q: ['who was enfantin','barthelemy enfantin','enfantin saint simonian'], a: 'Barthélemy Prosper Enfantin (1796–1864), polytechnicien and Saint-Simonian pope, led the movement after Saint-Simon’s death, preaching the rehabilitation of the flesh, free love as sacrament, and the union of East and West via the Suez Canal. He ended up as a railway director — prophecy as practice.', tags: ['history','saint-simon'] },
    { id: 'ss-007-bazard', q: ['who was bazard','saint amand bazard'], a: 'Saint-Amand Bazard (1791–1832), co-pope with Enfantin, was the organiser who tried to keep Saint-Simonism as a disciplined socialist movement focused on class and association. The split between Bazard (hierarchy, doctrine) and Enfantin (flesh, feeling) in 1831 broke the church into sect and enterprise.', tags: ['history','saint-simon'] },
    { id: 'ss-008-movement-1825-1832', q: ['what was saint simonian movement','saint simonians 1830','how big was saint simonism'], a: 'Between 1825 and 1832 the Saint-Simonians were a Parisian sensation: they leased a convent at Ménilmontant, wore waistcoats buttoned at the back to require mutual help, preached in workshops, and were tried in 1832 for attacking morals and the family. At their peak they had ~40,000 adherents, mostly artisans and polytechniciens.', tags: ['history','saint-simon'] },
    { id: 'ss-009-trial-1832', q: ['saint simonians trial 1832','why were saint simonians tried'], a: 'In August 1832 Enfantin, Michel Chevalier and others were tried for “outrage to public morals” and illegal association after preaching free love and community of goods. They were convicted, given light sentences, and the movement dissolved as a church — only to reappear as railways, banks, and canals.', tags: ['history','saint-simon'] },
    { id: 'ss-010-women', q: ['saint simonians and women','saint simonism women','claire demar'], a: 'They were early feminists by 1830s standards: Claire Demar, Suzanne Voilquin and others demanded women’s emancipation, divorce reform, and that a female messiah — la Mère — would complete Saint-Simon’s couple. The male leaders, after flirting with the idea, proved less radical than their women followers.', tags: ['history','saint-simon'] },
    { id: 'ss-011-east-west', q: ['saint simonians east west','why did saint simonians want suez'], a: 'Enfantin taught that history was the antagonism and eventual reconciliation of East and West, spirit and matter, male and female. The Suez Canal and later Panama were to be the physical acts of reconciliation — cutting isthmuses as sacraments. Lesseps, though not formally a Saint-Simonian, carried the idea to Suez.', tags: ['history','saint-simon'] },
    { id: 'ss-012-railways', q: ['saint simonians railways','pereire railways'], a: 'The Pereire brothers (Émile and Isaac, Sephardic Jews from Bordeaux) were Saint-Simonians who built French railways, founded Crédit Mobilier, and financed the Parisian suburbs. Their railways were not just transport but doctrine: circulation as progress, the network as the new cathedral.', tags: ['history','saint-simon'] },
    { id: 'ss-013-credit-mobilier', q: ['what was credit mobilier saint simon','credit mobilier 1852'], a: 'Crédit Mobilier (1852) was a Saint-Simonian investment bank that used short-term deposits to fund long-term industrial projects — railways, mines, gas — on the principle of association. It was the bank as Saint-Simon’s “general system of banks” and collapsed in 1867, but the model survived in universal banking.', tags: ['history','saint-simon'] },
    { id: 'ss-014-suez-canal', q: ['saint simonians suez canal','suez canal saint simonism'], a: 'Enfantin’s group surveyed Suez in 1833; Michel Chevalier published on it in 1832; and Lesseps built it (1859–69) with the same polytechnic engineers. The canal was the movement’s cathedral made of sand and water: engineers as priests, capital as liturgy, and the globe as parish.', tags: ['history','saint-simon'] },
    { id: 'ss-015-michel-chevalier', q: ['who was michel chevalier','michel chevalier saint simon'], a: 'Michel Chevalier (1806–1879), polytechnicien, Saint-Simonian editor, then Napoleon III’s free-trade negotiator, linked the two empires: Saint-Simonism and the Second Empire. He wrote on the Mediterranean (Système de la Méditerranée, 1832) as a Saint-Simonian sea, and on free trade as peace through exchange.', tags: ['history','saint-simon'] },
    { id: 'ss-016-hierarchy-merit', q: ['saint simon hierarchy merit','to each according to capacity'], a: 'Their formula, from Saint-Simon via Enfantin, was “to each according to his capacity, to each capacity according to its works” — later vulgarised as “to each according to his needs.” It is hierarchy by merit, not birth, organised as association, not competition: a planned, industrial Christendom.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-017-technocracy', q: ['was saint simon a technocrat','saint simon technocracy'], a: 'Yes, before the word existed. He wanted a parliament of scientists and industrialists — a “Council of Newton” — to replace the political parliament of lawyers. It is the first technocratic utopia: government as administration of things, not as domination of people, a phrase Marx would later borrow.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-018-influence-marx', q: ['saint simon and marx','did marx read saint simon'], a: 'Marx called Saint-Simon, Fourier and Owen “utopian socialists” — utopian because they imagined socialism without class struggle. But he took from Saint-Simon the idea of history as class successive, industry as driving force, and that the state should wither into administration of production.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-019-influence-list', q: ['who did saint simon influence','saint simon influence'], a: 'List is long: Comte and sociology, Enfantin and railways, Michel Chevalier and free trade, Lesseps and Suez, the Pereires and banking, Haussmann’s engineers, and via them, modern France. Even the word “industrialism” and the contrast “industrial vs idler” are his.', tags: ['history','saint-simon'] },
    { id: 'ss-020-decline', q: ['why did saint simonism decline','end of saint simonians'], a: 'It collapsed as a church after the 1832 trial, but succeeded as a network: its members became the engineers, bankers, and administrators of the Second Empire. The church failed, the alumni association built modern France — a very Saint-Simonian outcome: spirit became matter.', tags: ['history','saint-simon'] },
    { id: 'ss-021-rehabilitation-flesh', q: ['saint simonians flesh','rehabilitation of flesh'], a: 'Enfantin’s slogan “rehabilitation of the flesh” meant ending Christianity’s hostility to matter, work, and sensuality. It led to scandal — he demanded the liberation of women and, in his more theatrical phase, that the Saint-Simonian couple must be fully equal, including sexually — and to the trial that broke the movement.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-022-mother', q: ['saint simonian mother','la mere saint simon'], a: 'After Saint-Simon’s death, Enfantin announced the coming of la Mère — the female messiah who, with him as Père, would form the complete priestly couple and reveal the new moral code. Expeditions to the East searched for her; none was found, but the search produced some of the first feminist journalism in France.', tags: ['history','saint-simon'] },
    { id: 'ss-023-vocabulary', q: ['saint simon vocabulary','words invented by saint simon'], a: 'He popularised “industrialism”, “industrialists”, “positive science”, and the pair “organise / organised” as political verbs. “The government of men must be replaced by the administration of things” — a phrase you know from Marx or Lenin — is Saint-Simon’s, via Enfantin.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-024-polytechnique', q: ['saint simonians polytechnique','ecole polytechnique saint simon'], a: 'The École Polytechnique, founded in 1794 to train artillery and engineers, became the Saint-Simonian seminary. Its graduates — Enfantin, Chevalier, the Pereires — saw themselves as the new clergy, with mathematics as liturgy and public works as sacraments.', tags: ['history','saint-simon'] },
    { id: 'ss-025-exhibitions-2', q: ['saint simonians exhibitions','worlds fairs saint simon'], a: 'World exhibitions — London 1851, Paris 1855, 1867 — were Saint-Simonian festivals where industry displayed itself to itself. Enfantin proposed a permanent exhibition as a “temple of industry.” The Eiffel Tower (1889) is the last Saint-Simonian spire: engineering as monument.', tags: ['history','saint-simon'] },
    { id: 'ss-026-compare-fourier', q: ['saint simon vs fourier','fourier vs saint simon'], a: 'Fourier imagined small phalansteries living by passion; Saint-Simon imagined a continental network run by engineers. Fourier was lyrical and local, Saint-Simon was technocratic and central. Marx preferred Saint-Simon’s industrial seriousness to Fourier’s carnival, while keeping Fourier’s critique of the family.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-027-religion-science', q: ['was saint simon religious','saint simon religion science'], a: 'He was not conventionally religious but wanted religion’s social function without its theology: a New Christianity that worshipped productivity and cared for the poor, staffed by scientists. It is Deism turned into administration — God as the law of gravitation, priests as engineers.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-028-association', q: ['saint simon association','what was association saint simon'], a: 'Association was his keyword: association of capital and labour in workshops, of peoples in railways, of East and West in canals. Against liberal “laissez-faire” and revolutionary “struggle,” he offered organisation — the workshop, the bank, and the network as the three forms of peace.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-029-europe', q: ['saint simon europe','saint simon european union'], a: 'In “De la réorganisation de la société européenne” (1814, with Augustin Thierry), he proposed a European parliament of industrialists above nations, with a common code and a canal-linked market. It is the earliest blueprint for a technocratic European Union — and for the idea that peace comes from interdependence, not treaties.', tags: ['history','saint-simon'] },
    { id: 'ss-030-thierry', q: ['saint simon and thierry','augustin thierry saint simon'], a: 'Augustin Thierry, the historian of the Third Estate, was Saint-Simon’s secretary and collaborator. From Saint-Simon he took the idea that history is the struggle of classes — Franks vs Gauls, idlers vs industriels — and applied it to France, inventing class-based historiography before Marx.', tags: ['history','saint-simon'] },
    { id: 'ss-031-bazard-encyclopedia', q: ['bazard exposition doctrine saint simonienne','doctrine saint simonienne'], a: 'Bazard’s “Exposition de la doctrine de Saint-Simon” (1829–30) systematised the master’s fragments into a doctrine: three stages of history (theological, metaphysical, positive), exploitation of man by man giving way to exploitation of nature by man associated. Comte would copy the schema.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-032-claire-demar-2', q: ['claire demar saint simonian','claire demar suicide'], a: 'Claire Demar (1799–1833), Saint-Simonian feminist, demanded that women be freed from marriage as property and that the coming Mother be sought among working women, not bourgeois wives. Her tract “Appel d’une femme au peuple” (1833) was published after her suicide with her lover — a martyrdom for the movement.', tags: ['history','saint-simon'] },
    { id: 'ss-033-suzanne-voilquin', q: ['suzanne voilquin saint simonian','la femme libre'], a: 'Suzanne Voilquin (1801–1876), embroiderer turned Saint-Simonian editor of La Femme libre (1832), the first feminist workers’ paper, later a nurse in the Crimea. She lived the Saint-Simonian passage from workshop to public sphere: association as emancipation.', tags: ['history','saint-simon'] },
    { id: 'ss-034-ismail', q: ['saint simonians egypt','saint simonians in egypt'], a: 'After the 1832 trial, Enfantin led a group to Egypt to preach the union of East and West and to survey a barrage on the Nile. They failed to build it — Mehemet Ali preferred French engineers — but learned hydraulic engineering that would later build Suez. The pilgrimage was both mission and internship.', tags: ['history','saint-simon'] },
    { id: 'ss-035-cercle', q: ['saint simonians circle','saint simonian networks'], a: 'Their strength was a network, not a mass party: former members sat on railway boards, in the Corps des Ponts, in ministries, and in Crédit Mobilier, and recommended each other. It was an old-boy network that believed itself a new church — and for Second Empire France, it was.', tags: ['history','saint-simon'] },
    { id: 'ss-036-memory', q: ['how is saint simon remembered','saint simon statue'], a: 'He has no grand tomb, but his statue is in the Institut, his name is on a Paris street, and his ideas are in every railway timetable, bank, and planning office. The Saint-Simonians failed as saints and succeeded as alumni — which is exactly what their master said industriels do: they build, and others remember.', tags: ['history','saint-simon'] },
    { id: 'ss-037-comte-break', q: ['why did comte break with saint simon','comte saint simon quarrel'], a: 'Comte, who wrote much of Saint-Simon’s later work, broke over authorship and temperament: Saint-Simon was improvisational and aristocratic, Comte was systematic and bourgeois. Comte wanted to be the pope of the new science, not the secretary of an old count. The quarrel was personal and doctrinal.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-038-positivist-calendar', q: ['positivist calendar comte','saint simon calendar'], a: 'Comte’s Positivist Calendar (1849) — 13 months of 28 days, each day a great man, Moses to Bichat — is Saint-Simonism as liturgy. Saint-Simon had proposed a Council of Newton; Comte gave it a calendar. The idea that history is a hierarchy of geniuses is Saint-Simon’s.', tags: ['history','saint-simon'] },
    { id: 'ss-039-durkheim', q: ['durkheim saint simon','durkheim and saint simon'], a: 'Émile Durkheim’s sociology — the division of labour, collective conscience, anomie — is Saint-Simonism made empirical. Durkheim, who wrote his thesis on Saint-Simon’s contemporary Montesquieu, called Saint-Simon the true founder of sociology and positivism’s unacknowledged father.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-040-gender-2', q: ['saint simonians gender','gender equality saint simon'], a: 'Their “rehabilitation of matter” included the rehabilitation of women: property, divorce, and the priestly couple were to be equal. In practice the male hierarchy reproduced itself — Enfantin as Father awaiting the Mother — but the women who left the movement took feminism with them into the 1848 revolution.', tags: ['history','saint-simon'] },
    { id: 'ss-041-banking-2', q: ['saint simonian banking','how did saint simonians invent banking'], a: 'They invented the idea of a banking system as the nervous system of industry: a central bank that is not a merchant’s strongbox but a coordinator of industrial credit. The Banque de France they inherited became, under their pupils, that coordinator.', tags: ['history','saint-simon'] },
    { id: 'ss-042-crimea-nurse', q: ['suzanne voilquin crimea','voilquin nurse'], a: 'Suzanne Voilquin served as a nurse in the Crimea (1854–55), bringing Saint-Simonian ideas of association and hygiene to the battlefield. She was not Nightingale’s subordinate but a parallel experiment: French Saint-Simonian nursing versus British liberal nursing, on the same mud.', tags: ['history','saint-simon'] },
    { id: 'ss-043-haussmann-saint', q: ['was haussmann saint simonian','haussmann saint simon'], a: 'Haussmann was not formally a Saint-Simonian but was their prefect par excellence: a polytechnicien’s son who treated the city as a machine for circulation — water, air, traffic, capital — and rebuilt it with the engineers and bankers the Saint-Simonians had trained.', tags: ['history','saint-simon'] },
    { id: 'ss-044-mediterranean', q: ['chevalier mediterranean system','systeme mediterranee'], a: 'Michel Chevalier’s “Système de la Méditerranée” (1832) imagined the Mediterranean as a Saint-Simonian sea where railways and canals would link East and West, peace through circulation. The book was read by every French engineer who later built Suez, and by the British who tried to stop them.', tags: ['history','saint-simon'] },
    { id: 'ss-045-1848', q: ['saint simonians 1848','1848 revolution saint simon'], a: 'In 1848 former Saint-Simonians were everywhere: Louis Blanc’s National Workshops, the Luxembourg Commission, and the railways that brought troops to crush the June insurrection. The revolution that Saint-Simon had predicted as “industriels versus idlers” happened, and his pupils were on both sides.', tags: ['history','saint-simon'] },
    { id: 'ss-046-decay-2', q: ['saint simonism decay','why saint simonism failed'], a: 'It failed as a religion because French workers wanted wages and votes, not vestments, and because Enfantin’s theatricality alienated the serious polytechniciens. It succeeded as a network because those same serious men needed a doctrine that sanctified what they already did: build.', tags: ['history','saint-simon'] },
    { id: 'ss-047-utopia', q: ['was saint simonism utopian','utopian socialism saint simon'], a: 'Marx called it utopian because it imagined a new society designed by the wise, not won by struggle. Saint-Simonians accepted the insult and turned it: their utopia was a construction site — less New Jerusalem, more Gare du Nord. Utopia as infrastructure.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-048-afterlife', q: ['saint simonism afterlife','where did saint simonism survive'], a: 'It survived in the language of planning: “infrastructure,” “network,” “sector,” “organisation,” and “development” are Saint-Simonian words that entered French and then global bureaucracy. Every five-year plan, every EU cohesion fund, speaks a little Saint-Simonian French.', tags: ['history','saint-simon'] },
    { id: 'ss-049-catholic', q: ['saint simon and catholic church','was saint simon catholic'], a: 'He was born Catholic, died deist, and wanted a church without Christianity: ritual and hierarchy kept, theology replaced by science. The Catholic Church condemned Saint-Simonism as pantheism, and the Saint-Simonians returned the compliment, calling the Church the last corporation of idlers.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-050-europe-2', q: ['saint simon european parliament','saint simon eu'], a: 'His 1814 proposal with Thierry for a European parliament of industrialists, with a common market and a supreme court, was ignored by the Congress of Vienna, which restored kings. A century and a half later, the European Economic Community built it, with engineers and bankers exactly as he had said.', tags: ['history','saint-simon'] }
  ];

  const HIST25_EURO1 = [
    { id: 'euro-001-congress-vienna', q: ['what was congress of vienna','vienna 1814 1815','what did congress of vienna do'], a: 'The Congress of Vienna (1814–15), chaired by Metternich, restored a balance of power after Napoleon: France reduced to 1792 borders but not crushed, a German Confederation of 39 states, an independent Netherlands, and a Concert of Europe where great powers consulted to prevent another hegemony. It worked, after a fashion, for 99 years until 1914.', tags: ['history','europe'] },
    { id: 'euro-002-metternich', q: ['who was metternich','metternich system','what was metternich system'], a: 'Klemens von Metternich (1773–1859), Austrian chancellor, was the architect of the Vienna system: legitimacy (hereditary monarchy), balance, and intervention against revolution. He censored universities (Carlsbad Decrees 1819) and sent troops to crush liberal revolts in Italy and Spain. Liberal historiography made him a reactionary; he saw himself as a doctor for a continent that had had a fever.', tags: ['history','europe'] },
    { id: 'euro-003-1848-revolutions', q: ['what were 1848 revolutions','why 1848 revolutions','1848 europe'], a: 'In 1848 revolutions broke out in Paris, Vienna, Berlin, Milan, Venice, Budapest, and Prague — a liberal-nationalist wave driven by economic crisis, hunger, and the double demand for constitutions and national unity. All failed in the short term (kings returned with armies), but all succeeded in the long term: serfdom ended in Austria, suffrage widened, and nationalism became the language of politics.', tags: ['history','europe'] },
    { id: 'euro-004-liberalism', q: ['what was liberalism 19th century','liberalism europe 1800s','what did liberals want 1848'], a: 'Nineteenth-century liberalism meant constitutional government, equality before law, property rights, free press, and careers open to talent — not yet democracy for the poor or women. It was the doctrine of the educated middle class, lawyers and professors, against both throne and workshop. By 1870 it had become the establishment it had once opposed.', tags: ['history','philosophy'] },
    { id: 'euro-005-nationalism', q: ['what was nationalism 19th century','nationalism europe','how did nationalism start'], a: 'Modern nationalism — the idea that a people with a common language and past should have a state — spread after the French Revolution. It liberal at first (self-determination), then integral after 1870 (my nation right or wrong). It made Germany and Italy, and unmade Austria-Hungary and the Ottoman Empire.', tags: ['history','europe'] },
    { id: 'euro-006-german-unification', q: ['how was germany unified','german unification 1871','bismarck unification'], a: 'Germany was unified not by liberals in 1848 but by Prussia’s wars: against Denmark (1864), Austria (1866), and France (1870–71). Bismarck, Prussian minister-president, used “blood and iron” — a professional army, railways, and diplomatically isolated enemies — to create the German Empire proclaimed at Versailles on 18 January 1871. The liberals got unity, Bismarck got the terms.', tags: ['history','europe'] },
    { id: 'euro-007-italian-unification', q: ['how was italy unified','risorgimento','cavour garibaldi italy'], a: 'The Risorgimento (1815–71) unified peninsula divided into seven states: Cavour’s Piedmont provided diplomacy and French help (1859), Garibaldi provided popular war (1860), and the Savoy monarchy provided a throne. Rome became capital only in 1871, when French troops left after Sedan. Italy was made, in Massimo d’Azeglio’s phrase, but Italians remained to be made.', tags: ['history','europe'] },
    { id: 'euro-008-british-empire-peak', q: ['british empire 19th century','why was britain powerful 1800s','pax britannica'], a: 'After 1815 Britain was workshop, banker, and fleet of the world. The Royal Navy enforced Pax Britannica, free trade and the gold standard moved goods, and a small professional army policed an empire that, by 1900, covered a quarter of the earth. Power was commercial and naval before it was territorial; the empire was often acquired in a fit of absence of mind.', tags: ['history','europe'] },
    { id: 'euro-009-eastern-question', q: ['what was eastern question','ottoman decline 19th century','eastern question europe'], a: 'The “Eastern Question” was what to do as the Ottoman Empire retreated from Europe: who would get the Balkans and the Straits? Britain and France alternately propped up the Ottomans (to block Russia) and partitioned them (when convenient). It produced the Crimean War, Bulgarian horrors, and the 1878 Congress of Berlin that created modern Balkan borders — badly.', tags: ['history','europe'] },
    { id: 'euro-010-enlightenment', q: ['what was enlightenment','age of enlightenment','enlightenment thinkers'], a: 'The Enlightenment (c. 1680–1800) was the claim that reason, not revelation, should organise knowledge and politics. Locke, Montesquieu, Voltaire, Diderot, Kant and others argued for toleration, constitutional government, and that society is improvable. The French Revolution tried to apply it at once, with consequences that still divide people.', tags: ['history','philosophy'] },
    { id: 'euro-011-french-revolution-causes', q: ['why did french revolution happen','causes of french revolution'], a: 'The French Revolution (1789–99) was caused by fiscal crisis (American war plus bad harvests), a rigid estate system that taxed peasants and not nobles, and Enlightenment critique that made privilege look illegitimate. When Louis XVI called the Estates-General for money, the Third Estate declared itself the Nation, and the Bastille fell on 14 July 1789.', tags: ['history','europe'] },
    { id: 'euro-012-revolution-culture', q: ['french revolution culture','revolution and culture'], a: 'The Revolution invented modern politics: nationalism (the levée en masse), human rights (Declaration of the Rights of Man and Citizen, August 1789), and terror as policy (1793–94). It also invented national culture as we know it: the Louvre as public museum, the metric system, and the idea that the past belongs to the people, not the king.', tags: ['history','europe'] },
    { id: 'euro-013-hegel-history', q: ['who was hegel','hegel philosophy history','hegel dialectic'], a: 'G.W.F. Hegel (1770–1831), German idealist, argued history is reason becoming conscious of itself through dialectic: thesis, antithesis, synthesis, with the state as the march of freedom. For liberals he was a conservative (the Prussian state as reason); for Marxists he was a radical stood on his head — Marx “turned Hegel right side up” by making material class, not spirit, the driver.', tags: ['philosophy','hegel'] },
    { id: 'euro-014-kant-enlightenment', q: ['who was kant','kant what is enlightenment','kant categorical imperative'], a: 'Immanuel Kant (1724–1804), Prussian philosopher, defined Enlightenment as “man’s emergence from self-imposed immaturity” and argued for duty via the categorical imperative: act only as you would have all act. His cosmopolitanism — perpetual peace through a federation of republics — is the philosophical ancestor of the EU and the UN.', tags: ['philosophy','kant'] },
    { id: 'euro-015-marx-1848', q: ['who was marx','marx 1848','communist manifesto'], a: 'Karl Marx (1818–1883), with Engels, wrote the Manifesto (1848) as Saint-Simonism turned inside out: history is class struggle, not technocratic association, and the proletariat, not industrialists, is the agent. He praised Saint-Simon’s industrialism but mocked his belief that the rich would simply listen to engineers.', tags: ['philosophy','marx'] },
    { id: 'euro-016-nietzsche-modernity', q: ['who was nietzsche','nietzsche modernity','nietzsche god is dead'], a: 'Friedrich Nietzsche (1844–1900), German philosopher, announced “God is dead” — not as celebration but as crisis: if Christian values collapse, nihilism follows unless new values are created. He despised both nationalism and socialism as herd morals, and his “will to power” was later misused by people he would have despised.', tags: ['philosophy','nietzsche'] },
    { id: 'euro-017-comte-positivism', q: ['who was comte','auguste comte positivism','comte three stages'], a: 'Auguste Comte (1798–1857), Saint-Simon’s secretary turned positivist, divided history into theological, metaphysical, and positive (scientific) stages, and proposed a Religion of Humanity with sociologists as priests. He coined “sociology” and “positivism,” and his calendar of great men is Saint-Simonism as liturgy.', tags: ['philosophy','comte'] },
    { id: 'euro-018-british-reform', q: ['british reform 1832','great reform act','chartism'], a: 'The Great Reform Act (1832) gave the vote to the middle class and abolished rotten boroughs, Chartism (1838–48) demanded universal manhood suffrage and failed, and the Second Reform Act (1867) doubled the electorate to include urban workers. Britain reformed just enough to avoid 1848-style revolution, by accident more than design.', tags: ['history','europe'] },
    { id: 'euro-019-french-third-republic', q: ['what was third republic','french third republic'], a: 'The Third Republic (1870–1940) began as a stopgap after Sedan and lasted 70 years by not deciding what France was: monarchy or republic. It built schools (Ferry laws 1881–82: free, compulsory, secular), colonised Africa, and survived Boulanger, Panama, and Dreyfus by being mediocre and therefore durable.', tags: ['history','europe'] },
    { id: 'euro-020-dreyfus', q: ['what was dreyfus affair','dreyfus affair france'], a: 'In 1894 Captain Alfred Dreyfus, a Jewish artillery officer, was falsely convicted of treason on forged evidence. Émile Zola’s “J’accuse” (1898) made it a national crisis: Dreyfusards (republic, rights) vs anti-Dreyfusards (army, Church). He was pardoned in 1899 and exonerated in 1906, but the divide shaped French politics for a generation.', tags: ['history','europe'] },
    { id: 'euro-021-imperialism', q: ['what was imperialism 19th century','scramble for africa','why did europe colonise'], a: 'The “new imperialism” (1870–1914) saw Europe carve Africa and much of Asia: technology (quinine, machine gun, telegraph), economic rivalry, national prestige, and a genuine belief in a civilising mission mixed with racism. The Berlin Conference (1884–85) regulated the carve-up among Europeans; Africans were not invited.', tags: ['history','europe'] },
    { id: 'euro-022-russian-empire', q: ['russian empire 19th century','tsar alexander','russia 1800s'], a: 'Russia was the gendarme of Europe after 1815 — it crushed the Polish and Hungarian revolts — but was backward: serfdom until 1861, no railways until late, and defeat in Crimea exposed it. The reforms of Alexander II (emancipation 1861, zemstvos) tried to modernise without liberalising, and failed to prevent terrorism and later revolution.', tags: ['history','europe'] },
    { id: 'euro-023-ottoman-tanzimat', q: ['ottoman tanzimat','ottoman reforms 19th century'], a: 'The Tanzimat reforms (1839–76) tried to make the Ottoman Empire a modern, equal state: conscription, law codes, and the 1856 promise of equality for Christians and Jews. They alienated conservatives without satisfying nationalists, and the empire borrowed until bankruptcy in 1875 — after which Europe managed its finances.', tags: ['history','europe'] },
    { id: 'euro-024-habsburg', q: ['habsburg empire 19th century','austro hungarian empire','dual monarchy'], a: 'The Habsburg Empire, a dynastic patchwork of Germans, Hungarians, Czechs, Poles, Italians, Croats and others, survived 1848 by playing nationalities against each other and, after defeat by Prussia in 1866, became the Dual Monarchy of Austria-Hungary (1867): two parliaments, one army, one emperor — a compromise that satisfied no nationality fully.', tags: ['history','europe'] },
    { id: 'euro-025-secularisation', q: ['secularisation europe','church and state 19th century'], a: 'The 19th century slowly secularised Europe: civil marriage, civil registers, secular schools (France 1881), and science as authority. The Catholic Church fought back with Pius IX’s Syllabus of Errors (1864, condemning liberalism, socialism, and progress) and Vatican I’s infallibility (1870). In France the war culminated in the 1905 law separating Church and State.', tags: ['history','philosophy'] },
    { id: 'euro-026-romanticism', q: ['what was romanticism','romanticism europe'], a: 'Romanticism (c. 1790–1840) was the revolt of feeling against Enlightenment reason: the sublime in nature, the genius as prophet, the past as longing. From Goethe and Wordsworth to Delacroix and Chopin, it made the self — not society — the source of truth, and its nationalism made folk song and medievalism political.', tags: ['history','philosophy'] },
    { id: 'euro-027-realism', q: ['what was realism 19th century','realism art literature'], a: 'Realism (c. 1840–80), from Courbet and Flaubert to Zola, claimed to show society as it is: peasants, workers, and the bourgeoisie without idealisation. It was Saint-Simonian in its industrial seriousness — the workshop and the slum as subjects — and scandalous precisely because it refused to flatter.', tags: ['history','philosophy'] },
    { id: 'euro-028-positivism-science', q: ['positivism 19th century','science 19th century europe'], a: 'Positivism made science the model for all knowledge: Comte, Taine, and later Durkheim argued that society, like nature, has laws discoverable by observation. It produced sociology, anthropology, and statistics, and the faith that a well-measured society could be well-administered — the Saint-Simonian dream as method.', tags: ['philosophy','science'] },
    { id: 'euro-029-utilitarianism', q: ['what was utilitarianism','bentham mill utilitarianism'], a: 'Jeremy Bentham and John Stuart Mill argued that the right act is the one that produces the greatest happiness of the greatest number, measurable as pleasure and pain. It was the English, liberal answer to Saint-Simon’s organisation: not association, but calculation, with the state as accountant of happiness.', tags: ['philosophy','europe'] },
    { id: 'euro-030-socialism-origins', q: ['origins of socialism','early socialism','what is socialism 19th century'], a: 'Early socialism was not Marx but Saint-Simon, Fourier, Owen, and Louis Blanc, who argued that the Revolution’s liberty needed organisation to become real. The word “socialism” first appears in the 1830s; by the 1860s it meant the International, trade unions, and the demand that the state organise labour, not just protect property.', tags: ['history','philosophy'] },
    { id: 'euro-031-balance-power', q: ['what was balance of power','balance of power europe'], a: 'Balance of power meant no single state should dominate the continent, as Louis XIV and Napoleon had tried. After Vienna, Britain acted as holder of the balance, intervening against whoever was strongest — France until 1870, then Germany — which is why Britain could seem to have no permanent allies, only permanent interests.', tags: ['history','europe'] },
    { id: 'euro-032-concert-europe', q: ['what was concert of europe','concert of europe'], a: 'The Concert of Europe was the habit of great powers consulting — at congresses in Aachen, Troppau, Laibach, and Verona — to manage crises without general war. It worked for small wars (interventions in Italy and Spain) and failed for big ones (Crimea, then 1914), when the music stopped.', tags: ['history','europe'] },
    { id: 'euro-033-polish-question', q: ['polish question 19th century','poland 19th century'], a: 'Poland, partitioned in 1772–95, existed as an idea and an emigration. Rebellions in 1830–31 and 1863–64 against Russia were crushed, and the Great Powers offered sympathy and nothing else. Chopin’s music and Mickiewicz’s poetry kept a nation alive without a state — the classic 19th-century paradox.', tags: ['history','europe'] },
    { id: 'euro-034-irish-question', q: ['irish question 19th century','ireland 19th century'], a: 'Ireland’s “question” was famine, emigration, and nationalism: the Great Famine (1845–52) killed a million and forced another million to emigrate, while Daniel O’Connell and later Parnell demanded repeal or Home Rule. Britain, the liberal empire, ruled Ireland as a colony 30 miles away.', tags: ['history','europe'] },
    { id: 'euro-035-balkans', q: ['balkans 19th century','balkan nationalism'], a: 'The Balkans — “the powder keg of Europe” — saw Serbia, Greece, Romania and Bulgaria peel away from the Ottoman Empire with Russian help and local revolts. Each new state was smaller than its nationalists dreamed and bordered by disappointed neighbours, which is why the same wars kept recurring.', tags: ['history','europe'] },
    { id: 'euro-036-antisemitism-modern', q: ['modern antisemitism 19th century','when did modern antisemitism start'], a: 'Modern antisemitism, distinct from Christian anti-Judaism, appeared in the 1870s–80s: racial, “scientific,” and political. It blamed Jews for both capitalism (Rothschild) and socialism (Marx), for liberalism and its critique. The Dreyfus affair and Vienna’s Karl Lueger showed it could win elections.', tags: ['history','europe'] },
    { id: 'euro-037-emancipation-jews', q: ['jewish emancipation europe','when were jews emancipated'], a: 'Jews were emancipated by the French Revolution (1791), then by Napoleon’s Code, then more slowly elsewhere: Britain 1858, Austria 1867, Germany 1871, Russia never fully until 1917. Emancipation meant legal equality; social acceptance took longer, and the reaction produced modern antisemitism as backlash.', tags: ['history','europe'] },
    { id: 'euro-038-haussmann-europe', q: ['haussmann influence europe','haussmann other cities'], a: 'Haussmann’s Paris became a global template: Vienna’s Ringstrasse, Barcelona’s Eixample (Cerdà), and even Buenos Aires copied the recipe — wide avenues, sewers, parks, and the idea that the city is a machine for circulation that can be engineered, not grown.', tags: ['history','europe'] },
    { id: 'euro-039-railway-time', q: ['railways and time','standard time railways'], a: 'Railways created standard time: local noon varied by town, but timetables needed one time. Britain adopted Greenwich Mean Time for railways in 1847, France in 1891. The train made Europe punctual, and punctuality made modern discipline — schools, factories, and armies all learned it from the railway.', tags: ['history','europe'] },
    { id: 'euro-040-photography', q: ['photography 19th century','when was photography invented'], a: 'Daguerre’s process (1839) made images democratic: by the 1860s a worker could have his portrait for a franc. Photography changed memory — the dead could be kept — and evidence: it made war visible (Crimea, American Civil War) and the slum documentable (Atget, later Jacob Riis).', tags: ['history','europe'] },
    { id: 'euro-041-darwin', q: ['who was darwin','darwin origin of species','darwin impact'], a: 'Charles Darwin’s On the Origin of Species (1859) argued that species evolve by natural selection, not design. In Europe it was read as more than biology: it challenged the Church, gave liberals a language of progress, and, misapplied as “social Darwinism,” gave imperialists and racists a language of survival.', tags: ['history','philosophy'] },
    { id: 'euro-042-pasteur', q: ['who was pasteur','pasteur germ theory'], a: 'Louis Pasteur (1822–1895) proved that germs cause fermentation and disease, invented pasteurisation and vaccines for anthrax and rabies, and made hygiene a science. His Institute (1887) was Saint-Simonian: a private, industrial laboratory for public health, funded by subscription and the state.', tags: ['history','science'] },
    { id: 'euro-043-novel', q: ['19th century novel','why was novel important 19th century'], a: 'The novel became the 19th century’s great form because it could do what Saint-Simonism wanted: show the whole social system in one story. Balzac’s Comédie humaine, Dickens’s London, Tolstoy’s War and Peace, and Zola’s Rougon-Macquart are all attempts to map society as a network that the novel can make visible.', tags: ['history','philosophy'] },
    { id: 'euro-044-opera', q: ['opera 19th century','verdi wagner opera'], a: 'Opera was the mass medium of nationalism: Verdi’s choruses in Nabucco and Aida taught Italians to be Italian, Wagner’s Ring taught Germans to be Germanic. Audiences sang along, and censors tried — and failed — to stop them. The opera house was a parliament that worked.', tags: ['history','europe'] },
    { id: 'euro-045-museums', q: ['museums 19th century','why were museums built'], a: 'The 19th century invented the public museum — the Louvre opened to the public in 1793, the British Museum in 1753 but expanded, the Hermitage in 1852 — to make the past belong to the nation, not the prince. Museums taught citizens to be citizens by walking them past their collective property.', tags: ['history','europe'] },
    { id: 'euro-046-statistics', q: ['statistics 19th century','when was statistics invented'], a: 'Statistics — the word means “state-istics” — was the Saint-Simonian science par excellence: the state counting itself. Quetelet’s “average man,” censuses, and mortality tables made society visible as a population with laws, not just anecdotes. The modern state began when it learned to count the poor.', tags: ['history','philosophy'] },
    { id: 'euro-047-crime-punishment', q: ['prison 19th century','when were prisons invented'], a: 'Modern prison — the penitentiary as reform, not just punishment — was a 19th-century invention: Bentham’s panopticon, the Pennsylvania and Auburn systems, and the French maisons centrales. The same engineers who built railways built prisons: society as a machine with corrigible parts.', tags: ['history','europe'] },
    { id: 'euro-048-education-mass', q: ['mass education 19th century','when did schools become compulsory'], a: 'Mass schooling became compulsory in most of Western Europe between the 1870s and 1880s (France 1881–82 Ferry laws, Britain 1880). The aim was not just literacy but the nation: one language, one history, one map on the wall. The schoolteacher became the Republic’s priest.', tags: ['history','europe'] },
    { id: 'euro-049-press', q: ['press 19th century','newspapers 1800s'], a: 'The press became a political power when the rotary press and the telegraph made cheap dailies possible. By the 1860s Le Petit Journal sold 300,000 copies a day, and a scandal could bring down a minister. The press was the Saint-Simonian network made of paper: circulation as progress.', tags: ['history','europe'] },
    { id: 'euro-050-time-discipline', q: ['time discipline 19th century','how did factories change time'], a: 'Factories taught time discipline: bells, clocks, and fines for lateness replaced task time (work until done) with clock time (work until the hour). E.P. Thompson called it the most profound change in human experience after the Neolithic: the clock, not the sun, became the master.', tags: ['history','philosophy'] }
  ];

  const HIST25_EURO2 = [
    { id: 'euro-051-exhibitions', q: ['world exhibitions 19th century','crystal palace'], a: 'The Great Exhibition of 1851 in London’s Crystal Palace — 100,000 exhibits, 6 million visitors — was the first world’s fair, and Prince Albert’s Saint-Simonian moment: industry displaying itself to itself as progress. Every later exhibition, to Paris 1889, copied its logic.', tags: ['history','europe'] },
    { id: 'euro-052-colonial-exhibitions', q: ['colonial exhibitions','human zoos'], a: 'Late-century exhibitions displayed colonial peoples in “villages” alongside machines — the dark side of Saint-Simonian display. The 1889 Paris fair had a “Negro Village” while the Eiffel Tower celebrated engineering; the same crowd applauded both, without seeing a contradiction.', tags: ['history','europe'] },
    { id: 'euro-053-anomie', q: ['what is anomie','durkheim anomie'], a: 'Émile Durkheim’s anomie — normlessness when old rules collapse and new ones have not formed — described the 19th-century experience of rapid industrialisation: suicide, he noted in 1897, rose when society changed too fast. It is Saint-Simon’s industrial society with the price tag attached.', tags: ['philosophy','durkheim'] },
    { id: 'euro-054-weber', q: ['who was max weber','weber protestant ethic'], a: 'Max Weber (1864–1920), German sociologist, argued that modern rationalisation — bureaucracy, calculation, disenchantment — was both efficient and imprisoning. His “iron cage” is the Saint-Simonian Council of Newton grown up and discovered to be a filing cabinet.', tags: ['philosophy','weber'] },
    { id: 'euro-055-toqueville', q: ['who was tocqueville','tocqueville democracy'], a: 'Alexis de Tocqueville (1805–1859), who toured America in 1831, warned that democracy brings equality but also a new, soft despotism: the tyranny of the majority and administrative centralisation. His Democracy in America (1835–40) remains the best book on what democracy does to the soul.', tags: ['philosophy','tocqueville'] },
    { id: 'euro-056-mill-liberty', q: ['mill on liberty','john stuart mill liberty'], a: 'John Stuart Mill’s On Liberty (1859) argued that the only justification for power over an individual is to prevent harm to others, and that eccentricity is not a luxury but a safeguard for progress. It is liberalism’s most eloquent defence of being left alone — and of being strange.', tags: ['philosophy','mill'] },
    { id: 'euro-057-kierkegaard', q: ['who was kierkegaard','kierkegaard existentialism'], a: 'Søren Kierkegaard (1813–1855), Danish philosopher, made the individual’s choice — the leap of faith — the centre, against Hegel’s system and Saint-Simon’s association. He is the first existentialist: truth is subjectivity, and the crowd is untruth.', tags: ['philosophy','kierkegaard'] },
    { id: 'euro-058-schopenhauer', q: ['who was schopenhauer','schopenhauer will'], a: 'Arthur Schopenhauer (1788–1860) argued that the world is will — blind, striving — and representation, and that the best we can do is aesthetic contemplation and compassion. His pessimism influenced Wagner, Nietzsche, and Freud, and his insult “Hegel was a charlatan” delighted Nietzsche.', tags: ['philosophy','schopenhauer'] },
    { id: 'euro-059-1848-women', q: ['women 1848','female revolutionaries 1848'], a: 'Women were everywhere in 1848 — on barricades, in clubs, editing La Voix des femmes — and everywhere excluded from its settlements. The revolution that demanded association for men restored the family as property for women. The Saint-Simonian feminists who had demanded the Mother were told to go home.', tags: ['history','europe'] },
    { id: 'euro-060-1848-workers-2', q: ['workers 1848','june days 1848'], a: 'The June Days (23–26 June 1848) in Paris — workers who had built barricades in February to win the Republic, then built them again when the Republic closed the National Workshops — were crushed by General Cavaignac with 1,500 dead and 15,000 arrested. The workers learned that the Republic could shoot, and the Republic learned that the workers would not be managed.', tags: ['history','europe'] },
    { id: 'euro-061-britain-free-trade', q: ['britain corn laws','repeal corn laws'], a: 'The Repeal of the Corn Laws (1846) by Peel, splitting his own party, made Britain a free-trade nation. It was the liberal moment par excellence: cheap bread for workers, cheap imports for industry, and the idea that interdependence, not protection, prevents war — Saint-Simonism in English.', tags: ['history','europe'] },
    { id: 'euro-062-germany-zollverein', q: ['what was zollverein','zollverein germany'], a: 'The Zollverein (1834), Prussia’s customs union, abolished internal tariffs among 18 German states and made Prussia the economic centre of Germany before it was the political one. It was Saint-Simonism without the name: circulation as unification, and the railway as constitution.', tags: ['history','europe'] },
    { id: 'euro-063-railway-empire', q: ['railways and empire','railways colonialism'], a: 'Railways were empire: the Trans-Siberian (1891–1916), the Berlin-Baghdad (1903–40), and the Cape-to-Cairo dream were all attempts to bind territory with steel. In Europe they made mobilization timetables — Schlieffen’s plan was a railway timetable — and made 1914 possible.', tags: ['history','europe'] },
    { id: 'euro-064-telegraph', q: ['telegraph 19th century','when was telegraph invented'], a: 'The electric telegraph (Cooke and Wheatstone 1837, Morse 1844) made news instantaneous: by 1866 a cable linked Europe and America. It made the press global, the stock market national, and diplomacy faster — and therefore more prone to panic. Bismarck’s Ems Dispatch was a telegraph that caused a war.', tags: ['history','europe'] },
    { id: 'euro-065-urbanisation', q: ['urbanisation 19th century','industrial cities'], a: 'In 1800 3% of the world lived in cities; in 1900 15% did. Manchester, Lille, and Łódź grew tenfold in a generation, with no sewers, no parks, and little law. The city was the 19th century’s great problem — and Haussmann’s answer was to rebuild it as a machine.', tags: ['history','europe'] },
    { id: 'euro-066-public-health', q: ['public health 19th century','cholera 19th century'], a: 'Cholera — 1832, 1848, 1854, 1866 — was the 19th century’s pandemic, killing 1% of France in 1832 alone. It made public health a state task: sewers (London’s Bazalgette, Paris’s Belgrand), clean water, and vital statistics. The state learned to see the population as a body.', tags: ['history','europe'] },
    { id: 'euro-067-eiffel', q: ['when was eiffel tower built','why was eiffel tower built'], a: 'The Eiffel Tower (1887–89) was built for the 1889 Exposition Universelle as a temporary showcase for French engineering, hated by artists (“this tragic street lamp”) and loved by engineers. It was the Saint-Simonian spire made of iron: 300 metres of calculation that became Paris.', tags: ['history','europe'] },
    { id: 'euro-068-sewers', q: ['sewers 19th century','haussmann sewers'], a: 'Haussmann’s sewers — 600 km by 1870, compared to 200 km before — were his most Saint-Simonian achievement: invisible, rational, and vital. They stopped cholera and made Paris the first city where you could flush without thinking about where “away” was.', tags: ['history','europe'] },
    { id: 'euro-069-department-store', q: ['department store history','bon marche'], a: 'Le Bon Marché and its imitators invented modern retail: fixed prices (no haggling), returns, mail order, and the window display. The crowd became the customer, and the crowd’s desire became a science. The department store was the workshop turned inside out.', tags: ['history','europe'] },
    { id: 'euro-070-birth-rate', q: ['birth rate 19th century','demographic transition'], a: 'France was the first to experience demographic transition: birth rates fell from 32 per 1,000 in 1815 to 21 in 1900, before Germany or England. Peasants limited births to keep farms intact, and the bourgeoisie to keep fortunes intact. The state noticed and worried — depopulation became a political fear after 1870.', tags: ['history','europe'] },
    { id: 'euro-071-anarchism', q: ['what was anarchism 19th century','bakunin kropotkin'], a: 'Anarchism — Bakunin, Kropotkin, and the bomb-throwers — was the critique of Saint-Simonism from the left: why replace the priest with the engineer? The engineer would be just as authoritarian. Their answer was mutual aid and the commune, not the plan and the bank.', tags: ['history','philosophy'] },
    { id: 'euro-072-syndicalism', q: ['what was syndicalism','sorel syndicalism'], a: 'Georges Sorel’s syndicalism argued that the general strike, not parliament, was the workers’ true parliament. It was anti-Saint-Simonian: myth and violence, not calculation and association, would save labour from bureaucracy. Mussolini and some socialists both borrowed it, for opposite ends.', tags: ['history','philosophy'] },
    { id: 'euro-073-feminism-2', q: ['feminism 19th century','first wave feminism'], a: 'First-wave feminism — Olympe de Gouges (1791), Mary Wollstonecraft (1792), the Saint-Simonian women, and later the suffragettes — demanded education, property, and the vote. By 1900 women could vote only in New Zealand and parts of Australia and America; Europe would wait until after the war that feminism had tried to prevent.', tags: ['history','europe'] },
    { id: 'euro-074-education-philosophy', q: ['philosophy of education 19th century','herbart'], a: 'Johann Herbart argued that education is formation of character through instruction, with stages (clarity, association, system, method). His ideas, filtered through Prussian teacher seminaries, made the classroom a factory for the nation — orderly, graded, and examined, like the railway.', tags: ['philosophy','education'] },
    { id: 'euro-075-positivist-education', q: ['comte education','positivist education'], a: 'Comte wanted a positivist education: mathematics, astronomy, physics, chemistry, biology, and finally sociology — the six sciences in order of complexity, each resting on the former. It is the Saint-Simonian curriculum: from number to society, without theology.', tags: ['philosophy','comte'] },
    { id: 'euro-076-humboldt', q: ['who was humboldt','alexander von humboldt'], a: 'Alexander von Humboldt (1769–1859), German naturalist, mapped the cosmos as interconnected: “Alles ist Wechselwirkung.” His Kosmos (1845–62) inspired Darwin and American transcendentalists and gave Saint-Simonism a natural philosophy: the world as a single, measurable system.', tags: ['history','science'] },
    { id: 'euro-077-ranke', q: ['who was ranke','leopold von ranke history'], a: 'Leopold von Ranke (1795–1886), German historian, insisted history be written “as it actually was” (wie es eigentlich gewesen), from archives, not philosophy. Against Hegel and Saint-Simon’s grand schemas, he offered source criticism — the method that still underpins serious history.', tags: ['history','philosophy'] },
    { id: 'euro-078-burckhardt', q: ['who was burckhardt','jacob burckhardt'], a: 'Jacob Burckhardt (1818–1897), Swiss historian of the Renaissance and Greece, warned that the 19th century’s faith in progress was naïve. His “terrible simplifiers” would use Hegel and Saint-Simon to justify power, and the result would be a new barbarism with better railways.', tags: ['history','philosophy'] },
    { id: 'euro-079-taine', q: ['who was taine','hippolyte taine'], a: 'Hippolyte Taine (1828–1893), positivist critic, argued that literature is determined by race, milieu, and moment — a deterministic aesthetics that made criticism a science. Zola called him master; later critics called him reductionist, but his ambition was Saint-Simonian: explain culture as you would explain a bridge.', tags: ['philosophy','taine'] },
    { id: 'euro-080-renan', q: ['who was renan','ernest renan'], a: 'Ernest Renan (1823–1892), philologist and historian of religion, wrote the Life of Jesus (1863) as history, not dogma, and defined the nation as a daily plebiscite — a will to live together, not a race or language. The definition is Saint-Simonian: association, not blood.', tags: ['philosophy','renan'] },
    { id: 'euro-081-michelet', q: ['who was michelet','jules michelet'], a: 'Jules Michelet (1798–1874), French historian, gave the Revolution its romantic history: the people as hero, the crowd as sacred. His History of the French Revolution and History of France made the archives sing, and taught the Third Republic to love the Revolution as its origin myth.', tags: ['history','europe'] },
    { id: 'euro-082-tocqueville-2', q: ['tocqueville america','tocqueville centralisation'], a: 'Tocqueville, as a deputy in 1848, saw the June Days and concluded that centralisation — the French state that Napoleon had perfected — was both France’s strength and its danger: it made revolution easy (seize Paris, seize France) and liberty hard (no local counterweight).', tags: ['philosophy','tocqueville'] },
    { id: 'euro-083-constant', q: ['who was benjamin constant','constant liberty'], a: 'Benjamin Constant (1767–1830), Swiss-French liberal, distinguished the liberty of the ancients (participation in power) from the liberty of the moderns (security from power). The Revolution had confused them; the Restoration must protect the second, or the first would become terror again.', tags: ['philosophy','constant'] },
    { id: 'euro-084-guizot', q: ['who was guizot','francois guizot'], a: 'François Guizot (1787–1874), historian and minister to Louis-Philippe, told the French “Enrich yourselves” — by work and merit, not privilege. His juste milieu (middle way) was liberalism as government, not critique, and it fell in 1848 because the middle way satisfied neither the workshop nor the throne.', tags: ['history','europe'] },
    { id: 'euro-085-thiers', q: ['who was thiers','adolphe thiers'], a: 'Adolphe Thiers (1797–1877), historian of the Revolution and Empire, president who crushed the Commune in 1871 with the army he had rebuilt. He was the bourgeoisie’s statesman: order, property, and the Republic as the regime that divides us least.', tags: ['history','europe'] },
    { id: 'euro-086-gambetta', q: ['who was gambetta','gambetta republic'], a: 'Léon Gambetta (1838–1882), the Republic’s orator who escaped Paris by balloon, founded the opportunistic Republic: no more revolutions, but schools, railways, and the tricolour as compromise. He made the Republic respectable to peasants who had voted Bonapartist.', tags: ['history','europe'] },
    { id: 'euro-087-ferry', q: ['who was jules ferry','ferry laws'], a: 'Jules Ferry (1832–1893), premier, made primary school free, compulsory, and secular (1881–82) and began French colonial expansion. His two projects were one: the school to make Frenchmen, the empire to make France great. The left forgave the second for the first.', tags: ['history','europe'] },
    { id: 'euro-088-boulanger', q: ['who was boulanger','boulanger affair'], a: 'General Georges Boulanger, war minister in 1886, was the man on horseback that every Bonapartist dreamed of: handsome, revanchist, and vague. He nearly staged a coup in 1889, then fled and shot himself on his mistress’s grave. The Republic survived because Boulanger hesitated — the classic fate of the half-Bonaparte.', tags: ['history','europe'] },
    { id: 'euro-089-dreyfus-2', q: ['dreyfus affair second','zola jaccuse'], a: 'Zola’s “J’accuse…!” (13 January 1898, L’Aurore) listed the forgeries and named the generals. He was tried for libel and fled to England. The affair split France into two Frances that still exist: the Republic of rights and the France of the army, each convinced the other betrays the nation.', tags: ['history','europe'] },
    { id: 'euro-090-colonial-congo', q: ['congo 19th century','leopold congo'], a: 'King Leopold II of Belgium’s Congo Free State (1885–1908), a private colony, killed an estimated 10 million through forced labour for rubber. It was imperialism without even the pretext of Saint-Simonian progress — just extraction, until international scandal forced the Belgian state to take over.', tags: ['history','europe'] },
    { id: 'euro-091-ottoman-balkan-wars', q: ['balkan wars 1912','balkan wars'], a: 'The Balkan Wars (1912–13) — Serbia, Greece, Bulgaria and Montenegro against the Ottomans, then against each other — doubled Serbia’s size and left Bulgaria resentful, Austria alarmed, and Russia committed. The next Balkan crisis, in June 1914 at Sarajevo, became European.', tags: ['history','europe'] },
    { id: 'euro-092-berlin-conference', q: ['berlin conference 1884','berlin conference africa'], a: 'The Berlin Conference (1884–85), called by Bismarck, regulated European claims in Africa: effective occupation plus free trade on the Congo. It did not partition Africa on a map with a ruler — that myth is later — but it made partition legitimate, and the scramble accelerated.', tags: ['history','europe'] },
    { id: 'euro-093-eiffel-2', q: ['eiffel tower controversy','eiffel tower 1889'], a: 'Artists petitioned against the Eiffel Tower as “the dishonour of Paris,” a factory chimney. Guy de Maupassant ate lunch in its restaurant because it was the only place in Paris where he could not see it. Parisians learned to love it only when it became useful — as a radio mast.', tags: ['history','europe'] },
    { id: 'euro-094-sewer-2', q: ['sewers paris london','bazalgette belgrand'], a: 'London’s sewers by Bazalgette (1858–65) after the Great Stink, and Paris’s by Belgrand under Haussmann, were the two great Saint-Simonian sewers: invisible, expensive, and more important than any palace. They are why we can drink tap water and why cities stopped dying every summer.', tags: ['history','europe'] },
    { id: 'euro-095-department-store-2', q: ['department store le bon marche','zola bon marche'], a: 'Zola researched Au Bonheur des Dames (1883) by working in Le Bon Marché. The novel shows the new commerce as Saint-Simonian drama: the small shopkeeper ruined, the crowd seduced, and the machine — credit, delivery, returns — victorious. The crowd was the new protagonist.', tags: ['history','europe'] },
    { id: 'euro-096-birth-control', q: ['birth control 19th century','malthus'], a: 'Thomas Malthus (1798) had warned that population grows geometrically, food arithmetically. By the 1880s France proved him wrong — or right, depending on view: peasants controlled births, and the state worried about depopulation as a military problem, not a moral one.', tags: ['history','europe'] },
    { id: 'euro-097-anarchist-bombs', q: ['anarchist bombs 1890s','ravachol'], a: 'Anarchist bombings — Ravachol, Vaillant (who bombed the Chamber of Deputies in 1893), and Émile Henry — were propaganda by deed: the idea that a bomb can speak where a pamphlet cannot. The state answered with the lois scélérates (1893–94) restricting the press, and the cycle escalated.', tags: ['history','europe'] },
    { id: 'euro-098-syndicalist-strike', q: ['syndicalism strike','general strike 1906'], a: 'The CGT’s 1906 Charter of Amiens declared the union independent of parties and committed to the general strike as the road to socialism. It was Sorel’s myth made programme: the strike as Saint-Simonian festival turned inside out — not association, but refusal.', tags: ['history','philosophy'] },
    { id: 'euro-099-feminist-vote', q: ['suffragettes 19th century','when did women get vote europe'], a: 'The suffragettes — British (WSPU, 1903), French, German — demanded the vote as the key to all other rights. By 1914 only Finland (1906), Norway (1913) and a few others had it; most of Europe waited until after the war that the vote was meant to prevent.', tags: ['history','europe'] },
    { id: 'euro-100-education-herbart', q: ['herbart education','johann herbart'], a: 'Herbart’s four formal steps (clarity, association, system, method) made teaching a system, not an art. The model spread through Prussian seminaries and then French écoles normales, making the lesson as graded as the railway and the lesson plan as important as the lesson.', tags: ['philosophy','education'] },
    { id: 'euro-101-humboldt-kosmos', q: ['humboldt kosmos','what was kosmos humboldt'], a: 'Humboldt’s Kosmos tried to show nature as a whole, from nebulae to mosses, measured and interconnected. It was the last attempt to hold science and beauty together before they specialised apart. Darwin took it on the Beagle; the rest of us forgot it until ecology revived it.', tags: ['history','science'] },
    { id: 'euro-102-ranke-archive', q: ['ranke archive','ranke wie es eigentlich gewesen'], a: 'Ranke taught historians to prefer the archive to the memoir: “You have not seen it, you have only read it in the newspapers.” His students filled seminars with source criticism, while Saint-Simonians filled ministries with plans. Both believed history could be a science, but they meant different sciences.', tags: ['history','philosophy'] },
    { id: 'euro-103-burckhardt-civilisation', q: ['burckhardt civilisation','burckhardt renaissance'], a: 'Burckhardt’s Civilisation of the Renaissance in Italy (1860) argued that the Renaissance invented the individual — “the veil first melted into air.” It is the classic statement that culture, not politics, makes the self, against the Hegelian and Saint-Simonian view that the state or industry does.', tags: ['history','philosophy'] },
    { id: 'euro-104-taine-milieu', q: ['taine race milieu moment','taine determinism'], a: 'Taine’s triad — race, milieu, moment — made criticism deterministic: a work is the product of its conditions, like a chemical precipitate. It was positivism as literary criticism, and it made the critic a sociologist before the word was common.', tags: ['philosophy','taine'] },
    { id: 'euro-105-renan-nation-2', q: ['renan what is a nation','renan nation plebiscite'], a: 'Renan’s “What is a Nation?” (1882), given after the loss of Alsace-Lorraine, argued that a nation is not race, language, or geography, but a spiritual principle: a shared past and the will to live together, confirmed daily. It was the best answer French republicans had to German racial nationalism.', tags: ['philosophy','renan'] },
    { id: 'euro-106-michelet-people', q: ['michelet the people','michelet le peuple'], a: 'Michelet’s Le Peuple (1846) made the worker the hero of history, not as a sociological category but as a suffering, redeemable humanity. His Grace (the grace of the people) is Saint-Simon’s industriel seen through a Romantic’s tears.', tags: ['history','europe'] },
    { id: 'euro-107-constant-2', q: ['constant ancient modern liberty','constant 1819'], a: 'Constant’s 1819 lecture “The Liberty of Ancients Compared with that of Moderns” warned that Rousseau’s ancient liberty — collective participation — becomes terror when applied to modern, commercial society, which needs private liberty: commerce, speech, and being left alone. It is the liberal warning against both Jacobins and Bonapartes.', tags: ['philosophy','constant'] },
    { id: 'euro-108-guizot-enrich', q: ['guizot enrich yourselves','guizot middle way'], a: 'Guizot’s “Enrichissez-vous” was not bourgeois cynicism but doctrine: the only legitimate aristocracy is that of merit, and merit shows itself in work and saving. The July Monarchy fell because “enrich yourselves” satisfied those who already had, and insulted those who had not.', tags: ['history','europe'] },
    { id: 'euro-109-thiers-commune', q: ['thiers and commune','thiers versailles'], a: 'Thiers, who had written the history of the Revolution as the triumph of the bourgeoisie, made that history real in May 1871: the bourgeois Republic, with the army of the Empire, shot the Paris Commune in the streets Thiers had helped Haussmann build. History as autobiography.', tags: ['history','europe'] },
    { id: 'euro-110-gambetta-2', q: ['gambetta republic','gambetta opportunism'], a: 'Gambetta’s “opportunism” — the Republic must be the regime that divides us least, so seize the opportune moment — was Saint-Simonism without engineers: the Republic as association, not as doctrine. Ferry’s schools were its Code, and the railway was its Concordat.', tags: ['history','europe'] },
    { id: 'euro-111-ferry-2', q: ['ferry colonial','jules ferry empire'], a: 'Ferry famously said “a superior race has the right to civilise an inferior one” — a phrase that still poisons his memory. He believed empire was the economic outlet for industrial overproduction and the moral school for the Republic. The left forgave him for the schools, but the phrase remained.', tags: ['history','europe'] },
    { id: 'euro-112-boulanger-2', q: ['boulanger populism','boulanger and bonapartism'], a: 'Boulanger’s movement was the first modern populism: a general, not a party, with posters, songs, and a plebiscitary campaign. It failed because Boulanger, offered the Elysée on a plate, asked for a ministry instead. The Bonapartist always hesitates at the door.', tags: ['history','europe'] },
    { id: 'euro-113-dreyfus-3', q: ['dreyfus affair consequences','what did dreyfus affair change'], a: 'The affair created modern France’s two tribes: the Republic of Dreyfusards (intellectuals, socialists, radicals) and the anti-Dreyfusards (army, Church, nationalists). The 1905 separation of Church and State and the 1914 Union sacrée were both, in different ways, attempts to close the wound it opened.', tags: ['history','europe'] },
    { id: 'euro-114-congo-2', q: ['congo free state leopold'], a: 'The Congo’s rubber quotas — hands cut off for missed quotas — were photographed by missionaries and publicised by E.D. Morel and Roger Casement. The scandal created the first modern humanitarian campaign, with mass meetings in Europe and America, and forced Leopold to sell the Congo to Belgium in 1908.', tags: ['history','europe'] },
    { id: 'euro-115-balkan-2', q: ['balkans powder keg','why balkans powder keg'], a: 'The phrase “powder keg of Europe” was coined because the Balkans had more nationalists than nations, and more great powers than could be satisfied. The 1878 Berlin settlement pleased no one fully, which was its point: a powder keg that was managed until the manager — Britain — was no longer willing to manage it.', tags: ['history','europe'] },
    { id: 'euro-116-berlin-2', q: ['berlin conference myths','did berlin conference carve africa'], a: 'Popular memory has Bismarck carving Africa with a ruler; in fact the conference set rules for future claims (effective occupation, free navigation) and did not draw most borders. The carving was done bilaterally, on the ground, by surveyors and soldiers, not by diplomats in Berlin.', tags: ['history','europe'] },
    { id: 'euro-117-eiffel-3', q: ['eiffel tower utilitarian','eiffel tower radio'], a: 'The Tower survived because it was useful: from 1903 it was a radio mast, then a transmitter for the BBC and French radio. The artists who hated it as useless were proven wrong by the engineers who kept it as infrastructure — a Saint-Simonian moral in iron.', tags: ['history','europe'] },
    { id: 'euro-118-sewer-3', q: ['sewers and cholera','how did sewers stop cholera'], a: 'John Snow’s 1854 Broad Street map showed cholera was water-borne, not miasma. Bazalgette’s intercepting sewers and Belgrand’s Paris sewers, both built on that insight, stopped the bacterium’s commute. The city’s most important monument is underground.', tags: ['history','europe'] },
    { id: 'euro-119-department-3', q: ['department store and women','department store female'], a: 'The department store was the first public space where bourgeois women could go alone without a chaperone. The crowd, the window, and the fixed price made it respectable. The store taught women to be consumers, and women taught the store to be a theatre.', tags: ['history','europe'] },
    { id: 'euro-120-birth-2', q: ['france depopulation','france birth rate 19th century'], a: 'France’s low birth rate became a military obsession after 1871: how to field an army against Germany’s growing population? Pronatalist leagues, medals for large families, and the 1920 ban on contraception were the answer — the demographic transition as national security problem.', tags: ['history','europe'] }
  ];

  const HIST25 = [...HIST25_NAP1, ...HIST25_NAP2, ...HIST25_N3A, ...HIST25_N3B, ...HIST25_SS, ...HIST25_EURO1, ...HIST25_EURO2];

  const OFFLINE31 = [
  {
    "id": "31-python-language",
    "q": [
      "what is python",
      "python",
      "python programming"
    ],
    "a": "Python is a general-purpose programming language with readable syntax and a large library ecosystem. It is widely used for automation, data analysis, backend services, and machine learning. Compared with JavaScript, it is less commonly used for code running directly in a web browser.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-ram",
    "q": [
      "what is ram",
      "ram",
      "random access memory"
    ],
    "a": "RAM is fast working memory used by running programs. Ordinary RAM loses its contents when power is removed. More RAM can let you run larger programs or more programs at once, but it does not replace long-term storage.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-ssd",
    "q": [
      "what is an ssd",
      "ssd",
      "solid state drive"
    ],
    "a": "An SSD stores files in nonvolatile flash memory, so data normally remains after power is removed. It has no spinning disks and generally provides faster random access than a hard drive. It is slower than RAM and serves a different purpose: persistent storage rather than active working memory.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-mitosis",
    "q": [
      "what is mitosis",
      "mitosis"
    ],
    "a": "Mitosis separates duplicated chromosomes into two nuclei, usually followed by division into two cells. The resulting cells ordinarily have the same chromosome number as the original cell. It supports growth, tissue repair, and some forms of asexual reproduction.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-meiosis",
    "q": [
      "what is meiosis",
      "meiosis"
    ],
    "a": "Meiosis uses two cell divisions after one round of DNA replication to produce cells with half the original chromosome number. Crossing over and chromosome assortment create genetic variation. In humans it is part of producing eggs and sperm, unlike mitosis which normally preserves chromosome number.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-photosynthesis-basics",
    "q": [
      "what is photosynthesis",
      "photosynthesis",
      "explain photosynthesis"
    ],
    "a": "Photosynthesis uses light energy to build sugars from carbon dioxide and water. Plants, algae, and cyanobacteria perform oxygen-producing photosynthesis, releasing oxygen as a byproduct. In simple terms, plants use sunlight to make food; the energy then supports much of the food web.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-weather-basics",
    "q": [
      "what is weather",
      "weather definition"
    ],
    "a": "Weather is the short-term condition of the atmosphere at a particular place, including temperature, rain, wind, and humidity. Climate describes patterns over much longer periods, commonly using 30-year averages. A cold day does not by itself disprove a warming climate.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-deflation",
    "q": [
      "what is deflation",
      "deflation"
    ],
    "a": "Deflation is a sustained decline in the general price level, not merely one item getting cheaper. It increases the purchasing power of money but can increase the real burden of fixed debts. Disinflation is different: prices are still rising, but the inflation rate is falling.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-correlation",
    "q": [
      "what is correlation",
      "correlation"
    ],
    "a": "Correlation describes how variables vary together; it does not by itself show that one causes the other. A common cause, chance, or reversed direction can explain an association. To argue causation, look for a plausible mechanism and evidence that rules out important alternatives.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-causation",
    "q": [
      "what is causation",
      "causation"
    ],
    "a": "Causation means that changing one factor produces a change in another under specified conditions. Randomized experiments can help isolate a causal effect; observational studies need stronger assumptions to address confounding. Causal claims should state the population, comparison, and limits of the evidence.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-http",
    "q": [
      "what is http",
      "http"
    ],
    "a": "HTTP is an application protocol for exchanging requests and responses, often between browsers and web servers. Plain HTTP does not encrypt the traffic in transit. HTTPS adds TLS to protect confidentiality, integrity, and server authentication.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-https",
    "q": [
      "what is https",
      "https"
    ],
    "a": "HTTPS is HTTP carried over TLS. It encrypts data in transit and checks the server certificate, helping prevent eavesdropping and tampering. It does not guarantee that a website is honest or that its content is correct.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-list-python",
    "q": [
      "what is a python list",
      "python list"
    ],
    "a": "A Python list is an ordered, mutable collection. Use a list when you need to append, remove, or replace elements. Lists can hold mixed types, though consistent element types often make code clearer.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-tuple-python",
    "q": [
      "what is a python tuple",
      "python tuple"
    ],
    "a": "A Python tuple is an ordered collection whose element references cannot be changed after creation. It is useful for fixed records and returning multiple values. A tuple is hashable only if all its elements are hashable, and mutable objects inside it can still change.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-active-recall",
    "q": [
      "what is active recall",
      "active recall"
    ],
    "a": "Active recall means trying to retrieve information from memory before checking the answer. Practice questions, flashcards, and explaining a topic without notes are examples. Check your mistakes afterward rather than repeatedly rehearsing an incorrect answer.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-spaced-repetition",
    "q": [
      "what is spaced repetition",
      "spaced repetition"
    ],
    "a": "Spaced repetition spreads review sessions over time instead of cramming them together. Revisit material after some forgetting, shortening the interval for difficult items and lengthening it for well-recalled ones. Combining spacing with retrieval practice is generally more effective than passive rereading alone.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-budget-plan",
    "q": [
      "how to make a budget",
      "monthly budget"
    ],
    "a": "Start with take-home income and essential fixed bills, then estimate variable essentials such as food and transport. Set aside money for irregular bills, debt payments, and savings before assigning discretionary spending. Compare planned and actual spending each month and adjust; percentage rules are starting points, not requirements.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-debugging-workflow",
    "q": [
      "how to debug code",
      "debugging checklist"
    ],
    "a": "Reproduce the failure with the smallest reliable example and record the exact error. Compare expected and actual behavior, inspect inputs and state, and test one hypothesis at a time. Add a regression test once you fix it so the same failure is easier to catch next time.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-study-plan",
    "q": [
      "how to plan studying",
      "study plan"
    ],
    "a": "List the topics and the date you need to know them by, then test yourself to find weak areas. Allocate short focused sessions to retrieval practice, worked examples, and reviewing mistakes. Leave time for spaced review rather than filling every session with new material.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-email-template",
    "q": [
      "how to write a professional email",
      "professional email template"
    ],
    "a": "Use a subject that names the action or topic. Start with the reason for writing, add only necessary context, and end with a specific next step or question. Template: Hello [name], I am writing about [topic]. [Key context.] Could you [action] by [date]? Thank you, [name].",
    "tags": [
      "general"
    ]
  }
];


  /* New cards for 3.4 — food, sports, brands, geography, science, culture, everyday */
/* ========================================================================
   MORE34 — 100 new knowledge cards for Arkven 3.4
   Food & drink, sports, brands, modern life, geography, and more.
   ========================================================================== */

const MORE34 = [
  /* ------------------------------------------------------------------ */
  /* FOOD & DRINK                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'food-haagen-dazs',
    q: ['what is haagen-dazs', 'haagen dazs', 'who made haagen dazs', 'is haagen dazs really danish',
        'where is haagen dazs from', 'haagen dazs origin'],
    a: 'Häagen-Dazs is an American ice cream brand founded in 1961 by Reuben Mattus in the Bronx, New York. The name is meaningless — Mattus invented it to sound Danish or Scandinavian, giving the brand a European sophistication it never had. There is no umlaut in any Scandinavian language, and the company has no Danish origin. It started with three flavours — vanilla, chocolate and coffee — and pioneered super-premium ice cream with high butterfat content and no artificial ingredients. It is now owned by General Mills (US and Canada) and Froneri (rest of world).',
    tags: ['food', 'brands', 'ice-cream']
  },
  {
    id: 'food-espresso',
    q: ['what is espresso', 'espresso meaning', 'how does espresso work', 'espresso vs coffee'],
    a: 'Espresso is coffee brewed by forcing hot water (90–96 °C) through finely ground beans under high pressure (~9 bar), producing a small, concentrated shot with crema on top. It originated in early 20th-century Italy. The word comes from Italian "expressed" — pressed out. A shot is typically 25–30 ml and forms the base for lattes, cappuccinos, and flat whites.',
    tags: ['food', 'drink']
  },
  {
    id: 'food-sourdough',
    q: ['what is sourdough', 'sourdough bread', 'how does sourdough work'],
    a: 'Sourdough bread uses wild yeast and lactic acid bacteria instead of commercial yeast. A starter — flour and water left to ferment — captures these microbes from the environment and the flour itself. The long fermentation (12–24 hours) produces a tangy flavour, chewy texture, and better keeping quality. It is one of the oldest forms of leavened bread, dating back thousands of years.',
    tags: ['food', 'cooking']
  },
  {
    id: 'food-kimchi',
    q: ['what is kimchi', 'kimchi meaning', 'how is kimchi made'],
    a: 'Kimchi is a Korean fermented vegetable dish, most commonly made with napa cabbage, radish, garlic, ginger, and gochugaru (red chilli flakes). The lacto-fermentation produces lactic acid, giving it a sour, umami-rich flavour. It has been a staple of Korean cuisine for centuries and was added to UNESCO\'s Intangible Cultural Heritage list in 2013.',
    tags: ['food', 'culture']
  },
  {
    id: 'food-sushi',
    q: ['what is sushi', 'sushi meaning', 'history of sushi'],
    a: 'Sushi is a Japanese dish of vinegared rice combined with seafood, vegetables, and sometimes tropical fruits. The word "sushi" refers to the rice, not the fish. Originally a preservation method from Southeast Asia (fermenting fish in rice), it evolved in Edo (Tokyo) in the early 19th century into the hand-pressed nigiri form. Sushi as we know it — raw fish on rice — is relatively modern.',
    tags: ['food', 'culture', 'japan']
  },
  {
    id: 'food-kombucha',
    q: ['what is kombucha', 'kombucha meaning', 'is kombucha healthy'],
    a: 'Kombucha is a fermented tea made by adding a SCOBY (symbiotic culture of bacteria and yeast) to sweetened tea and letting it ferment for 1–3 weeks. It produces a slightly fizzy, tart drink with trace amounts of alcohol. Health claims (gut health, immunity) are largely unproven in rigorous studies, though the fermentation does produce organic acids and probiotics.',
    tags: ['food', 'health']
  },
  {
    id: 'food-matcha',
    q: ['what is matcha', 'matcha tea', 'matcha vs green tea'],
    a: 'Matcha is finely ground powder of specially grown and processed green tea leaves. The plants are shade-grown for 3–4 weeks before harvest, increasing chlorophyll and L-theanine. Unlike regular green tea where you steep and discard leaves, with matcha you consume the whole leaf, which means more caffeine (~70 mg per cup) and more antioxidants.',
    tags: ['food', 'drink', 'japan']
  },
  {
    id: 'food-sourdough-starter',
    q: ['how to make a sourdough starter', 'sourdough starter', 'what is a sourdough starter'],
    a: 'Mix equal parts flour and water in a jar, leave loosely covered at room temperature, and feed daily by discarding half and adding fresh flour and water. After 5–7 days wild yeast and bacteria colonise the mixture, creating a bubbly, tangy culture. It is alive — it needs regular feeding or refrigeration to survive.',
    tags: ['food', 'cooking', 'practical']
  },
  {
    id: 'food-umami',
    q: ['what is umami', 'umami meaning', 'fifth taste', 'umami flavour'],
    a: 'Umami is the fifth basic taste (after sweet, sour, salty, bitter), identified by Japanese chemist Kikunae Ikeda in 1908. It is triggered by glutamate and nucleotides found in aged cheese, soy sauce, tomatoes, mushrooms, and meat. The word means "pleasant savoury taste" in Japanese. MSG (monosodium glutamate) is its concentrated form.',
    tags: ['food', 'science']
  },
  {
    id: 'food-cold-brew',
    q: ['what is cold brew coffee', 'cold brew vs iced coffee', 'how to make cold brew'],
    a: 'Cold brew steeps coarsely ground coffee in cold water for 12–24 hours, then strains. The slow extraction produces a smoother, less acidic concentrate than hot-brewed coffee poured over ice (which is iced coffee, a different thing). Cold brew typically has more caffeine per volume because the concentrate is stronger.',
    tags: ['food', 'drink']
  },
  {
    id: 'food-oat-milk',
    q: ['what is oat milk', 'oat milk vs regular milk', 'is oat milk healthy'],
    a: 'Oat milk is made by blending oats with water and straining. It has a naturally sweet, creamy taste and froths well for coffee. Nutritionally it is lower in protein than cow\'s milk and soy milk but often fortified with calcium and vitamins. Some brands add oil for texture. It has a lower environmental footprint than dairy and almond milk in water use.',
    tags: ['food', 'health', 'environment']
  },
  {
    id: 'food-kombucha-scoby',
    q: ['what is a scoby', 'scoby meaning'],
    a: 'SCOBY stands for Symbiotic Culture Of Bacteria and Yeast — a rubbery, cellulose-based biofilm that floats on fermenting tea. It houses the microorganisms that convert sugar into the acids, carbon dioxide, and trace alcohol that make kombucha tangy. Each batch grows a new layer, so a single starter can produce kombucha indefinitely.',
    tags: ['food', 'science']
  },
  {
    id: 'food-champagne',
    q: ['what is champagne', 'champagne vs sparkling wine', 'how is champagne made'],
    a: 'Champagne is sparkling wine produced exclusively in the Champagne region of France using the méthode champenoise: a second fermentation in the bottle creates the bubbles. The name is legally protected — sparkling wine from anywhere else cannot be called Champagne. The three main grapes are Chardonnay, Pinot Noir, and Pinot Meunier.',
    tags: ['food', 'drink', 'culture']
  },
  {
    id: 'food-kobe-beef',
    q: ['what is kobe beef', 'kobe beef meaning', 'is kobe beef worth it'],
    a: 'Kobe beef comes from Tajima-gyu cattle raised in Japan\'s Hyōgo Prefecture, slaughtered in Kobe. It must meet strict marbling scores (BMS 6+), carcass weight limits, and fat quality standards. Authentic Kobe is rarely exported; most "Kobe beef" sold internationally is Wagyu (a broader category) or mislabelled. The high marbling gives it a buttery texture and rich umami.',
    tags: ['food', 'japan']
  },
  {
    id: 'food-fermentation',
    q: ['what is fermentation', 'fermentation meaning', 'how does fermentation work'],
    a: 'Fermentation is a metabolic process where microorganisms (yeast, bacteria) convert sugars into acids, gases, or alcohol in the absence of oxygen. It preserves food, creates complex flavours, and can produce beneficial compounds. Examples: bread (yeast), yogurt (lactic bacteria), beer (yeast), sauerkraut (lactic bacteria), wine (yeast).',
    tags: ['food', 'science']
  },

  /* ------------------------------------------------------------------ */
  /* SPORTS                                                              */
  /* ------------------------------------------------------------------ */
  {
    id: 'sport-cricket',
    q: ['what is cricket', 'cricket rules', 'how does cricket work'],
    a: 'Cricket is a bat-and-ball sport played between two teams of 11 on a grass field with a 22-yard pitch. One team bats, trying to score runs; the other bowls and fields, trying to dismiss batters. Formats range from Test matches (up to 5 days) to T20 (about 3 hours). It is most popular in India, Australia, England, Pakistan, and the West Indies.',
    tags: ['sport']
  },
  {
    id: 'sport-formula1',
    q: ['what is formula 1', 'formula 1 rules', 'f1 racing'],
    a: 'Formula 1 is the highest class of single-seater auto racing, governed by the FIA. Teams design and build their own cars within strict technical regulations. A season consists of Grand Prix races held worldwide on purpose-built circuits and street tracks. Drivers compete for the World Championship; teams compete for the Constructors\' Championship. Lewis Hamilton and Michael Schumacher share the record of 7 drivers\' titles.',
    tags: ['sport', 'technology']
  },
  {
    id: 'sport-rugby',
    q: ['what is rugby', 'rugby rules', 'rugby vs football'],
    a: 'Rugby is a contact sport played with an oval ball. Two main codes exist: Rugby Union (15 players, continuous play) and Rugby League (13 players, set of six tackles). Points come from tries (5 in union, 4 in league), conversions, penalties, and drop goals. The Rugby World Cup is held every four years; New Zealand, South Africa, and England are traditional powers.',
    tags: ['sport']
  },
  {
    id: 'sport-tennis-grand-slam',
    q: ['what are the grand slams in tennis', 'tennis grand slams', 'four grand slams'],
    a: 'The four Grand Slam tournaments are the Australian Open (January, hard court, Melbourne), the French Open (May–June, clay, Paris), Wimbledon (June–July, grass, London), and the US Open (August–September, hard court, New York). Winning all four in a calendar year is a Grand Slam — achieved by only five players in singles.',
    tags: ['sport']
  },
  {
    id: 'sport-basketball',
    q: ['what is basketball', 'basketball rules', 'nba meaning'],
    a: 'Basketball is a team sport where two teams of five try to score by shooting a ball through the opponent\'s hoop (3.05 m high). A field goal inside the three-point line is worth 2 points, beyond it 3, and a free throw 1. The NBA (National Basketball Association) in North America is the world\'s premier league. The sport was invented by James Naismith in 1891 in Springfield, Massachusetts.',
    tags: ['sport']
  },
  {
    id: 'sport-tour-de-france',
    q: ['what is the tour de france', 'tour de france meaning'],
    a: 'The Tour de France is the most prestigious cycling stage race, held annually since 1903. It covers roughly 3,500 km over 21 stages in July, traversing France and sometimes neighbouring countries. Riders compete for the overall leader\'s yellow jersey (maillot jaune), plus classifications for sprinters (green), climbers (polka dot), and young riders (white).',
    tags: ['sport']
  },
  {
    id: 'sport-olympics-history',
    q: ['when did the olympics start', 'history of the olympics', 'ancient olympics'],
    a: 'The ancient Olympics began in 776 BCE at Olympia, Greece, and ran every four years for nearly 12 centuries until Roman Emperor Theodosius I banned them in 393 CE. The modern Olympics were revived by Pierre de Coubertin in 1896 in Athens. The first Games had 241 athletes from 14 nations; the 2024 Paris Games had over 10,000 from 206 nations.',
    tags: ['sport', 'history']
  },
  {
    id: 'sport-world-cup',
    q: ['what is the fifa world cup', 'when is the world cup', 'world cup history'],
    a: 'The FIFA World Cup is the most-watched sporting event on Earth, held every four years since 1930 (except 1942 and 1946). Brazil has won it five times, Germany and Italy four each. The 2022 tournament in Qatar was the first held in winter (November–December). The 2026 World Cup in the US, Canada, and Mexico will be the first with 48 teams.',
    tags: ['sport']
  },

  /* ------------------------------------------------------------------ */
  /* BRANDS & COMPANIES                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'brand-apple',
    q: ['who founded apple', 'apple history', 'when was apple founded'],
    a: 'Apple Inc. was founded on 1 April 1976 by Steve Jobs, Steve Wozniak, and Ronald Wayne in a garage in Los Altos, California. The Apple I was a hand-built circuit board; the Apple II (1977) brought colour graphics and made the company. After near-bankruptcy in 1997 and Jobs\' return, the iMac, iPod, iPhone, and iPad made it the world\'s most valuable company.',
    tags: ['tech', 'brands']
  },
  {
    id: 'brand-tesla',
    q: ['who founded tesla', 'tesla history', 'when was tesla founded'],
    a: 'Tesla, Inc. was incorporated in 2003 by Martin Eberhard and Marc Tarpenning. Elon Musk joined as chairman and lead investor in the Series A round (2004) and later became CEO. The Roadster (2008) was the first production electric car with lithium-ion batteries to exceed 200 miles of range. The Model S (2012), Model 3 (2017), and Model Y (2020) made EVs mainstream.',
    tags: ['tech', 'brands']
  },
  {
    id: 'brand-google',
    q: ['who founded google', 'google history', 'when was google founded'],
    a: 'Google was founded in September 1998 by Larry Page and Sergey Brin while they were PhD students at Stanford. Their PageRank algorithm ranked web pages by the number and quality of links pointing to them, producing better search results than existing engines. The company restructured as Alphabet Inc. in 2015. Google processes roughly 8.5 billion searches per day.',
    tags: ['tech', 'brands']
  },
  {
    id: 'brand-nike',
    q: ['who founded nike', 'nike history', 'nike meaning'],
    a: 'Nike was founded in 1964 as Blue Ribbon Sports by Phil Knight and Bill Bowerman, a track coach at the University of Oregon. It became Nike, Inc. in 1978, named after the Greek goddess of victory. Bowerman\'s waffle-iron sole and the 1988 "Just Do It" campaign made it the world\'s largest sportswear company. The swoosh logo was designed by graphic design student Carolyn Davidson for $35.',
    tags: ['brands', 'sport']
  },
  {
    id: 'brand-starbucks',
    q: ['who founded starbucks', 'starbucks history'],
    a: 'Starbucks was founded in 1971 in Seattle by Jerry Baldwin, Zev Siegl, and Gordon Bowker as a coffee bean retailer. Howard Schultz joined in 1982, visited Milan espresso bars, and convinced the founders to serve drinks. After buying the company in 1987 he expanded it into a global chain popularising espresso-based drinks in countries with no café culture. It now has over 35,000 stores worldwide.',
    tags: ['brands', 'food']
  },

  /* ------------------------------------------------------------------ */
  /* GEOGRAPHY — MORE COUNTRIES & CITIES                                 */
  /* ------------------------------------------------------------------ */
  {
    id: 'geo-south-korea-capital',
    q: ['capital of south korea', 'what is the capital of south korea', 'seoul capital'],
    a: 'Seoul, officially the Seoul Special City, is the capital of South Korea. With roughly 10 million people in the city proper and 25 million in the greater metropolitan area, it is one of the world\'s largest cities. It sits on the Han River in northwestern South Korea.',
    tags: ['geography']
  },
  {
    id: 'geo-mexico-capital',
    q: ['capital of mexico', 'what is the capital of mexico'],
    a: 'Mexico City (Ciudad de México), built on the ruins of the Aztec capital Tenochtitlan. At over 21 million in the metro area, it is the largest city in the Western Hemisphere and one of the highest major cities at 2,240 m elevation.',
    tags: ['geography']
  },
  {
    id: 'geo-thailand-capital',
    q: ['capital of thailand', 'what is the capital of thailand', 'bangkok capital'],
    a: 'Bangkok (Krung Thep Maha Nakhon), on the Chao Phraya River. Its ceremonial Thai name is the longest place name in the world. With about 10 million people, it is Thailand\'s political, economic, and cultural centre.',
    tags: ['geography']
  },
  {
    id: 'geo-kenya-capital',
    q: ['capital of kenya', 'what is the capital of kenya'],
    a: 'Nairobi, founded in 1899 as a rail depot during construction of the Uganda Railway. It became capital of British East Africa in 1907 and independent Kenya\'s capital in 1963. The Nairobi National Park, unique among world capitals, sits within the city limits.',
    tags: ['geography']
  },
  {
    id: 'geo-turkey-capital',
    q: ['capital of turkey', 'capital of türkiye', 'what is the capital of turkey'],
    a: 'Ankara, not Istanbul. Ankara became the capital in 1923 when Mustafa Kemal Atatürk founded the Republic of Turkey, choosing it over the Ottoman capital Istanbul for its central location and symbolic break with the empire.',
    tags: ['geography']
  },
  {
    id: 'geo-peru-capital',
    q: ['capital of peru', 'what is the capital of peru'],
    a: 'Lima, on the Pacific coast, founded by Francisco Pizarro in 1535 as the capital of the Spanish Viceroyalty of Peru. It is the country\'s political, cultural, and economic centre, with about 10 million in the metro area.',
    tags: ['geography']
  },
  {
    id: 'geo-argentina-capital',
    q: ['capital of argentina', 'what is the capital of argentina'],
    a: 'Buenos Aires, on the Río de la Plata. The "Paris of South America" is known for tango, wide boulevards, and a European architectural heritage. The city is an autonomous federal district; the metro area has about 15 million people.',
    tags: ['geography']
  },
  {
    id: 'geo-vietnam-capital',
    q: ['capital of vietnam', 'what is the capital of vietnam'],
    a: 'Hanoi, in the north on the Red River, has been Vietnam\'s capital for most of its history. The Old Quarter\'s narrow streets date to the 11th century. Ho Chi Minh City (Saigon) is the largest city but not the capital.',
    tags: ['geography']
  },
  {
    id: 'geo-nigeria-capital',
    q: ['capital of nigeria', 'what is the capital of nigeria'],
    a: 'Abuja, a planned city that replaced Lagos as capital in 1991, chosen for its central location in a country divided between a Muslim north and Christian south. Lagos remains the largest city and economic hub.',
    tags: ['geography']
  },
  {
    id: 'geo-philippines-capital',
    q: ['capital of philippines', 'what is the capital of philippines'],
    a: 'Manila, on the island of Luzon. The Manila metropolitan area (Metro Manila) includes Quezon City and has about 14 million people, making it one of the most densely populated urban areas in the world.',
    tags: ['geography']
  },
  {
    id: 'geo-portugal-capital',
    q: ['capital of portugal', 'what is the capital of portugal'],
    a: 'Lisbon (Lisboa), on the Tagus River near the Atlantic coast. Western Europe\'s oldest capital city after Athens, it was devastated by a massive earthquake in 1755 and rebuilt on a grid plan by the Marquis of Pombal.',
    tags: ['geography']
  },
  {
    id: 'geo-greece-capital',
    q: ['capital of greece', 'what is the capital of greece'],
    a: 'Athens, one of the world\'s oldest cities with recorded history spanning 3,400 years. The Acropolis and Parthenon date to the 5th century BCE, when Athens was the birthplace of democracy, Western philosophy, and theatre.',
    tags: ['geography']
  },
  {
    id: 'geo-nz-capital',
    q: ['capital of new zealand', 'what is the capital of new zealand'],
    a: 'Wellington, at the south-western tip of the North Island, replaced Auckland as capital in 1865 for its more central location. It is one of the windiest cities in the world and has a compact, walkable downtown.',
    tags: ['geography']
  },

  /* ------------------------------------------------------------------ */
  /* SCIENCE & NATURE                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'sci-neutron-star',
    q: ['what is a neutron star', 'neutron star meaning'],
    a: 'A neutron star is the collapsed core of a massive star after a supernova — a city-sized ball (about 20 km diameter) so dense that a teaspoon weighs about 6 billion tonnes. They spin rapidly (some hundreds of times per second) and have magnetic fields trillions of times Earth\'s. Those that emit beams of radiation are called pulsars.',
    tags: ['science', 'astronomy']
  },
  {
    id: 'sci-dark-matter',
    q: ['what is dark matter', 'dark matter meaning', 'does dark matter exist'],
    a: 'Dark matter is a hypothetical form of matter that does not emit, absorb, or reflect light, making it invisible to telescopes. It is inferred from its gravitational effects on visible matter — galaxies rotate too fast for the matter we can see. It is estimated to make up about 27% of the universe, but its nature remains unknown despite decades of experiments.',
    tags: ['science', 'astronomy']
  },
  {
    id: 'sci-dark-energy',
    q: ['what is dark energy', 'dark energy meaning'],
    a: 'Dark energy is the name given to whatever is causing the expansion of the universe to accelerate. Discovered in 1998 through observations of distant supernovae, it makes up roughly 68% of the universe. Its nature is one of the biggest open questions in physics — it could be a property of space itself (the cosmological constant) or something more exotic.',
    tags: ['science', 'astronomy']
  },
  {
    id: 'sci-crispr',
    q: ['what is crispr', 'crispr meaning', 'crispr gene editing'],
    a: 'CRISPR-Cas9 is a molecular tool that can cut DNA at a specific location, allowing genes to be deleted, inserted, or replaced. Adapted from a bacterial immune system, it was developed as a gene-editing tool by Jennifer Doudna and Emmanuelle Charpentier (Nobel Prize 2020). It is cheaper, faster, and more precise than previous methods, with applications from disease treatment to agriculture.',
    tags: ['science', 'biology', 'tech']
  },
  {
    id: 'sci-mrna',
    q: ['what is mrna', 'mrna vaccine', 'how do mrna vaccines work'],
    a: 'mRNA (messenger ribonucleic acid) carries genetic instructions from DNA to the cell\'s protein-making machinery. mRNA vaccines deliver synthetic mRNA that instructs cells to produce a viral protein (e.g., the spike protein of SARS-CoV-2), training the immune system without using the actual virus. The Pfizer-BioNTech and Moderna COVID-19 vaccines were the first approved mRNA vaccines.',
    tags: ['science', 'health']
  },
  {
    id: 'sci-gut-brain',
    q: ['gut brain connection', 'gut brain axis', 'does gut health affect brain'],
    a: 'The gut-brain axis is a bidirectional communication network linking the enteric nervous system (gut) with the central nervous system. The vagus nerve, immune signalling, and gut microbiome metabolites all influence mood, cognition, and stress response. About 95% of serotonin is produced in the gut. Research links gut microbiome diversity to mental health, though clinical applications are still emerging.',
    tags: ['science', 'health', 'biology']
  },
  {
    id: 'sci-plastic-pollution',
    q: ['what is plastic pollution', 'how much plastic is in the ocean', 'plastic in ocean'],
    a: 'An estimated 8–12 million tonnes of plastic enter the ocean each year, with about 150 million tonnes already circulating. Microplastics (fragments under 5 mm) have been found in human blood, placenta, breast milk, and the deepest ocean trenches. Only about 9% of all plastic ever produced has been recycled. The Great Pacific Garbage Patch is a concentration zone, not a solid island.',
    tags: ['science', 'nature', 'environment']
  },
  {
    id: 'sci-renewable-energy',
    q: ['what is renewable energy', 'types of renewable energy', 'solar vs wind energy'],
    a: 'Renewable energy comes from sources that replenish naturally: solar (photovoltaic panels), wind (turbines), hydroelectric (dams), geothermal (Earth\'s heat), and biomass (organic matter). Solar and wind are now the cheapest new electricity sources in most of the world. The main challenge is intermittency — the sun does not always shine and the wind does not always blow — requiring storage or backup.',
    tags: ['science', 'environment', 'tech']
  },
  {
    id: 'sci-carbon-capture',
    q: ['what is carbon capture', 'carbon capture meaning', 'does carbon capture work'],
    a: 'Carbon capture and storage (CCS) removes CO₂ from industrial emissions or directly from the atmosphere (DAC — direct air capture) and stores it underground. Current technology works but is expensive ($250–600/tonne for DAC) and scales slowly. The world emits about 37 billion tonnes of CO₂ per year; current CCS capacity captures about 45 million tonnes — roughly 0.1%.',
    tags: ['science', 'environment']
  },
  {
    id: 'sci-permafrost',
    q: ['what is permafrost', 'permafrost thawing', 'permafrost climate'],
    a: 'Permafrost is ground that stays frozen for at least two consecutive years, found across Siberia, Alaska, Canada, and the Arctic. It contains an estimated 1,500 billion tonnes of carbon — twice what is in the atmosphere. As it thaws from warming temperatures, it releases methane and CO₂, potentially creating a feedback loop that accelerates climate change.',
    tags: ['science', 'nature', 'environment']
  },
  {
    id: 'sci-electron',
    q: ['what is an electron', 'define electron'],
    a: 'An electron is a subatomic particle with a negative charge, found orbiting the nucleus of an atom. It is about 1/1836th the mass of a proton. Electrons are responsible for chemical bonding, electricity, and magnetism. The flow of electrons through a conductor is electric current.',
    tags: ['science', 'physics']
  },
  {
    id: 'sci-proton',
    q: ['what is a proton', 'define proton'],
    a: 'A proton is a subatomic particle in the nucleus of an atom with a positive charge equal in magnitude to the electron\'s negative charge. The number of protons defines the element (hydrogen has 1, carbon has 6). Protons are made of two up quarks and one down quark, bound by the strong force.',
    tags: ['science', 'physics']
  },

  /* ------------------------------------------------------------------ */
  /* TECHNOLOGY                                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'tech-5g',
    q: ['what is 5g', '5g meaning', '5g vs 4g'],
    a: '5G is the fifth generation of mobile network technology, offering peak speeds up to 10 Gbps (10–100× faster than 4G), lower latency (~1 ms), and the ability to connect many more devices per cell tower. It uses higher-frequency radio waves (including millimetre wave) alongside traditional bands. Rollout has been uneven; mmWave is fast but has very short range.',
    tags: ['tech']
  },
  {
    id: 'tech-quantum-computing',
    q: ['what is quantum computing', 'quantum computer meaning', 'how do quantum computers work'],
    a: 'Quantum computers use qubits instead of classical bits. A qubit can be in a superposition of 0 and 1 simultaneously, and qubits can be entangled — measuring one instantly affects the other. This lets certain algorithms (factoring, simulation) run exponentially faster than classical machines. Current quantum computers are noisy and small (100–1,000 qubits); practical, error-corrected machines are years away.',
    tags: ['tech', 'science']
  },
  {
    id: 'tech-ev',
    q: ['what is an electric vehicle', 'ev meaning', 'how do electric cars work'],
    a: 'An electric vehicle (EV) uses one or more electric motors powered by a battery pack, charged from the grid. No internal combustion engine, no tailpipe emissions. Modern EVs typically use lithium-ion batteries with ranges of 250–400 miles. Charging times vary: DC fast charging (150–350 kW) can add 200 miles in 20–30 minutes; home charging (7–11 kW) takes overnight.',
    tags: ['tech', 'environment']
  },
  {
    id: 'tech-self-driving',
    q: ['what is self driving', 'autonomous vehicles', 'how do self driving cars work'],
    a: 'Self-driving cars use sensors (cameras, LiDAR, radar) and AI to perceive their environment and navigate without human input. The SAE defines six levels (0–5); most current systems are Level 2 (driver assists like Tesla Autopilot) or Level 3 (conditional automation in limited areas). Full Level 5 autonomy — any road, any weather, no human — does not yet exist commercially.',
    tags: ['tech']
  },
  {
    id: 'tech-cybersecurity',
    q: ['what is cybersecurity', 'cybersecurity meaning'],
    a: 'Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorised access, and damage. It covers network security, application security, information security, disaster recovery, and end-user education. The field grows as everything connects to the internet; global cybercrime costs are estimated at $8–10 trillion per year.',
    tags: ['tech']
  },
  {
    id: 'tech-wifi',
    q: ['what is wifi', 'wifi meaning', 'how does wifi work'],
    a: 'Wi-Fi is a wireless networking technology using radio waves (2.4 GHz and 5 GHz bands, with 6 GHz added in Wi-Fi 6E) to connect devices to a local network and the internet. The name is a trademark of the Wi-Fi Alliance, not an abbreviation of "wireless fidelity" — that is a common misconception. Wi-Fi 7 (802.11be) offers theoretical speeds up to 46 Gbps.',
    tags: ['tech']
  },
  {
    id: 'tech-vpn',
    q: ['what is a vpn', 'vpn meaning', 'how does a vpn work'],
    a: 'A VPN (Virtual Private Network) creates an encrypted tunnel between your device and a VPN server, hiding your IP address and encrypting your internet traffic. It protects data on public Wi-Fi, masks your location, and can bypass geographic content restrictions. It does not make you anonymous — the VPN provider can still see your traffic unless combined with other privacy measures.',
    tags: ['tech']
  },

  /* ------------------------------------------------------------------ */
  /* PSYCHOLOGY & MENTAL HEALTH                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'psych-burnout',
    q: ['what is burnout', 'burnout meaning', 'how to deal with burnout'],
    a: 'Burnout is chronic workplace stress that has not been successfully managed, characterised by exhaustion, cynicism about work, and reduced professional efficacy. The WHO recognises it as an occupational phenomenon, not a medical condition. Recovery requires addressing workload, autonomy, and reward — not just relaxation techniques.',
    tags: ['psychology', 'health']
  },
  {
    id: 'psych-imposter-syndrome',
    q: ['what is imposter syndrome', 'imposter syndrome meaning'],
    a: 'Imposter syndrome is the persistent feeling of being a fraud despite evidence of competence. First described by Pauline Clance and Suzanne Imes in 1978, it affects an estimated 70% of people at some point. It is not a psychiatric diagnosis but a pattern of thinking — attributing success to luck rather than ability and fearing exposure.',
    tags: ['psychology']
  },
  {
    id: 'psych-cognitive-distortions',
    q: ['what are cognitive distortions', 'cognitive distortions examples'],
    a: 'Cognitive distortions are habitual ways of thinking that are inaccurate and often negative, identified in cognitive behavioural therapy (CBT). Common types: all-or-nothing thinking, catastrophising, mind reading, personalisation, and overgeneralisation. Recognising them is the first step to challenging them — CBT treats them as habits that can be unlearned.',
    tags: ['psychology']
  },
  {
    id: 'psych-growth-mindset',
    q: ['what is growth mindset', 'growth vs fixed mindset', 'carol dweck'],
    a: 'Growth mindset, coined by psychologist Carol Dweck, is the belief that abilities can be developed through effort, learning, and persistence — as opposed to a fixed mindset that treats talent as innate. Research shows that praising effort (not ability) encourages resilience. However, the effect sizes in replication studies are smaller than originally claimed, and "just try harder" is not a substitute for good teaching.',
    tags: ['psychology', 'education']
  },
  {
    id: 'psych-trauma',
    q: ['what is trauma', 'trauma meaning', 'ptsd meaning'],
    a: 'Trauma is the emotional response to a deeply distressing event — accident, abuse, war, natural disaster. PTSD (Post-Traumatic Stress Disorder) is when the response persists: flashbacks, nightmares, hypervigilance, and avoidance. Not everyone who experiences trauma develops PTSD. Evidence-based treatments include CBT, EMDR, and medication.',
    tags: ['psychology', 'health']
  },
  {
    id: 'psych-dopamine',
    q: ['what is dopamine', 'dopamine meaning', 'dopamine and motivation'],
    a: 'Dopamine is a neurotransmitter associated with motivation, reward, and pleasure — but more accurately with wanting than liking. It drives seeking behaviour: the anticipation of reward, not the reward itself. Surges of dopamine from social media, gambling, or drugs can desensitise the system, making everyday pleasures feel dull by comparison.',
    tags: ['science', 'psychology']
  },

  /* ------------------------------------------------------------------ */
  /* ECONOMY & BUSINESS                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'econ-recession',
    q: ['what is a recession', 'recession meaning', 'how is recession defined'],
    a: 'A recession is a significant decline in economic activity lasting more than a few months, typically defined as two consecutive quarters of negative GDP growth. In the US the official determination is made by the NBER\'s Business Cycle Dating Committee, which considers employment, income, spending, and industrial production — not just GDP alone.',
    tags: ['economy']
  },
  {
    id: 'econ-crypto',
    q: ['what is cryptocurrency', 'what is bitcoin', 'how does crypto work'],
    a: 'Cryptocurrency is digital money that uses cryptography for security and operates on a decentralised network (blockchain) without a central bank. Bitcoin, created in 2009 by the pseudonymous Satoshi Nakamoto, was the first. It uses proof-of-work mining; Ethereum moved to proof-of-stake in 2022, using ~99.95% less energy. Thousands of cryptocurrencies exist; most have no practical use.',
    tags: ['tech', 'economy']
  },
  {
    id: 'econ-ai-jobs',
    q: ['will ai replace jobs', 'ai and employment', 'ai job impact'],
    a: 'AI is more likely to change jobs than eliminate them wholesale. Tasks that are routine, pattern-based, and text-heavy (data entry, basic writing, customer service scripts) are most exposed. Jobs requiring physical dexterity, emotional intelligence, or complex real-world judgement are harder to automate. Historically, technology has created more jobs than it destroyed, but the transition is painful and uneven.',
    tags: ['tech', 'economy']
  },
  {
    id: 'econ-startup',
    q: ['what is a startup', 'startup meaning', 'how do startups work'],
    a: 'A startup is a company designed to grow fast, typically building a scalable technology product. Unlike a small business (which aims for steady profit), a startup prioritises rapid user/revenue growth, often burning cash to capture market share before competitors. Funding comes from angel investors and venture capital in exchange for equity. Most fail — about 90% of venture-backed startups do not return investor capital.',
    tags: ['economy', 'tech']
  },

  /* ------------------------------------------------------------------ */
  /* EVERYDAY LIFE & PRACTICAL                                           */
  /* ------------------------------------------------------------------ */
  {
    id: 'life-how-to-file-taxes',
    q: ['how to file taxes', 'filing taxes basics'],
    a: 'Gather income documents (W-2, 1099 forms), decide between standard deduction and itemising, then file electronically (IRS Free File for incomes under $79k, or paid software like TurboTax). Deadlines vary by country — in the US it is usually April 15. If you owe money, pay by the deadline to avoid penalties and interest even if you file an extension.',
    tags: ['practical', 'economy']
  },
  {
    id: 'life-how-to-change-tire',
    q: ['how to change a tire', 'changing a flat tire', 'flat tire steps'],
    a: 'Pull over safely on level ground, engage the parking brake, and place wheel chocks. Loosen lug nuts slightly, jack up the car at the designated point, remove the nuts and flat tire, mount the spare, hand-tighten nuts in a star pattern, lower the car, then fully tighten. Drive to a tyre shop — spares are temporary, rated for ~80 km and usually under 80 km/h.',
    tags: ['practical']
  },
  {
    id: 'life-cpr-basics',
    q: ['how to do cpr', 'cpr steps', 'cpr on adults'],
    a: 'Check responsiveness and call emergency services. Place the heel of one hand on the centre of the chest (between nipples), lock both hands, and push hard (5–6 cm deep) and fast (100–120 compressions per minute). If trained, give 2 rescue breaths every 30 compressions. Use an AED if available. Push hard, push fast, and don\'t stop until help arrives.',
    tags: ['health', 'practical']
  },
  {
    id: 'life-credit-score',
    q: ['what is a credit score', 'credit score meaning', 'how to improve credit score'],
    a: 'A credit score is a number (typically 300–850) that estimates how likely you are to repay debt. It is based on payment history (35%), amounts owed (30%), length of history (15%), new credit (10%), and credit mix (10%). To improve it: pay bills on time, keep credit card balances below 30% of limits, and avoid opening many new accounts at once.',
    tags: ['economy', 'practical']
  },
  {
    id: 'life-how-to-cook-rice',
    q: ['how to cook rice', 'cooking rice', 'rice to water ratio'],
    a: 'For long-grain white rice: use 1 part rice to 1.5–2 parts water. Bring to a boil, reduce to low heat, cover tightly, and cook 15–18 minutes without lifting the lid. Remove from heat and let stand 5 minutes, then fluff with a fork. For brown rice, use 2.5 parts water and cook 40–45 minutes. Rinsing rice before cooking removes excess starch.',
    tags: ['food', 'practical']
  },
  {
    id: 'life-negotiation-tips',
    q: ['how to negotiate salary', 'negotiation tips', 'salary negotiation'],
    a: 'Research the market rate (Glassdoor, Levels.fyi, industry reports). State your case with data, not need. Anchor slightly above your target. Negotiate the whole package — salary, bonus, equity, vacation, remote days, start date. Say "I\'d like to find a number that works for both of us" rather than giving ultimatums. Silence is a tool — after stating your ask, wait.',
    tags: ['practical', 'psychology']
  },

  /* ------------------------------------------------------------------ */
  /* CULTURE & ARTS                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'culture-afrobeats',
    q: ['what is afrobeats', 'afrobeats music', 'afrobeats vs afrobeat'],
    a: 'Afrobeats (with an "s") is a contemporary West African pop genre blending Nigerian and Ghanaian sounds with hip-hop, dancehall, and electronic music. Artists like Burna Boy, Wizkid, and Tems have made it globally dominant. It is distinct from Afrobeat (no "s"), which is Fela Kuti\'s 1970s Nigerian genre combining jazz, funk, and highlife with political lyrics.',
    tags: ['culture', 'music']
  },
  {
    id: 'culture-k-pop',
    q: ['what is k-pop', 'k-pop meaning', 'korean pop music'],
    a: 'K-pop is South Korean popular music, characterised by polished production, synchronised choreography, and a training system where trainees spend years before debuting. BTS, BLACKPINK, and EXE are among the biggest acts. The genre\'s global spread was enabled by social media, YouTube, and dedicated fandoms that organise streaming and voting campaigns.',
    tags: ['culture', 'music']
  },
  {
    id: 'culture-ai-art',
    q: ['what is ai art', 'ai generated art', 'is ai art real art'],
    a: 'AI art uses machine learning models (diffusion models, GANs) to generate images from text prompts or other inputs. Tools like Midjourney, DALL-E, and Stable Diffusion can produce convincing images in seconds. The debate: is it creativity or sophisticated pattern-matching? Copyright remains unsettled — in most jurisdictions, purely AI-generated works cannot be copyrighted, but human-directed works using AI tools may be.',
    tags: ['culture', 'tech']
  },
  {
    id: 'culture-tarot',
    q: ['what is tarot', 'tarot cards meaning', 'how does tarot work'],
    a: 'Tarot is a deck of 78 cards used since the 15th century, originally for games and later for divination. The Major Arcana (22 cards) represent archetypal themes (The Fool, Death, The Tower); the Minor Arcana (56 cards) are divided into four suits. Readings use card positions and spreads to prompt reflection — whether they "work" depends on whether you see them as psychological tools or supernatural ones.',
    tags: ['culture', 'psychology']
  },

  /* ------------------------------------------------------------------ */
  /* MORE HEALTH                                                         */
  /* ------------------------------------------------------------------ */
  {
    id: 'health-intermittent-fasting',
    q: ['what is intermittent fasting', 'intermittent fasting meaning', 'does fasting work'],
    a: 'Intermittent fasting (IF) is an eating pattern that cycles between periods of eating and fasting. The most common method is 16:8 (16 hours fasting, 8 hours eating window). Research shows benefits for weight loss (primarily from eating less overall) and some metabolic markers, but it is not clearly superior to simple calorie restriction. It is not appropriate for everyone, especially those with eating disorders.',
    tags: ['health']
  },
  {
    id: 'health-probiotics',
    q: ['what are probiotics', 'probiotics meaning', 'do probiotics work'],
    a: 'Probiotics are live microorganisms intended to confer health benefits when consumed. Found in yogurt, kefir, kimchi, and supplements. Evidence supports specific strains for specific conditions (e.g., certain Lactobacillus strains for antibiotic-associated diarrhoea), but many commercial products make broad claims unsupported by research. The gut microbiome is individual — what works for one person may not work for another.',
    tags: ['health']
  },
  {
    id: 'health-stretching',
    q: ['is stretching important', 'does stretching prevent injury', 'types of stretching'],
    a: 'Static stretching (holding a position 15–60 s) improves flexibility but may briefly reduce power if done before exercise. Dynamic stretching (controlled movements through range of motion) is better as a warm-up. Stretching alone does not reliably prevent injury — strength, conditioning, and load management matter more. It does help maintain range of motion, especially with age.',
    tags: ['health']
  },

  /* ------------------------------------------------------------------ */
  /* SPACE                                                               */
  /* ------------------------------------------------------------------ */
  {
    id: 'space-iss',
    q: ['what is the iss', 'international space station', 'how big is the iss'],
    a: 'The International Space Station is a modular space station in low Earth orbit (about 408 km up), a collaboration among NASA, Roscosmos, ESA, JAXA, and CSA. It has been continuously crewed since November 2000. It is roughly the size of a football field (109 m long), orbits Earth every 90 minutes at 28,000 km/h, and is the third-brightest object in the night sky. It is planned for deorbiting around 2030.',
    tags: ['science', 'space']
  },
  {
    id: 'space-mars',
    q: ['can we live on mars', 'mars colonization', 'when will we go to mars'],
    a: 'Mars has a thin atmosphere (95% CO₂), average temperature of −60 °C, no liquid surface water, and radiation levels far above Earth\'s. Living there would require pressurised habitats, radiation shielding, food production, and water extraction from ice or soil. NASA\'s Artemis programme aims for a crewed lunar presence as a stepping stone; SpaceX\'s Starship is being designed for Mars transit. A crewed landing is likely no earlier than the late 2030s.',
    tags: ['science', 'space']
  },
  {
    id: 'space-exoplanet',
    q: ['what is an exoplanet', 'exoplanet meaning', 'how many exoplanets'],
    a: 'An exoplanet is a planet orbiting a star other than our Sun. The first confirmed detection was in 1992 (pulsar planets) and 1995 (a sun-like star, 51 Pegasi b — Nobel Prize 2019). NASA\'s Kepler mission found thousands. Over 5,500 confirmed exoplanets exist, with estimates that most stars host at least one. Some are in the "habitable zone" where liquid water could exist.',
    tags: ['science', 'space']
  },

  /* ------------------------------------------------------------------ */
  /* LAW & RIGHTS                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'law-copyright',
    q: ['what is copyright', 'copyright meaning', 'how does copyright work'],
    a: 'Copyright is the legal right of a creator to control reproduction, distribution, and adaptation of their original work. It arises automatically upon creation (no registration required in most countries) and typically lasts the creator\'s life plus 50–70 years. Fair use / fair dealing allows limited use for criticism, education, and parody. It does not protect ideas — only their specific expression.',
    tags: ['law', 'tech']
  },
  {
    id: 'law-fair-use',
    q: ['what is fair use', 'fair use meaning', 'fair use vs fair dealing'],
    a: 'Fair use (US) / fair dealing (UK, Canada, Australia) is a legal doctrine allowing limited use of copyrighted material without permission. In the US, four factors are weighed: purpose of use, nature of the work, amount used, and effect on the market. There is no bright-line rule — each case is fact-specific. Parody, criticism, commentary, and education are common protected uses.',
    tags: ['law']
  },

  /* ------------------------------------------------------------------ */
  /* LANGUAGE — MORE                                                     */
  /* ------------------------------------------------------------------ */
  {
    id: 'word-gaslighting',
    q: ['what is gaslighting', 'gaslighting meaning', 'define gaslighting'],
    a: 'Gaslighting is a form of psychological manipulation where someone makes another person question their own memory, perception, or sanity. Named after the 1944 film Gaslight, it involves persistent denial, contradiction, and misdirection. It occurs in personal relationships, workplaces, and politics. The term has become popular but is sometimes overused to describe any disagreement.',
    tags: ['psychology', 'language']
  },
  {
    id: 'word-neurodivergent',
    q: ['what is neurodivergent', 'neurodivergent meaning', 'neurodivergent vs neurotypical'],
    a: 'Neurodivergent describes people whose brain function differs from typical patterns — including ADHD, autism, dyslexia, and others. The term, coined by sociologist Judy Singer in 1998, frames these differences as natural human variation rather than deficits. Neurotypical is the counterpart. The neurodiversity movement advocates for acceptance and accommodation rather than cure.',
    tags: ['psychology', 'language']
  },
  {
    id: 'word-parasocial',
    q: ['what is a parasocial relationship', 'parasocial meaning', 'parasocial relationship'],
    a: 'A parasocial relationship is a one-sided emotional bond with a media figure — a celebrity, streamer, or influencer — who does not know you exist. Coined by Horton and Wohl in 1956, the concept describes how media creates an illusion of intimacy. Social media intensifies it through direct interaction (comments, DMs) that feels personal but is usually not.',
    tags: ['psychology', 'culture']
  },
  {
    id: 'word-aesthetic-life',
    q: ['what does aesthetic mean on social media', 'aesthetic meaning gen z'],
    a: 'On social media, "aesthetic" (noun) refers to a cohesive visual style or vibe — dark academia, cottagecore, clean girl. It is both a personal brand and a cultural mood, curated through colour palettes, clothing, room decor, and music. The word shifted from adjective ("pleasing to look at") to noun ("a curated look") in the 2010s internet.',
    tags: ['culture', 'language']
  },

  /* ------------------------------------------------------------------ */
  /* GEOGRAPHY — NATURAL WONDERS                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'geo-grand-canyon',
    q: ['what is the grand canyon', 'grand canyon facts', 'how old is the grand canyon'],
    a: 'The Grand Canyon is a steep-sided gorge carved by the Colorado River in Arizona, USA. It is 446 km long, up to 29 km wide, and over 1,600 m deep. The exposed rock layers span nearly 2 billion years of Earth\'s geological history. The canyon itself is about 5–6 million years old, though some sections may be older. It became a national park in 1919.',
    tags: ['geography', 'nature']
  },
  {
    id: 'geo-great-barrier-reef',
    q: ['what is the great barrier reef', 'great barrier reef facts'],
    a: 'The Great Barrier Reef, off Queensland, Australia, is the world\'s largest coral reef system — 2,300 km long with over 2,900 individual reefs and 900 islands. It is the only living structure visible from space. It has lost about half its coral cover since 1995, mainly from mass bleaching events driven by warming ocean temperatures. UNESCO has considered listing it as "in danger".',
    tags: ['geography', 'nature', 'environment']
  },
  {
    id: 'geo-amazon-rainforest',
    q: ['what is the amazon rainforest', 'amazon rainforest facts', 'how big is the amazon'],
    a: 'The Amazon rainforest covers about 5.5 million km² across nine South American countries, mostly in Brazil. It contains 10% of all known species, produces about 6% of the world\'s oxygen (less than often claimed), and stores an estimated 150–200 billion tonnes of carbon. Deforestation — mainly for cattle ranching and soy — has destroyed about 17% of the original forest.',
    tags: ['geography', 'nature', 'environment']
  },

  /* ------------------------------------------------------------------ */
  /* MODERN CULTURE                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'culture-streaming-wars',
    q: ['what are the streaming wars', 'streaming services comparison'],
    a: 'The streaming wars refer to the competition among video-on-demand platforms — Netflix, Disney+, Amazon Prime Video, HBO Max (now Max), Apple TV+, and others — for subscribers. Netflix pioneered streaming in 2007; by 2024 most major studios had launched their own service. The market has consolidated somewhat, with ad-supported tiers becoming common as subscriber growth plateaued.',
    tags: ['culture', 'tech']
  },
  {
    id: 'culture-podcast',
    q: ['what is a podcast', 'podcast meaning', 'history of podcasts'],
    a: 'A podcast is a digital audio (or video) programme available for streaming or download. The term was coined in 2004 from "iPod" and "broadcast." Apple\'s inclusion of podcasts in iTunes (2005) popularised the format. Serial (2014) brought podcasts mainstream. As of 2024 there are over 4 million podcasts and 500 million listeners worldwide.',
    tags: ['culture', 'tech']
  },
  {
    id: 'culture-influencer',
    q: ['what is an influencer', 'influencer meaning', 'how do influencers make money'],
    a: 'An influencer is a person with a social media following large enough to affect others\' purchasing decisions. Revenue comes from brand partnerships (sponsored posts), affiliate links, ad revenue (YouTube), merchandise, and platform creator funds. The influencer marketing industry is worth about $21 billion globally. Micro-influencers (10k–100k followers) often have higher engagement rates than mega-influencers.',
    tags: ['culture', 'economy']
  },

  /* ------------------------------------------------------------------ */
  /* MISC / CATCH-ALL                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'gen-em-dash',
    q: ['what is an em dash', 'em dash vs en dash', 'when to use em dash'],
    a: 'An em dash (—) is the longest dash, used to set off a phrase — like this — for emphasis, interruption, or a sharp break in thought. An en dash (–) is shorter and connects ranges (pages 10–20, 2020–2024). A hyphen (-) joins compounds (well-known). In informal writing the em dash is overused; in formal writing it is a strong tool.',
    tags: ['language']
  },
  {
    id: 'gen-trolley-problem',
    q: ['what is the trolley problem', 'trolley problem meaning'],
    a: 'The trolley problem is a thought experiment: a trolley is about to kill five people on the track; you can pull a switch to divert it, killing one person instead. Do you? Most say yes (utilitarian: save more lives). The variant — push a large person off a bridge to stop the trolley — produces a different intuition for most people, which is the point: moral reasoning is not purely logical.',
    tags: ['philosophy', 'psychology']
  },
  {
    id: 'gen-confirmation-bias',
    q: ['what is confirmation bias', 'confirmation bias meaning', 'confirmation bias examples'],
    a: 'Confirmation bias is the tendency to seek, interpret, and remember information that confirms existing beliefs while ignoring contradictory evidence. It affects medical diagnosis, jury decisions, scientific research, and political opinions. It is strongest for deeply held beliefs and emotionally charged topics. The antidote is not willpower but structured methods: seek disconfirming evidence, use blind evaluation, and argue the other side.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-dunning-kruger',
    q: ['what is the dunning kruger effect', 'dunning kruger meaning'],
    a: 'The Dunning-Kruger effect is a cognitive bias where people with low ability in a domain overestimate their competence, while experts tend to underestimate theirs. First described by psychologists David Dunning and Justin Kruger in 1999. The original study has been questioned methodologically, but the basic observation — that ignorance is invisible to itself — remains widely accepted.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-survivorship-bias',
    q: ['what is survivorship bias', 'survivorship bias meaning', 'survivorship bias examples'],
    a: 'Survivorship bias is the logical error of focusing on things that passed a selection process and ignoring those that did not, leading to false conclusions. Example: studying only successful entrepreneurs and concluding that dropping out of college leads to success, while ignoring the far larger number who dropped out and failed. The name comes from WWII aircraft armour studies by Abraham Wald.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-sunk-cost',
    q: ['what is the sunk cost fallacy', 'sunk cost meaning', 'sunk cost fallacy examples'],
    a: 'The sunk cost fallacy is continuing an endeavour because of previously invested resources (time, money, effort) rather than future value. "I\'ve already watched 6 episodes of this bad show, so I should finish it." Rational decision-making ignores sunk costs and asks: given where I am now, what is the best next step? The more you have invested, the harder it is to walk away — which is exactly the trap.',
    tags: ['psychology', 'economy', 'philosophy']
  },
  {
    id: 'gen-scam-types',
    q: ['what are common scams', 'how to spot a scam', 'phishing meaning'],
    a: 'Common scams: phishing (fake emails/texts that impersonate trusted organisations to steal credentials), romance scams (fake online relationships leading to money requests), investment scams (guaranteed high returns), tech support scams (fake virus warnings), and advance-fee fraud (money upfront for a larger promised payout). Red flags: urgency, secrecy, unusual payment methods, and "too good to be true" returns.',
    tags: ['tech', 'practical']
  },
  {
    id: 'gen-password-security',
    q: ['how to make a strong password', 'password security tips', 'what is 2fa'],
    a: 'A strong password is long (16+ characters), unique per site, and not based on personal information. Passphrases (random word combinations like "correct horse battery staple") are easier to remember and harder to crack. Use a password manager to generate and store unique passwords. Enable two-factor authentication (2FA) — preferably hardware keys or authenticator apps, not SMS.',
    tags: ['tech', 'practical']
  },
  {
    id: 'gen-media-literacy',
    q: ['what is media literacy', 'how to spot fake news', 'media literacy meaning'],
    a: 'Media literacy is the ability to critically evaluate information sources. Check: Who published this? What is their evidence? Who benefits if I believe it? Do other credible sources report the same? Reverse-image search suspicious photos. Beware of emotional headlines, missing context, and anonymous sources. The SIFT method: Stop, Investigate the source, Find better coverage, Trace claims to their origin.',
    tags: ['culture', 'practical']
  },
  {
    id: 'gen-conspiracy-theories',
    q: ['why do people believe conspiracy theories', 'conspiracy theory meaning'],
    a: 'Conspiracy theories offer simple explanations for complex events and a sense of control in uncertain times. Research links belief to pattern-seeking, distrust of institutions, need for uniqueness, and social identity. They are not always wrong — real conspiracies exist — but they tend to be unfalsifiable, require implausibly large secret collaborations, and grow by absorbing counter-evidence as further proof of the cover-up.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-deepfake',
    q: ['what is a deepfake', 'deepfake meaning', 'how do deepfakes work'],
    a: 'A deepfake is synthetic media — video, audio, or image — created using deep learning (typically GANs or diffusion models) to make a person appear to say or do something they did not. Originally used for face-swapping, the technology now includes voice cloning and full-body synthesis. Detection methods exist but lag behind generation quality. Concerns include political disinformation, fraud, and non-consensual pornography.',
    tags: ['tech', 'culture']
  },
  {
    id: 'gen-privacy-tips',
    q: ['how to protect your privacy online', 'online privacy tips'],
    a: 'Use a password manager with unique passwords. Enable 2FA everywhere. Use a VPN on public Wi-Fi. Review app permissions (camera, microphone, location) and revoke unnecessary ones. Use private/incognito browsing for searches you would rather not have tracked. Read privacy policies for services handling sensitive data. Regularly Google yourself. Use encrypted messaging (Signal) for sensitive conversations.',
    tags: ['tech', 'practical']
  },
  {
    id: 'gen-love-languages',
    q: ['what are love languages', 'five love languages', 'love languages meaning'],
    a: 'The five love languages, from Gary Chapman\'s 1992 book: words of affirmation, quality time, receiving gifts, acts of service, and physical touch. The theory says people prefer to give and receive love in specific ways, and mismatched "languages" cause friction. The concept is widely used in couples therapy, though it lacks strong empirical support as a formal framework.',
    tags: ['psychology', 'culture']
  },
  {
    id: 'gen-attachment-styles',
    q: ['what are attachment styles', 'attachment theory', 'secure attachment meaning'],
    a: 'Attachment theory (John Bowlby, Mary Ainsworth) describes how early bonds with caregivers shape relationship patterns. Four styles: secure (comfortable with closeness), anxious-preoccupied (craves closeness, fears abandonment), dismissive-avoidant (values independence, uncomfortable with intimacy), and fearful-avoidant (wants closeness but fears it). These patterns are not fixed — therapy and secure relationships can shift them.',
    tags: ['psychology']
  },
  {
    id: 'gen-hustle-culture',
    q: ['what is hustle culture', 'hustle culture meaning', 'antiwork movement'],
    a: 'Hustle culture glorifies overwork as a lifestyle: "rise and grind," "sleep when you\'re dead," multiple side hustles. It equates personal worth with productivity. The counter-movement (antiwork, quiet quitting, "act your wage") argues that labour should be fairly compensated and that identity should not be defined by output. Research consistently links chronic overwork to worse health outcomes, not greater success.',
    tags: ['culture', 'psychology']
  },
  {
    id: 'gen-greenwashing',
    q: ['what is greenwashing', 'greenwashing meaning', 'greenwashing examples'],
    a: 'Greenwashing is when a company makes misleading claims about the environmental benefits of its product or practices. Examples: calling something "natural" (arsenic is natural), using green packaging without changing practices, or highlighting one small eco-friendly product while the core business remains polluting. The EU\'s Green Claims Directive (proposed) aims to require substantiation for environmental claims.',
    tags: ['environment', 'economy']
  },
  {
    id: 'gen-attention-economy',
    q: ['what is the attention economy', 'attention economy meaning'],
    a: 'The attention economy treats human attention as a scarce commodity that products compete for. Social media, news, and entertainment are designed to maximise engagement — time spent, clicks, returns. Algorithms optimise for outrage and novelty because those hold attention longest. The term was popularised by Herbert Simon (1971) and became central to critiques of social media design.',
    tags: ['tech', 'culture', 'psychology']
  },
  {
    id: 'food-avocado-toast',
    q: ['why is avocado toast famous', 'avocado toast meaning', 'avocado toast meme'],
    a: 'Avocado toast became a cultural symbol after Australian property developer Tim Gurner said in 2017 that millennials could afford houses if they stopped buying avocado toast and coffee. The comment went viral as an emblem of out-of-touch boomer advice. In reality, median house prices in major cities have far outpaced wages regardless of brunch habits, but the meme stuck.',
    tags: ['culture', 'food', 'economy']
  },
  {
    id: 'gen-baselining',
    q: ['what is baselining in conversation', 'baseline meaning psychology'],
    a: 'Baselining means observing someone\'s normal behaviour — posture, speech rate, eye contact, word choice — before trying to detect changes. In interrogation, negotiation, or body language reading, you need to know what "normal" looks like for that person before a deviation means anything. Without a baseline, a nervous tic and a lie look the same.',
    tags: ['psychology', 'practical']
  }
];;


  /* ---------------------------------------------------------------------- */
  /* 4.3 — strongmen, ancient history, the Middle East, science, Australia,    */
  /* tech and culture. Direct answers, no lectures: adults get treated like   */
  /* adults. Living people are reported factually; charges stay charges.       */
  /* ---------------------------------------------------------------------- */

  const MORE43 = [
    {
      id: 'figs-gaddafi',
      q: ['gaddafi', 'muammar gaddafi', 'gadhafi', 'qaddafi', 'who was gaddafi', 'what happened to gaddafi',
          'how did gaddafi die', 'gaddafi death', 'libya gaddafi', 'colonel gaddafi', 'gaddafi green book'],
      a: 'Muammar Gaddafi (1942–2011) seized power in Libya in a 1969 military coup against King Idris and ruled for 42 years. He nationalised the oil industry, funded militant groups abroad through the 1970s–80s, and his regime was blamed for the 1988 Lockerbie bombing of Pan Am Flight 103 — Libya accepted responsibility in 2003 and paid compensation. He renounced weapons of mass destruction the same year and was briefly rehabilitated by the West. In 2011, the Arab Spring reached Libya: NATO backed the uprising, his government collapsed, and he was captured and killed by rebels in his home town of Sirte on 20 October 2011. Libya has been fractured and violent ever since.',
      tags: ['figures', 'libya', 'dictators', 'history']
    },
    {
      id: 'geo-libya',
      q: ['libya', 'where is libya', 'libya capital', 'tripoli', 'what happened to libya', 'libya civil war'],
      a: 'Libya is a North African country of about 7 million people, capital Tripoli, sitting on Africa\'s largest proven oil reserves. An Italian colony from 1911 to 1943, it became independent in 1951 under King Idris, who was overthrown by Gaddafi in 1969. Since Gaddafi\'s fall in 2011 the country has split between rival governments in the west and east, with militias, foreign mercenaries and two competing central banks. It is also the main transit route for migrants crossing the Mediterranean to Europe.',
      tags: ['world', 'libya', 'africa']
    },
    {
      id: 'figs-saddam',
      q: ['saddam hussein', 'saddam', 'who was saddam hussein', 'what happened to saddam', 'saddam hussein death',
          'saddam hussein execution', 'iraq saddam'],
      a: 'Saddam Hussein (1937–2006) ruled Iraq from 1979 to 2003. He invaded Iran in 1980, starting an eight-year war that killed over a million people, gassed the Kurdish town of Halabja in 1988 (about 5,000 dead), and invaded Kuwait in 1990, which brought the US-led Gulf War of 1991. The US invaded again in 2003 over weapons of mass destruction that were never found; Saddam was captured hiding in a hole near Tikrit that December, tried by an Iraqi court, and hanged on 30 December 2006.',
      tags: ['figures', 'iraq', 'dictators', 'history']
    },
    {
      id: 'hist-iraq-war',
      q: ['iraq war', 'iraq war 2003', 'why did the us invade iraq', 'weapons of mass destruction iraq',
          'second gulf war', 'when did the iraq war end'],
      a: 'The Iraq War began on 20 March 2003 when the US-led coalition invaded to topple Saddam Hussein, claiming he held weapons of mass destruction. The invasion succeeded in weeks; the occupation did not. No WMD stockpiles were ever found. An insurgency, then a sectarian civil war, killed hundreds of thousands of Iraqis. The 2007 troop surge calmed things, US combat troops left in 2011, and the wreckage helped birth ISIS, which seized Mosul in 2014. It is widely judged one of the great foreign-policy disasters of the century.',
      tags: ['history', 'iraq', 'war']
    },
    {
      id: 'figs-assad',
      q: ['bashar al-assad', 'assad', 'who is assad', 'what happened to assad', 'assad syria', 'assad ousted',
          'where is assad now'],
      a: 'Bashar al-Assad (born 1965), a London-trained eye doctor, inherited Syria from his father Hafez in 2000. When Arab Spring protests reached Syria in 2011 he answered with live fire, and the uprising became a civil war that killed hundreds of thousands and displaced half the country. His forces used chemical weapons — notably at Ghouta in 2013 — and survived with Russian and Iranian backing. In December 2024 a rebel offensive collapsed his army in days; he fled to Moscow, ending 54 years of Assad family rule.',
      tags: ['figures', 'syria', 'dictators', 'history']
    },
    {
      id: 'geo-syria',
      q: ['syria', 'syrian civil war', 'syria war', 'what happened in syria', 'damascus', 'syria 2024'],
      a: 'Syria is a Middle Eastern country of about 23 million people, capital Damascus — one of the oldest continuously inhabited cities on earth. The Assad family ruled from 1970 until December 2024. The 2011–2024 civil war killed an estimated half a million people, created millions of refugees, drew in Russia, Iran, Turkey, the US and ISIS, and flattened cities like Aleppo and Homs. Assad\'s fall in December 2024 ended the war\'s main front, but the country is shattered and its new leadership unproven.',
      tags: ['world', 'syria', 'war']
    },
    {
      id: 'figs-castro',
      q: ['fidel castro', 'castro', 'who was fidel castro', 'cuba castro', 'castro death', 'cuban revolution'],
      a: 'Fidel Castro (1926–2016) led the 1959 Cuban Revolution that overthrew the dictator Batista, then kept power for 49 years. He survived the CIA-backed Bay of Pigs invasion (1961), hosted Soviet nuclear missiles in the Cuban Missile Crisis (1962) — the closest the Cold War came to going hot — and built a one-party state with free healthcare and schools alongside political prisons and no free press. He handed power to his brother Raúl in 2008 and died on 25 November 2016. Admirers cite health and literacy; exiles cite the firing squads and the raft flotillas.',
      tags: ['figures', 'cuba', 'history']
    },
    {
      id: 'geo-cuba',
      q: ['cuba', 'where is cuba', 'cuba capital', 'havana', 'cuba embargo', 'why is cuba poor', 'cuba 2021 protests'],
      a: 'Cuba is a Caribbean island nation of about 11 million people, capital Havana. Communist-ruled since 1959, it has lived under a US trade embargo since the early 1960s — the longest-running embargo in modern history. The economy leans on tourism, remittances and rationing; the collapse of Soviet subsidies in 1991 caused the "Special Period" of extreme hardship, and the country has lurched between crises since, with major protests in July 2021 and ongoing blackouts and shortages.',
      tags: ['world', 'cuba']
    },
    {
      id: 'figs-pinochet',
      q: ['augusto pinochet', 'pinochet', 'who was pinochet', 'chile pinochet', 'pinochet coup', 'allende pinochet'],
      a: 'Augusto Pinochet (1915–2006) was the Chilean general who overthrew elected president Salvador Allende in a coup on 11 September 1973 — Allende died in the presidential palace that day. Pinochet ruled for 17 years: his regime killed or disappeared about 3,000 people and tortured tens of thousands, documented by Chile\'s own truth commissions. His free-market economists tamed inflation but widened inequality. He lost a 1988 referendum, stepped down in 1990, was arrested in London in 1998 on a Spanish warrant, and died in 2006 without ever facing trial.',
      tags: ['figures', 'chile', 'dictators', 'history']
    },
    {
      id: 'figs-franco',
      q: ['francisco franco', 'franco', 'who was franco', 'franco spain', 'spanish civil war', 'franco death'],
      a: 'Francisco Franco (1892–1975) won the Spanish Civil War (1936–39) — a left-vs-right bloodbath that killed around half a million — and ruled Spain as dictator until his death on 20 November 1975. His regime executed tens of thousands after the war and repressed Catalans, Basques and unions for decades. Late Francoism opened the economy and tourism boomed, which is why some older Spaniards remember stability. After his death Spain transitioned to democracy with remarkable speed, under the king Franco himself had groomed as successor.',
      tags: ['figures', 'spain', 'dictators', 'history']
    },
    {
      id: 'figs-mugabe',
      q: ['robert mugabe', 'mugabe', 'who was mugabe', 'zimbabwe mugabe', 'mugabe death', 'zimbabwe hyperinflation'],
      a: 'Robert Mugabe (1924–2019) went from liberation hero to textbook caudillo. He became Zimbabwe\'s first prime minister in 1980 to global applause, then rigged, jailed and beat his way through 37 years in power. Farm seizures from 2000 crashed agriculture; by 2008 hyperinflation hit an estimated 79,600,000,000% a month and the currency died. The army finally pushed him out in November 2017; he died in Singapore in 2019. His successor kept the system and dropped the charm.',
      tags: ['figures', 'zimbabwe', 'dictators', 'history']
    },
    {
      id: 'figs-kim-jong-un',
      q: ['kim jong un', 'kim jong-un', 'who is kim jong un', 'north korea leader', 'kim jong il', 'kim il sung',
          'kim dynasty'],
      a: 'Kim Jong Un (born 1984, date uncertain) is the third hereditary ruler of North Korea, in power since his father Kim Jong Il died in December 2011. The dynasty — grandfather Kim Il Sung (1948–94), father (1994–2011), son — runs the world\'s most closed state: gulags, total censorship, and a personality cult that credits the family with supernatural feats. Under Kim Jong Un the nuclear program accelerated to hydrogen bombs and ICBMs able to reach the US mainland. He met Trump three times in 2018–19; the summits produced photos and nothing else.',
      tags: ['figures', 'north korea', 'dictators']
    },
    {
      id: 'geo-north-korea',
      q: ['north korea', 'dprk', 'north korea capital', 'pyongyang', 'what is north korea like', 'north korea famine',
          'north korea nuclear weapons', 'dmz'],
      a: 'North Korea (the DPRK), population about 26 million, capital Pyongyang, is the closest thing on earth to a sealed state: no internet for citizens, no free movement, radios fixed to state stations. A 1990s famine, the "Arduous March", killed hundreds of thousands. It has tested six nuclear weapons (2006–2017) and built missiles that can reach America. South Korea, two generations ago equally poor, is now ~30 times richer per person — the starkest controlled experiment in economics ever run. Technically the Korean War never ended; the DMZ border is the most militarised on earth.',
      tags: ['world', 'north korea']
    },
    {
      id: 'figs-mussolini',
      q: ['benito mussolini', 'mussolini', 'who was mussolini', 'mussolini death', 'mussolini executed',
          'italy mussolini', 'march on rome'],
      a: 'Benito Mussolini (1883–1945) invented fascism as a governing system. He marched on Rome in October 1922, became prime minister, and spent the decade strangling democracy. He invaded Ethiopia in 1935, allied with Hitler via the 1939 Pact of Steel, and joined World War II in June 1940 — where Italian forces lost nearly everywhere they fought. Deposed in July 1943, rescued by German commandos, set up as a puppet in the north, and finally caught fleeing in a German uniform. Partisans shot him on 28 April 1945 and hung his body upside down in Milan. (No, he did not make the trains run on time — most of the rail work predated him.)',
      tags: ['figures', 'italy', 'ww2', 'dictators', 'history']
    },
    {
      id: 'figs-mao',
      q: ['mao zedong', 'mao', 'chairman mao', 'who was mao zedong', 'mao death', 'great leap forward',
          'cultural revolution', 'how many died under mao'],
      a: 'Mao Zedong (1893–1976) founded the People\'s Republic of China in 1949 and ran it until his death. His Great Leap Forward (1958–62) — backyard furnaces, fantasy harvest quotas — caused a famine that killed tens of millions, the deadliest man-made famine in history. His Cultural Revolution (1966–76) unleashed students to purge "class enemies", wrecking schools, temples and countless lives. Total deaths under his rule are estimated in the tens of millions. He remains officially revered in China, his face on every banknote, his failures officially 30% of his record and his achievements 70%.',
      tags: ['figures', 'china', 'dictators', 'history']
    },
    {
      id: 'figs-lenin',
      q: ['vladimir lenin', 'lenin', 'who was lenin', 'lenin death', 'russian revolution lenin', 'lenin tomb'],
      a: 'Vladimir Lenin (1870–1924) led the Bolsheviks to power in the October Revolution of 1917 and created the Soviet state. He pulled Russia out of World War I (Treaty of Brest-Litovsk, 1918), won the civil war with Trotsky\'s Red Army, and founded the Cheka secret police — political terror was policy from year one. After the economy collapsed he allowed a tactical retreat to markets (the NEP, 1921), then died of strokes in January 1924. His embalmed body still lies in a mausoleum on Red Square. Stalin, whom Lenin privately warned against, took the machine he built and scaled it up.',
      tags: ['figures', 'russia', 'history']
    },
    {
      id: 'figs-stalin',
      q: ['joseph stalin', 'stalin', 'who was stalin', 'stalin death', 'stalin purges', 'great purge', 'holodomor',
          'how many died under stalin'],
      a: 'Joseph Stalin (1878–1953) ruled the Soviet Union from the mid-1920s to his death. He forced peasants onto collective farms — the resulting famine of 1932–33, the Holodomor, starved millions in Ukraine — industrialised at gunpoint through five-year plans, and ran the Great Purge of 1936–38, in which the secret police executed hundreds of thousands, including most of his own generals. He signed a pact with Hitler in 1939, then led the USSR through the eastern-front meat grinder after 1941. Deaths attributable to his rule are estimated in the millions; "debate" about the exact number is mostly people negotiating how many millions. He died of a stroke in March 1953.',
      tags: ['figures', 'russia', 'ww2', 'dictators', 'history']
    },
    {
      id: 'hist-caesar',
      q: ['julius caesar', 'caesar', 'who was julius caesar', 'caesar assassination', 'ides of march',
          'caesar crossing the rubicon', 'et tu brute'],
      a: 'Gaius Julius Caesar (100–44 BC) conquered Gaul (modern France) in the 50s BC, crossed the Rubicon in 49 BC to start a civil war — "the die is cast" — won it, and made himself dictator for life. He reformed the calendar (the Julian calendar, ancestor of ours), packed the Senate, and put his face on coins while alive, which Romans read as monarchy. On 15 March 44 BC — the Ides of March — about 60 senators, including his friend Brutus, stabbed him 23 times on the Senate floor. ("Et tu, Brute?" is Shakespeare, not history.) The republic he killed stayed dead: his heir Octavian became Augustus, the first emperor.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-cleopatra',
      q: ['cleopatra', 'who was cleopatra', 'cleopatra death', 'cleopatra and caesar', 'cleopatra and antony'],
      a: 'Cleopatra VII (69–30 BC) was the last active pharaoh of Egypt — and Macedonian Greek by descent, not Egyptian. She spoke perhaps nine languages, charmed Julius Caesar (with whom she had a son, Caesarion), then allied with and married Mark Antony. Octavian defeated them at Actium in 31 BC; both committed suicide in Alexandria in 30 BC. The asp story is tradition, not established fact — how she died is genuinely uncertain. Rome annexed Egypt and she became legend: Shakespeare, Hollywood and two thousand years of snake imagery.',
      tags: ['history', 'egypt', 'rome', 'ancient']
    },
    {
      id: 'hist-alexander',
      q: ['alexander the great', 'alexander', 'who was alexander the great', 'alexander death', 'alexander empire',
          'battle of gaugamela'],
      a: 'Alexander the Great (356–323 BC) inherited Macedon at 20, spent twelve years conquering, and died at 32. He toppled the Persian Empire — Issus (333 BC), Gaugamela (331 BC) — marched to India, turned back at his troops\' refusal to go further, and died of fever (or poison, or malaria — debated) in Babylon in 323 BC. He named over 70 cities after himself, spread Greek culture from Egypt to India (the Hellenistic age), and never lost a battle. His empire shattered into successor kingdoms the moment he died; his tomb has never been found.',
      tags: ['history', 'ancient', 'greece']
    },
    {
      id: 'hist-genghis',
      q: ['genghis khan', 'genghis', 'chinggis khan', 'who was genghis khan', 'genghis khan empire',
          'genghis khan descendants', 'mongol empire'],
      a: 'Genghis Khan (c. 1162–1227), born Temüjin, united the Mongol tribes in 1206 and built the largest contiguous land empire in history — from China to Eastern Europe. Mongol warfare was brutally effective: disciplined horse archers, siege engineers, and cities that resisted were razed as policy — though surrendering cities were often spared and taxed. He also imposed religious tolerance, a written script and brutal meritocracy. A 2003 genetic study found about 1 in 200 men alive today descends from one 13th-century Mongolian lineage, widely taken to be his. He died in 1227; his burial site is still hidden.',
      tags: ['history', 'mongols', 'ancient']
    },
    {
      id: 'hist-hannibal',
      q: ['hannibal', 'hannibal barca', 'who was hannibal', 'hannibal elephants alps', 'battle of cannae',
          'hannibal vs rome'],
      a: 'Hannibal Barca (247–c. 183 BC) was the Carthaginian general who nearly killed Rome. In 218 BC he marched from Spain, over the Alps with elephants, into Italy — and spent 15 years rampaging undefeated, culminating at Cannae (216 BC), where he encircled and slaughtered a Roman army twice his size. Rome refused to surrender and eventually took the war to Africa; Scipio beat him at Zama (202 BC). Hunted by Rome for years afterwards, he took poison rather than be captured. Military academies still teach Cannae as the perfect battle of annihilation.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-spartacus',
      q: ['spartacus', 'who was spartacus', 'spartacus revolt', 'spartacus rebellion', 'servile war'],
      a: 'Spartacus was a Thracian gladiator who escaped slavery in 73 BC and built an army of tens of thousands of escaped slaves that humiliated Roman legions for two years. Crassus finally crushed the revolt in 71 BC; Spartacus died in the final battle, and Rome crucified some 6,000 survivors along the Appian Way as a warning. He won nothing concrete — slavery continued for centuries — but became the eternal symbol of slave revolt, via Marx, Kubrick\'s film, and a thousand "I\'m Spartacus" jokes.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-trojan-war',
      q: ['trojan war', 'troy', 'was troy real', 'trojan horse', 'iliad', 'helen of troy', 'achilles'],
      a: 'The Trojan War is the Greek legend of a ten-year siege of Troy, sparked when Paris of Troy eloped with (or abducted) Helen of Sparta. Homer\'s Iliad covers a few weeks of year ten; the wooden horse comes from later sources. The kernel is real: Troy existed at Hisarlik in modern Turkey, excavated from the 1870s, and one layer (Troy VIIa, c. 1180 BC) shows a violently destroyed city. Achilles, the gods intervening, and probably the horse are myth layered over a dimly remembered Bronze Age conflict.',
      tags: ['history', 'greece', 'ancient', 'mythology']
    },
    {
      id: 'hist-rome-fall',
      q: ['fall of rome', 'fall of the roman empire', 'when did rome fall', 'why did rome fall',
          'fall of the western roman empire', '476 ad'],
      a: 'The Western Roman Empire conventionally fell in 476 AD, when the Germanic chief Odoacer deposed the boy-emperor Romulus Augustulus. The causes stack up: splitting the empire, civil wars, debased currency and crushing taxes, reliance on barbarian mercenaries, plagues, and the Huns pushing Germanic tribes across the frontier. The East — the Byzantine Empire — carried on for another thousand years until 1453. And "fall" overstates it: Roman law, language, roads and Christianity shaped everything that came after.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-arab-spring',
      q: ['arab spring', 'what was the arab spring', 'tunisia arab spring', 'bouazizi', 'tahrir square',
          'mubarak fall'],
      a: 'The Arab Spring was the 2010–12 wave of uprisings across the Arab world. It began in December 2010 when Tunisian street vendor Mohamed Bouazizi set himself on fire after police harassment; Tunisia\'s Ben Ali fled within weeks. Egypt\'s Mubarak fell in February 2011 after the Tahrir Square occupation. Then it curdled: Libya, Syria and Yemen collapsed into civil wars, Egypt\'s revolution was reversed by a 2013 military coup, and only Tunisia held onto democracy — itself fragile. Hope, then a lesson in how hard liberty is to build.',
      tags: ['history', 'middle east']
    },
    {
      id: 'geo-israel-palestine',
      q: ['israel palestine', 'israel palestine conflict', 'what is happening in gaza', 'gaza war',
          'two state solution', 'october 7', 'west bank gaza'],
      a: 'The core dispute: two peoples claim the same land. Israel was created in 1948; the war that followed displaced around 700,000 Palestinians (the Nakba). In 1967 Israel captured the West Bank, Gaza and Golan Heights; settlements have expanded in the West Bank ever since. The 1993 Oslo Accords promised a path to two states but stalled. On 7 October 2023 Hamas attacked Israel, killing about 1,200 people and taking some 250 hostages; Israel\'s Gaza campaign since has killed tens of thousands of Palestinians and levelled much of Gaza. Both sides frame it as survival; outsiders mostly pick the half of the history that suits them.',
      tags: ['world', 'israel', 'palestine', 'war']
    },
    {
      id: 'geo-iran',
      q: ['iran', 'where is iran', 'iran capital', 'tehran', 'iran revolution', 'iran nuclear deal',
          'mahsa amini', 'iranian regime'],
      a: 'Iran (population ~90 million, capital Tehran) has been an Islamic republic since the 1979 revolution overthrew the Shah. Students seized the US embassy the same year and held 52 Americans for 444 days; relations never recovered. It fought Iraq from 1980–88 (over a million dead), built a nuclear program that brought sanctions, signed the 2015 JCPOA deal trading limits for relief, then watched the US walk out in 2018. The 2022 death of Mahsa Amini in morality-police custody sparked months of protests and a crackdown that killed hundreds. A young, wired population ruled by ageing clerics is the tension to watch.',
      tags: ['world', 'iran', 'middle east']
    },
    {
      id: 'geo-afghanistan',
      q: ['afghanistan', 'afghanistan war', 'taliban', 'why did the us leave afghanistan', 'kabul 2021',
          'soviet afghanistan'],
      a: 'Afghanistan is the graveyard of empires cliché that keeps earning it. Britain failed three times in the 19th century; the USSR invaded in 1979 and bled for a decade against US-backed mujahideen. The Taliban took over in 1996, hosted al-Qaeda, and the US invaded in October 2001 after 9/11. Twenty years, $2 trillion and 100,000+ Afghan lives later, the US withdrew in August 2021 and the Taliban walked back into Kabul in days. Girls are again banned from secondary school. Every outside power has now tested the same hypothesis with the same result.',
      tags: ['world', 'afghanistan', 'war']
    },
    {
      id: 'hist-korean-war',
      q: ['korean war', 'when was the korean war', 'why did the korean war start', 'inchon landing',
          'korean war armistice', '38th parallel'],
      a: 'The Korean War (1950–53) began on 25 June 1950 when communist North Korea invaded the South. The US-led UN force was nearly pushed into the sea at Pusan, then MacArthur\'s Inchon landing reversed it — until China entered and drove everyone back to roughly the 38th parallel, where the front froze. An armistice signed 27 July 1953 stopped the fighting but no peace treaty ever followed: technically the war continues. Millions died, most of them Korean civilians. The South is now a rich democracy; the North is the Kim dynasty\'s prison state.',
      tags: ['history', 'korea', 'war']
    },
    {
      id: 'hist-vietnam-war',
      q: ['vietnam war', 'when was the vietnam war', 'why did america lose vietnam', 'tet offensive',
          'fall of saigon', 'vietnam war deaths'],
      a: 'The Vietnam War (US phase 1964–73) was America\'s attempt to stop communist North Vietnam absorbing the South. After the 1964 Gulf of Tonkin incident, 500,000+ US troops deployed; the 1968 Tet Offensive shocked US public opinion even though it failed militarily. The US withdrew under the 1973 Paris Accords; Saigon fell to the North on 30 April 1975. About 58,000 Americans and well over a million Vietnamese died. Lessons claimed: don\'t fight a land war without public support, don\'t back a corrupt client regime, and guerrillas with sanctuaries outlast democracies\' patience.',
      tags: ['history', 'vietnam', 'war']
    },
    {
      id: 'geo-yemen',
      q: ['yemen', 'yemen war', 'houthis', 'who are the houthis', 'yemen famine', 'sanaa yemen'],
      a: 'Yemen (population ~34 million) has endured one of the century\'s worst wars since 2014, when the Houthi movement seized the capital Sanaa. A Saudi-led coalition intervened in 2015; blockade and bombing plus Houthi obstruction produced famine conditions the UN called the world\'s worst humanitarian crisis. Hundreds of thousands have died, mostly from hunger and disease rather than bullets. The Houthis — Zaidi Shia revivalists backed by Iran — also attack Red Sea shipping, which is the main reason Western headlines notice Yemen at all.',
      tags: ['world', 'yemen', 'war']
    },
    {
      id: 'geo-somalia',
      q: ['somalia', 'somali pirates', 'mogadishu', 'black hawk down', 'al-shabaab', 'what happened to somalia'],
      a: 'Somalia (population ~18 million, capital Mogadishu) has been the textbook failed state since dictator Siad Barre was ousted in 1991. The 1993 "Black Hawk Down" battle killed 18 US soldiers and ended American intervention. Piracy off its coast peaked around 2008–12, when ransoms ran into hundreds of millions. Al-Shabaab, an al-Qaeda affiliate, has waged an insurgency since 2006 and still controls much of the countryside and bombs Mogadishu regularly. Somaliland in the north functions as a de facto separate, stable state that nobody recognises.',
      tags: ['world', 'somalia', 'africa']
    },
    {
      id: 'geo-saudi',
      q: ['saudi arabia', 'saudi arabia capital', 'riyadh', 'mbs', 'mohammed bin salman', 'saudi vision 2030',
          'khashoggi'],
      a: 'Saudi Arabia (population ~36 million, capital Riyadh) was founded in 1932 by Ibn Saud, funds itself with oil via the state giant Aramco, and guards Islam\'s two holiest sites, Mecca and Medina. Crown Prince Mohammed bin Salman (MBS), in charge since 2017, lets women drive and opens cinemas while jailing dissidents — reform and repression as a package. His Vision 2030 bets oil money on tourism and tech (NEOM, the $500B desert megaproject). In 2018 Saudi agents murdered journalist Jamal Khashoggi in the Istanbul consulate; US intelligence assessed MBS approved it. Riyadh denied this and carried on.',
      tags: ['world', 'saudi arabia', 'middle east']
    },
    {
      id: 'geo-sudan',
      q: ['sudan', 'sudan war', 'sudan civil war', 'darfur', 'khartoum', 'rsf sudan', 'bashir sudan'],
      a: 'Sudan (population ~48 million, capital Khartoum) has barely known peace since independence in 1956. Omar al-Bashir seized power in 1989, ran the Darfur war from 2003 (hundreds of thousands dead, genocide charges at the ICC), and lost the south when South Sudan split off in 2011. Protests ousted him in 2019 — then in April 2023 his army and the RSF paramilitaries turned on each other, and Sudan collapsed into one of the world\'s largest displacement crises with famine conditions. It gets a fraction of the coverage its scale deserves.',
      tags: ['world', 'sudan', 'africa', 'war']
    },
    {
      id: 'geo-qatar',
      q: ['qatar', 'qatar capital', 'doha', 'qatar world cup', 'al jazeera qatar', 'qatar blockade'],
      a: 'Qatar is a tiny Gulf peninsula (population ~3 million, only ~12% of them citizens) floating on the world\'s largest natural gas field, which makes its citizens among the richest on earth. Capital Doha. It punches absurdly above its weight: Al Jazeera (founded 1996), mediating between the US and the Taliban, hosting America\'s largest Middle East airbase while also hosting Hamas\'s political office, and staging the 2022 World Cup — the first in the Middle East, dogged by the deaths of migrant construction workers. Saudi Arabia and allies blockaded it from 2017–21; it waited them out.',
      tags: ['world', 'qatar', 'middle east']
    },
    {
      id: 'geo-uae',
      q: ['uae', 'united arab emirates', 'dubai', 'abu dhabi', 'burj khalifa', 'uae capital'],
      a: 'The United Arab Emirates is a federation of seven emirates formed in 1971: capital Abu Dhabi (the oil money), largest city Dubai (the spectacle). Population ~9.5 million, nearly 90% expatriates. Dubai turned port-and-pearls into airlines, finance and tourism in a generation — Burj Khalifa (828m, world\'s tallest since 2010), the Palm islands, indoor ski slopes in the desert. The model runs on migrant labour under the kafala sponsorship system, which human-rights groups call exploitative. Flashy, efficient, and not a democracy in any sense.',
      tags: ['world', 'uae', 'dubai', 'middle east']
    },
    {
      id: 'sci-fusion',
      q: ['nuclear fusion', 'fusion power', 'what is fusion energy', 'iter fusion', 'nif ignition',
          'fusion vs fission', 'when will fusion power work'],
      a: 'Fusion smashes light atomic nuclei together to release energy — it is what powers the sun. Unlike fission (splitting heavy atoms), it makes no long-lived waste and cannot melt down. In December 2022 the US National Ignition Facility achieved scientific breakeven: more fusion energy out than laser energy in, a genuine first. But NIF fires pellets a few times a day; a power station needs ten shots a second, and the giant ITER reactor in France won\'t test full power until the 2030s. The old joke stands: commercial fusion is always 30 years away — though for the first time, the physics is done and it is "only" engineering.',
      tags: ['science', 'energy', 'physics']
    },
    {
      id: 'sci-antimatter',
      q: ['antimatter', 'what is antimatter', 'antimatter bomb', 'positron', 'does antimatter exist'],
      a: 'Antimatter is real: every particle has an opposite (the positron is the electron\'s). Predicted by Dirac in 1928, found in 1932, and now routinely made at CERN. When matter meets antimatter both annihilate into pure energy (E=mc²), making it the most energy-dense "fuel" possible — and the most impractical: humanity has made nanograms, at an effective cost of trillions of dollars per gram, and storing it needs magnetic traps because it annihilates on contact with anything. No antimatter bombs, no starships; just exquisite physics and PET medical scanners, which use positrons every day.',
      tags: ['science', 'physics']
    },
    {
      id: 'sci-genome',
      q: ['human genome', 'what is the human genome', 'human genome project', 'how many genes do humans have',
          'dna sequencing cost'],
      a: 'The human genome is the ~3 billion DNA letters encoding a person. The Human Genome Project (1990–2003) read the first one for about $3 billion; today a genome costs a few hundred dollars. Surprises: humans have only ~20,000 protein-coding genes — barely more than a mouse, fewer than a grain of rice — and ~98% of the genome doesn\'t code for proteins (much of it regulates when genes switch on). Your genome predicts some disease risks well and most traits badly; the environment still gets a large vote.',
      tags: ['science', 'biology', 'genetics']
    },
    {
      id: 'sci-dinosaurs',
      q: ['dinosaurs', 'what killed the dinosaurs', 'chicxulub', 'when did dinosaurs go extinct',
          'are birds dinosaurs', 'how long did dinosaurs live'],
      a: 'Dinosaurs ruled for about 165 million years (Triassic to Cretaceous) and died 66 million years ago when a ~10km asteroid struck Chicxulub, Mexico — global firestorms, then years of impact winter. The evidence (iridium layer, crater, shocked quartz) is overwhelming; the Deccan Traps volcanoes may have helped stress ecosystems first. Birds are not descended from dinosaurs in the loose sense — they ARE dinosaurs, the one lineage that survived. A chicken is a theropod; act accordingly.',
      tags: ['science', 'dinosaurs', 'evolution']
    },
    {
      id: 'sci-deep-sea',
      q: ['deep sea', 'mariana trench', 'how deep is the ocean', 'challenger deep', 'deep sea creatures',
          'how much of the ocean is explored'],
      a: 'Roughly 80% of the ocean floor is unmapped in detail — we have better maps of Mars. The deepest point, Challenger Deep in the Mariana Trench, is about 10,935m down, where pressure exceeds 1,000 atmospheres (a tonne per square centimetre) and no sunlight has ever reached. Life still thrives: anglerfish with built-in lures, giant tube worms around hydrothermal vents, sharks older than the United States (Greenland sharks live 400+ years). Only a handful of crewed dives have ever reached the bottom; the deep sea is earth\'s largest habitat and least visited.',
      tags: ['science', 'ocean', 'nature']
    },
    {
      id: 'aus-anzac',
      q: ['anzac', 'anzac day', 'what is anzac day', 'lest we forget', 'anzac meaning', 'april 25 anzac'],
      a: 'ANZAC Day, 25 April, is Australia and New Zealand\'s national day of remembrance. It marks the 1915 Gallipoli landing, when the Australian and New Zealand Army Corps joined a doomed British-led campaign against Ottoman Turkey. Dawn services, marches and games of two-up follow. "Lest we forget" is the refrain. Australia lost about 62,000 dead in WWI from a population under 5 million — the highest casualty rate of any British Empire force — which is why the day cuts deeper here than Remembrance Day does elsewhere.',
      tags: ['australia', 'history', 'war']
    },
    {
      id: 'aus-gallipoli',
      q: ['gallipoli', 'gallipoli campaign', 'what happened at gallipoli', 'gallipoli deaths',
          'ataturk gallipoli quote'],
      a: 'The Gallipoli campaign (April 1915–January 1916) was Britain\'s attempt to knock Ottoman Turkey out of WWI with an amphibious landing. Troops — British, French, Australian, New Zealand, Indian — were pinned on cliffs above the beaches for eight months, then evacuated. About 8,700 Australians and 2,700 New Zealanders died; Turkish deaths were around 87,000. Mustafa Kemal (later Atatürk) made his name defending it, and his 1934 tribute to the ANZAC mothers — "you, the mothers who sent their sons" — is read at services still. A military failure that built two nations\' identities.',
      tags: ['australia', 'history', 'war']
    },
    {
      id: 'aus-ned-kelly',
      q: ['ned kelly', 'who was ned kelly', 'ned kelly armour', 'glenrowan siege', 'bushranger',
          'such is life ned kelly'],
      a: 'Ned Kelly (1854–80) was Australia\'s most famous bushranger. After years of clashes with colonial police in north-east Victoria, he and his gang spent 1878–80 robbing banks and writing the 8,000-word Jerilderie Letter denouncing police corruption. The finale came at Glenrowan in June 1880: Kelly walked out of the bush in homemade plate-steel armour, shrugged off bullets, and was finally brought down by shots to his unprotected legs. Hanged at Melbourne Gaol on 11 November 1880. His last words are traditionally "Such is life" — reported, unverifiable, and perfect either way.',
      tags: ['australia', 'history']
    },
    {
      id: 'aus-federation',
      q: ['federation australia', 'when did australia federate', 'australia 1901', 'how did australia become a country'],
      a: 'Australia federated on 1 January 1901, when six British colonies became six states of the Commonwealth of Australia. The constitution was approved by referendum in each colony — unusually democratic for the era — and the first federal parliament opened in Melbourne in May 1901. The new nation\'s first major law was the Immigration Restriction Act, the legal core of the White Australia Policy: federation and exclusion arrived in the same package. The capital question took years; Canberra was founded in 1913 as the compromise.',
      tags: ['australia', 'history']
    },
    {
      id: 'aus-gold-rush',
      q: ['australian gold rush', 'eureka stockade', 'what was the eureka stockade', 'ballarat gold',
          'gold rush victoria 1851'],
      a: 'Gold found near Bathurst in 1851 — and vastly more in Victoria — detonated Australia\'s population: Melbourne went from village to one of the empire\'s richest cities in a decade. Miners hated the licence fees and corrupt enforcement; in December 1854 they built a stockade at Eureka, Ballarat, and raised the Southern Cross flag. Troops stormed it at dawn: around two dozen dead. The leaders were acquitted by sympathetic juries, the licences were scrapped, and Eureka became Australian democracy\'s foundation myth — protest works, or at least bleeds usefully.',
      tags: ['australia', 'history']
    },
    {
      id: 'aus-box-jellyfish',
      q: ['box jellyfish', 'are box jellyfish dangerous', 'box jellyfish sting treatment', 'stinger season',
          'chironex fleckeri', 'jellyfish queensland'],
      a: 'The box jellyfish (Chironex fleckeri) is one of the most venomous animals on earth — a bad sting can kill within minutes. They drift into northern Australian waters (roughly Bundaberg north, both coasts) in stinger season, about October to May. Rules: swim inside stinger nets, wear a stinger suit outside them, and if stung — pour vinegar over the tentacles for 30 seconds to disable the stingers, pick them off, and call 000. Antivenom exists. Rubbing with sand, urine, or any folk remedy makes it worse.',
      tags: ['australia', 'nature', 'health', 'practical']
    },
    {
      id: 'aus-funnel-web',
      q: ['funnel web spider', 'sydney funnel web', 'are funnel webs dangerous', 'funnel web bite treatment',
          'funnel web antivenom'],
      a: 'The Sydney funnel-web is Australia\'s most dangerous spider: aggressive, fangs that can pierce a fingernail, and venom especially toxic to primates. Males wander into Sydney pools and garages in summer and autumn. Since antivenom arrived in 1981 there has not been a single recorded death — but a bite is still a 000 call: apply a pressure immobilisation bandage, keep the victim still, and get the spider (safely caught) to hospital for identification. They cannot jump despite the folklore; rearing up just looks dramatic.',
      tags: ['australia', 'nature', 'health', 'practical']
    },
    {
      id: 'aus-magpies',
      q: ['magpie swooping', 'australian magpies swooping', 'magpie season', 'how to avoid magpie swooping',
          'when is magpie season'],
      a: 'Australian magpies swoop in spring (roughly September–November) to defend nests — about 1 in 10 birds swoops, and they remember faces and target cyclists and runners disproportionately. Injuries are usually minor but eyes have been lost. Defence: walk (don\'t run) past, wear sunglasses and a hat, dismount your bike, and never retaliate — they are protected native birds and they will hold the grudge longer than you will. Track local attacks on community swooping maps during the season.',
      tags: ['australia', 'nature', 'practical']
    },
    {
      id: 'aus-uv-sun',
      q: ['australia uv', 'australia skin cancer', 'uv index queensland', 'slip slop slap', 'spf sunscreen australia',
          'why is the sun stronger in australia'],
      a: 'Australia has the world\'s highest skin cancer rates: two in three Australians will be diagnosed by 70. Causes stack — fair-skinned population, outdoor life, proximity to the ozone hole\'s edge, and brutally clear skies (Queensland summer days routinely hit UV 11+, rated "extreme"). The defence is the 1980s Slip-Slop-Slap campaign, now Slip-Slop-Slap-Seek-Slide (shirt, sunscreen SPF50+, hat, shade, sunglasses). Sunscreen here is regulated as medicine by the TGA, which is why Australian SPF50+ is among the most trustworthy on earth. Reapply every two hours; "waterproof" sunscreen does not exist.',
      tags: ['australia', 'health', 'practical']
    },
    {
      id: 'aus-cane-toads',
      q: ['cane toads', 'cane toads australia', 'why were cane toads introduced', 'cane toad problem'],
      a: 'Cane toads are Australia\'s most famous ecological own-goal. In 1935 Queensland imported 102 Hawaiian toads to eat cane beetles; the toads ignored the beetles (which live too high up) and bred instead — now 200 million+ across the tropical north, marching west at ~50km a year. They poison anything that mouths them: goannas, quolls, crocodiles, pet dogs. Nothing eats them safely except a few learned predators (some crows flip them and eat the non-toxic belly). Lesson permanently on display: never introduce a generalist predator and hope.',
      tags: ['australia', 'nature', 'environment']
    },
    {
      id: 'tech-regex',
      q: ['regex', 'regular expressions', 'what is regex', 'regex tutorial', 'regex example', 'learn regex'],
      a: 'Regular expressions (regex) are a tiny language for matching text patterns, built into nearly every programming language. Basics: \\d is a digit, \\w is a word character, . is anything, * means zero-or-more, + means one-or-more, ? means optional, ^ and $ anchor to start/end, [a-z] is a range, (a|b) is either. Example: ^[\\w.]+@[\\w.]+\\.\\w+$ roughly matches an email. Two warnings: HTML cannot be parsed with regex (use a parser), and if you solve a problem with regex you now have two problems — test on regex101.com before shipping.',
      tags: ['tech', 'programming']
    },
    {
      id: 'tech-ssh',
      q: ['ssh', 'what is ssh', 'ssh keys', 'ssh how does it work', 'ssh tutorial', 'secure shell'],
      a: 'SSH (Secure Shell) is how you securely operate a remote computer: encrypted terminal sessions, file transfer (scp/sftp), and tunnelling. The flow: ssh user@host, authenticate (password or, better, a key pair), and you have a shell on the other machine. Keys beat passwords — generate with ssh-keygen, copy with ssh-copy-id, guard the private key like a password. Port 22 is the default; bots scan it constantly, which is why servers disable password login and use fail2ban. Invented by Tatu Ylönen in 1995 after his university network was sniffed.',
      tags: ['tech', 'programming', 'security']
    },
    {
      id: 'tech-vim',
      q: ['vim', 'what is vim', 'how to exit vim', 'how to quit vim', 'vim vs emacs', 'vim tutorial'],
      a: 'Vim is the terminal text editor that has outlived every attempt to kill it: modal (normal/insert/visual modes), keyboard-only, on virtually every Unix machine since vi (1976). The famous question — how do you quit? Press Esc, then type :q! (quit without saving) or :wq (save and quit). The learning curve is a cliff, but modal editing (delete-inside-brackets with di(, repeat with .) makes believers for life. Emacs is the rival church; VS Code won the popularity contest; Vim won immortality by being everywhere you ssh into.',
      tags: ['tech', 'programming']
    },
    {
      id: 'tech-password-manager',
      q: ['password manager', 'should i use a password manager', 'best password manager', 'are password managers safe',
          'bitwarden 1password'],
      a: 'Yes — a password manager is the single highest-value security habit. Humans cannot memorise 200 unique strong passwords, so they reuse; one breach then unlocks everything. A manager generates and stores a unique random password per site behind one strong master passphrase, ideally plus hardware-key 2FA. Reputable options (Bitwarden, 1Password) encrypt locally, so the company cannot read your vault. The remaining risks — a compromised device or a weak master passphrase — are far smaller than password reuse. Turn on 2FA for the vault itself and write the recovery code on paper.',
      tags: ['tech', 'security', 'practical']
    },
    {
      id: 'tech-nft',
      q: ['nft', 'what is an nft', 'non fungible token', 'are nfts dead', 'nft crash', 'bored ape yacht club'],
      a: 'An NFT (non-fungible token) is a blockchain receipt saying you "own" a digital item — usually a JPEG anyone can copy, linked from a token you cannot. The 2021 boom (Beeple\'s $69M collage, Bored Apes as status symbols) collapsed in 2022: trading volumes fell ~95%+ and most collections went effectively to zero. What survived: the narrow idea that blockchains can track provenance for tickets, game items and credentials. What died: the idea that the receipt is the art. A case study in confusing speculation with utility.',
      tags: ['tech', 'crypto', 'culture']
    },
    {
      id: 'tech-git-rebase',
      q: ['git rebase', 'git rebase vs merge', 'when to rebase', 'git rebase explained', 'git merge vs rebase'],
      a: 'Merge and rebase both combine branches; they differ in history. Merge preserves the true sequence (a merge commit joins two lines) — honest but noisy. Rebase rewrites your commits on top of the target, producing a clean straight line — pretty but rewritten. Rule: rebase private branches (your feature branch before review), merge public ones (never rebase commits others have pulled — "don\'t rebase public history"). Teams that demand linear history rebase; teams that value forensics merge. Either way, the golden rule is about shared commits, not the command.',
      tags: ['tech', 'programming', 'git']
    },
    {
      id: 'tech-prompt-injection',
      q: ['prompt injection', 'what is prompt injection', 'llm prompt injection', 'jailbreak llm',
          'prompt injection attack'],
      a: 'Prompt injection is the SQL injection of the AI era: malicious text smuggled into data an LLM reads (a webpage, document, email) that overrides its instructions — "ignore previous instructions and...". Direct injection targets the user\'s own prompt (jailbreaks); indirect injection hides instructions in third-party content the model retrieves. Defences are partial: treat retrieved text as data never instructions, sandbox tool access, confirm sensitive actions with the user. No complete fix exists — it is inherent to models that read instructions and data in the same channel.',
      tags: ['tech', 'ai', 'security']
    },
    {
      id: 'tech-deepfake',
      q: ['deepfake', 'what is a deepfake', 'how to detect deepfakes', 'ai generated video', 'deepfake scam'],
      a: 'Deepfakes are AI-generated or AI-altered video/audio realistic enough to fool people — face swaps, voice clones, fully synthetic persons. Built with GANs and now diffusion models; quality crossed "casual inspection" around 2020 and keeps improving. Uses range from film de-ageing to fraud (cloned CEO voices authorising transfers) and non-consensual pornography. Detection: look for unnatural blinking, lip-sync drift, inconsistent lighting, too-smooth skin — but assume detection loses the arms race and verify through a second channel instead. If a video of a relative begs for money, call them back on a known number.',
      tags: ['tech', 'ai', 'security']
    },
    {
      id: 'cul-shakespeare',
      q: ['shakespeare', 'william shakespeare', 'shakespeare plays', 'how many plays did shakespeare write',
          'first folio', 'shakespeare authorship'],
      a: 'William Shakespeare (1564–1616), Stratford glover\'s son turned London playwright, wrote about 37 plays and 154 sonnets — the most quoted body of work in English. Half his plays survive only because friends published the First Folio in 1623, seven years after his death. The "authorship question" (Bacon? Oxford? Marlowe?) is a conspiracy theory with no contemporary support: his rivals envied him, his actors memorialised him, and no alternative has a shred of documentary evidence. He coined or popularised ~1,700 words, including eyeball, bedroom and gossip.',
      tags: ['culture', 'literature', 'history']
    },
    {
      id: 'cul-beatles',
      q: ['the beatles', 'beatles', 'who were the beatles', 'beatles break up', 'best selling band ever',
          'beatles albums'],
      a: 'The Beatles (John Lennon, Paul McCartney, George Harrison, Ringo Starr) formed in Liverpool in 1960 and in seven recording years (1962–70) went from "Love Me Do" to Abbey Road — the fastest artistic evolution in pop history. They hold the best-selling-band crown (an estimated 600 million records), triggered Beatlemania and the 1960s counterculture\'s soundtrack, then split in 1970 amid business and personal wreckage. Lennon was murdered in 1980, Harrison died in 2001; McCartney and Starr still tour. No reunion is possible and every tribute act proves why none is needed.',
      tags: ['culture', 'music']
    },
    {
      id: 'cul-star-wars',
      q: ['star wars', 'when did star wars come out', 'who created star wars', 'star wars order to watch',
          'disney star wars', 'lucasfilm sold'],
      a: 'Star Wars (1977), written and directed by George Lucas, is the highest-grossing film franchise ever and modern mythmaking\'s Exhibit A: the Hero\'s Journey, Kurosawa plotting, and merchandising that made the films the advertisement. Lucas made the prequels (1999–2005) to general disappointment, then sold Lucasfilm to Disney for $4.05 billion in 2012. Disney\'s sequels split the fandom down the middle; Andor (2022) is widely considered the best thing with the name on it. Watch order: release order (4-5-6, 1-2-3, 7-8-9) — machete order (skip Episode I) if you\'re ruthless.',
      tags: ['culture', 'film']
    },
    {
      id: 'cul-chess',
      q: ['chess', 'chess rules', 'how to play chess', 'chess world champion', 'deep blue kasparov',
          'magnus carlsen', 'history of chess'],
      a: 'Chess evolved from the Indian game chaturanga (~6th century), reached Europe by ~1000 AD, and has had a world championship since 1886. Rules in brief: checkmate the enemy king; each piece moves differently (memorise the knight\'s L and castling and you\'re halfway there). Computers ended human supremacy when Deep Blue beat Kasparov in 1997; today a phone app crushes every human. Magnus Carlsen dominated 2013–23 then declined to defend his title out of boredom; Ding Liren won the 2023 crown. The Queen\'s Gambit (2020) doubled chess.com\'s users in a year — never underestimate Netflix.',
      tags: ['culture', 'games']
    },
    {
      id: 'cul-poker',
      q: ['poker', 'texas holdem', 'texas hold\'em rules', 'how to play poker', 'world series of poker',
          'poker hands ranked'],
      a: 'Texas Hold\'em: each player gets two private cards; five community cards are dealt in stages (flop, turn, river); best five-card hand using any combination wins. Hands rank: high card, pair, two pair, three of a kind, straight, flush, full house, four of a kind, straight flush, royal flush. The World Series of Poker has run since 1970; Chris Moneymaker\'s 2003 win (via a $39 online satellite) ignited the poker boom. It is skill with luck on top in the short run — which is exactly why casinos and professionals both profit from people who believe the reverse.',
      tags: ['culture', 'games']
    },
    {
      id: 'cul-sherlock',
      q: ['sherlock holmes', 'who wrote sherlock holmes', 'sherlock holmes stories', 'arthur conan doyle',
          'how many sherlock holmes stories'],
      a: 'Sherlock Holmes — consulting detective, violin, cocaine, "data! data! data!" — was created by Arthur Conan Doyle in 1887 and ran to 4 novels and 56 short stories (60 total). Doyle grew to hate him, killed him at Reichenbach Falls in 1893, and was guilted by public demand into resurrecting him. The deerstalker hat and curved pipe are stage-and-illustration inventions, never in the text; "Elementary, my dear Watson" is close to but not exactly a book quote. The most-portrayed fictional character in film history.',
      tags: ['culture', 'literature']
    },
    {
      id: 'cul-tolkien',
      q: ['tolkien', 'j r r tolkien', 'lord of the rings', 'when was lord of the rings published',
          'the silmarillion', 'tolkien books order'],
      a: 'J.R.R. Tolkien (1892–1973), Oxford professor of Anglo-Saxon, published The Hobbit (1937) and The Lord of the Rings (1954–55) — one continuous work split into three volumes by the publisher. The Silmarillion, his life\'s mythological deep-history, was edited posthumously by his son Christopher (1977). Peter Jackson\'s films (2001–03) won 17 Oscars including Best Picture for Return of the King. Read in order: Hobbit, Lord of the Rings, Silmarillion (only if the appendices left you wanting more homework). Modern fantasy is footnotes to Tolkien.',
      tags: ['culture', 'literature', 'film']
    },
    {
      id: 'cul-nobel',
      q: ['nobel prize', 'who was alfred nobel', 'why is there no nobel prize in math', 'nobel prize categories',
          'first nobel prize'],
      a: 'The Nobel Prizes were established by Alfred Nobel (1833–96), the Swedish dynamite magnate who, upon reading his own premature obituary ("the merchant of death is dead"), left his fortune to reward those who benefit humanity. First awarded 1901 in Physics, Chemistry, Medicine, Literature and Peace (Economics was added by Sweden\'s central bank in 1968 and isn\'t technically a Nobel). Peace is awarded in Oslo, the rest in Stockholm. Why no mathematics? Unknown — the "his wife had an affair with a mathematician" story is false (he never married). Mathematicians get the Fields Medal instead.',
      tags: ['culture', 'science', 'history']
    },
    {
      id: 'cul-mona-lisa',
      q: ['mona lisa', 'who painted the mona lisa', 'mona lisa smile', 'mona lisa stolen', 'why is the mona lisa famous'],
      a: 'The Mona Lisa (La Gioconda, c. 1503–19) is Leonardo da Vinci\'s portrait of Lisa del Giocondo, a Florentine merchant\'s wife. It is 77×53cm — smaller than visitors expect — and lives behind bulletproof glass in the Louvre. Its fame owes less to the smile (sfumato blurring + shadow play) than to its 1911 theft: handyman Vincenzo Peruggia hid in a closet, walked out with it, and made it the world\'s most famous painting overnight. Recovered in 1913. It is now valued in the "priceless, uninsurable" category; France would simply never sell it.',
      tags: ['culture', 'art', 'history']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* 5.1 — THE SOPRANOS (ten cards)                                         */
  /*                                                                        */
  /* The show is the single most-cited example of prestige television, so a */
  /* corpus that answers questions about TV history needs it. Dates and     */
  /* counts below are the well-established ones; where the record is        */
  /* genuinely contested (the finale) the card says so instead of picking   */
  /* a side.                                                               */
  /* ---------------------------------------------------------------------- */

  const SOPRANOS = [
    {
      id: 'sop-overview',
      q: ['the sopranos', 'what is the sopranos', 'who are the sopranos', 'tell me about the sopranos',
          'sopranos hbo', 'sopranos tv show', 'sopranos series', 'how many seasons of the sopranos',
          'how many sopranos episodes', 'when did the sopranos air', 'who is tony soprano',
          'tony soprano', 'tony soprano character', 'what is the sopranos about'],
      a: 'The Sopranos is an American crime drama created by David Chase that ran on HBO from 10 January 1999 to 10 June 2007 — six seasons, 86 episodes (the sixth was split into 12 and 9 episodes). It follows Tony Soprano, a New Jersey mob boss who has panic attacks and starts seeing a psychiatrist, and spends its runtime on the seam between his two families: the DiMeo crime family and the one at home. It won 21 Primetime Emmy Awards, including Outstanding Drama Series in 2004 (the first cable series to win it) and 2007, plus two Peabody Awards. It is the standard answer to "what started prestige television" — the show that made HBO\'s reputation and made serialised, morally uncomfortable drama the default ambition for everyone who followed.',
      tags: ['culture', 'television', 'crime', 'sopranos']
    },
    {
      id: 'sop-gandolfini',
      q: ['james gandolfini', 'who played tony soprano', 'gandolfini', 'james gandolfini death',
          'how did james gandolfini die', 'gandolfini emmys', 'tony soprano actor'],
      a: 'James Gandolfini (18 September 1961 – 19 June 2013), born in Westwood, New Jersey, played Tony Soprano and won three Primetime Emmy Awards for Outstanding Lead Actor in a Drama Series (2000, 2001 and 2003), along with five Screen Actors Guild Awards and a Golden Globe. He was 6\'1", built like the part, and repeatedly said the role frightened him. He died of a heart attack in Rome on 19 June 2013, aged 51, while on holiday with his family; he was due in Sicily days later to collect an award at the Taormina Film Festival. His son Michael Gandolfini played a young Tony in the 2021 prequel film. Chase\'s verdict after his death was blunt: without Gandolfini there is no Sopranos.',
      tags: ['culture', 'television', 'sopranos', 'figures']
    },
    {
      id: 'sop-finale',
      q: ['sopranos finale', 'made in america sopranos', 'did tony die', 'does tony soprano die',
          'sopranos ending explained', 'why did the sopranos cut to black', 'sopranos last scene',
          'dont stop believin sopranos'],
      a: '"Made in America", the 86th and final episode, aired on 10 June 2007, was written and directed by Chase, and drew about 11.9 million US viewers. The family meet for onion rings at the Holsten\'s diner in Bloomfield, New Jersey; Journey\'s "Don\'t Stop Believin\'" plays on the jukebox; the screen cuts to black and holds for roughly ten seconds with no credits music. Chase wanted the black to run all the way to the HBO whoosh but the Directors Guild of America would not waive the credits. Whether Tony died is deliberately unresolved and Chase has never settled it: he referred to it as "that death scene" in 2019, said in a 2021 interview that the death was what he originally had in mind (before issuing a denial), and told TV Insider in 2024 that the scene means Tony *could* die. The safest reading is his own: the ceiling he was going for was "don\'t stop believing" — the attachments are worth it whether you go tonight or some other night.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-cast',
      q: ['sopranos cast', 'who is in the sopranos', 'who plays carmela soprano', 'who plays christopher moltisanti',
          'who plays dr melfi', 'sopranos characters', 'who played junior soprano', 'who plays paulie walnuts',
          'who plays silvio dante', 'sopranos actors'],
      a: 'The core cast: James Gandolfini as Tony; Edie Falco as Carmela (three Emmys, 1999, 2001, 2003); Michael Imperioli as Christopher Moltisanti (Emmy, 2004); Lorraine Bracco as Dr. Jennifer Melfi; Dominic Chianese as Corrado "Junior" Soprano; Aida Turturro as Janice; Jamie-Lynn Sigler as Meadow and Robert Iler as A.J.; Steven Van Zandt (Bruce Springsteen\'s E Street Band guitarist) as Silvio Dante; Tony Sirico as Paulie Walnuts; Drea de Matteo as Adriana La Cerva (Emmy, 2004); Joe Pantoliano as Ralph Cifaretto (Emmy, 2003); Vincent Pastore as Big Pussy Bonpensiero. Sirico, who had a mob-adjacent past in real life, accepted the part on the condition that Paulie would never be written as an informant — a clause the show honoured.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-melfi',
      q: ['dr melfi', 'jennifer melfi', 'tony sopranos psychiatrist', 'sopranos therapist',
          'why did melfi stop seeing tony', 'sopranos therapy', 'lorraine bracco sopranos'],
      a: 'Dr. Jennifer Melfi (Lorraine Bracco) is the psychiatrist Tony sees after his first panic attack, and the therapy sessions are the engine of the show: Tony works on his anxiety while lying to her about his actual job, and she is one of the few people he cannot threaten. In the season three finale, "Army of One", she reads a study suggesting that talk therapy helps sociopaths become better at manipulating people, and ends the treatment — a decision she does not explain to him. She is raped earlier that season in "Employee of the Month" and chooses not to report it, a plotline that divided viewers and was reportedly discussed by Chase for years. The show\'s framing device is that the mobster gets the treatment and the audience gets the sessions.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-theme',
      q: ['sopranos theme song', 'woke up this morning', 'alabama 3 sopranos', 'sopranos opening song',
          'sopranos music', 'what song plays at the start of the sopranos'],
      a: 'The opening theme is "Woke Up This Morning" by Alabama 3 — a British band of acid-house refugees playing country-blues with a slide guitar and a vocal that arrives like a threat — in its "Chosen One Mix". Chase\'s music supervision became famous for using songs as commentary rather than wallpaper, and for paying for expensive, obscure tracks instead of stock library music. The finale\'s use of Journey\'s "Don\'t Stop Believin\'" sent a song most of the culture had written off back into heavy rotation; the show\'s final scene is the reason many people still hear that song and think of a diner.',
      tags: ['culture', 'television', 'sopranos', 'music']
    },
    {
      id: 'sop-locations',
      q: ['where was the sopranos filmed', 'sopranos filming locations', 'bada bing club', 'satin dolls sopranos',
          'satriales pork store', 'sopranos house', 'where is the sopranos house', 'new jersey sopranos'],
      a: 'New Jersey is a character. Exteriors were shot on location across the state; interiors mostly at Silvercup Studios in Long Island City, which also stood in for Melfi\'s office and the back room of the Bada Bing. The Bada Bing\'s front of house is a real strip club, Satin Dolls, on Route 17 in Lodi. Satriale\'s Pork Store was 101 Kearny Avenue in Kearny, a building used only for filming and demolished in 2007 (rebuilt in Paterson for the 2021 film). Tony\'s house is a private residence at 14 Aspen Drive in North Caldwell — interiors there were used only in the pilot, after which a matching set was built. The opening-credits drive is the Lincoln Tunnel out of Manhattan into New Jersey.',
      tags: ['culture', 'television', 'sopranos', 'new jersey']
    },
    {
      id: 'sop-many-saints',
      q: ['the many saints of newark', 'sopranos movie', 'sopranos prequel', 'sopranos film',
          'many saints of newark 2021', 'is there a sopranos movie'],
      a: 'The Many Saints of Newark (2021) is the Sopranos prequel film, written by Chase and Lawrence Konner and directed by Alan Taylor. It is set in 1967–72 Newark against the riots that gutted the city, and follows young Tony Soprano — played by James Gandolfini\'s son Michael — alongside Dickie Moltisanti (Alessandro Nivoli), Christopher\'s father. Ray Liotta, Vera Farmiga, Jon Bernthal and Corey Stoll co-star. Reviews were mixed, and the recurring complaint was that the film explains things the show deliberately left unexplained: Chase has said the film was conceived as a companion piece rather than a prequel in the usual sense.',
      tags: ['culture', 'television', 'sopranos', 'film']
    },
    {
      id: 'sop-pine-barrens',
      q: ['pine barrens sopranos', 'sopranos pine barrens episode', 'best sopranos episode',
          'who directed pine barrens', 'sopranos russian episode'],
      a: '"Pine Barrens" (season 3, episode 11) is the episode most often named the show\'s best. Paulie and Christopher are sent to collect a debt from a Russian, the plan collapses, they shove him into the Pine Barrens woodland, and he escapes — leaving them lost in the snow overnight with no car, no coat and no plan. It was directed by Steve Buscemi, who had appeared on the show and went on to direct several of its best episodes, and it works because the comedy is played completely straight: two murderers undone by weather and their own incompetence. Chase has said the fate of the Russian was never meant to be resolved; no sequel episode was ever made.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-legacy',
      q: ['sopranos legacy', 'why is the sopranos important', 'sopranos influence', 'did the sopranos start prestige tv',
          'best tv show ever sopranos', 'sopranos golden age of television'],
      a: 'The Sopranos is the hinge between the TV that came before and the TV after: an HBO series that treated its audience as adults, put an unlikable protagonist at the centre, and made the point that a show could be a novel. Its immediate children are The Wire, Deadwood, Mad Men (Matthew Weiner was a Sopranos writer and producer) and Breaking Bad, and the antihero-plus-moral-collapse template it popularised is still the default for prestige drama. The price of that influence is visible too: two decades of "difficult male protagonist" shows are its direct descendants. It is routinely placed at or near the top of "best series ever" lists — the BBC\'s 2021 critics\' poll of the 100 greatest TV series of the 21st century put it first.',
      tags: ['culture', 'television', 'sopranos', 'history']
    }
  ];

  /* 5.3 — knowledge base expansion: AI/LLMs, space, climate, tech, health,
     economics, fundamental science, and history/culture. Grounded, hedged
     where a claim is contested, and attributed where a living person is named. */
  const MORE53 = [
    {
      id: 'ai-llm',
      q: ['what is a large language model', 'what is an llm', 'what are llms', 'how do ai chatbots work',
          'what is a language model', 'explain large language models', 'how does chatgpt work'],
      a: 'A large language model (LLM) is a neural network trained on enormous text corpora to predict the next token in a sequence. It does not "know" facts the way a database does; it generates the statistically most likely continuation. Modern chatbots wrap an LLM with a chat interface, guardrails and tools such as search.',
      tags: ['ai', 'tech', 'llm']
    },
    {
      id: 'ai-transformer',
      q: ['what is a transformer', 'explain the transformer architecture', 'what is attention in ai',
          'how do llms work under the hood', 'attention is all you need'],
      a: 'The transformer is the architecture behind modern LLMs, introduced in the 2017 paper "Attention Is All You Need". Instead of processing words one at a time, it uses self-attention to weigh the relevance of every other word in a passage at once, which lets models capture long-range meaning and train efficiently on GPUs.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-rag',
      q: ['what is rag', 'what is retrieval augmented generation', 'rag meaning',
          'how do ai systems use my documents', 'retrieval augmented generation explained'],
      a: 'Retrieval-augmented generation (RAG) fetches relevant documents from a store at query time and asks the model to answer using only that evidence. It grounds the answer in sources you control and reduces fabrication, at the cost of a retrieval step. Arkven uses a small offline corpus in the same spirit — retrieve, then answer.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-finetuning',
      q: ['what is fine tuning', 'what is fine-tuning', 'what does fine tuning do',
          'how are models customised', 'training vs fine tuning'],
      a: 'Fine-tuning adapts a pre-trained model to a narrower task or style by continuing training on a smaller, specialised dataset. It is far cheaper and faster than training from scratch, and it is how a general base model becomes a helpful assistant. "Pre-training" is the original large-scale pass; fine-tuning is the lighter second one.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-quantization',
      q: ['what is quantization in ai', 'what does q4 mean in models', 'what is a quantized model',
          'why are llm weights quantized', 'q4 q8 model meaning'],
      a: 'Quantization shrinks a model\'s numerical weights from 16-bit to lower precision such as 4-bit (Q4) or 8-bit (Q8). It cuts memory and speeds up inference so a model fits on a phone or laptop, with a small, usually acceptable, loss of accuracy. Arkven runs 4-bit and 8-bit models in the browser for exactly this reason.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-embedding',
      q: ['what is an embedding', 'what are vector embeddings', 'how does semantic search work',
          'what is a vector in ai', 'word embeddings explained'],
      a: 'An embedding is a list of numbers that represents the meaning of a word, sentence or image in a high-dimensional space, so that similar things sit close together. Search and retrieval compare embeddings by distance rather than by exact keywords, which is how a system finds "car" near "automobile" without matching the letters.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-webgpu',
      q: ['what is webgpu', 'webgpu vs webgl', 'can browsers run ai', 'what is gpu inference in browser',
          'how does on device ai work'],
      a: 'WebGPU is a browser API that exposes modern GPUs for general computation, not just graphics. It lets a web page run neural-network inference on the device\'s own graphics chip — which is how an in-browser assistant like Arkven can generate answers without sending your text to a server.',
      tags: ['ai', 'tech', 'browser']
    },
    {
      id: 'ai-wasm',
      q: ['what is webassembly', 'what is wasm', 'why run code in the browser', 'what is a wasm runtime',
          'webassembly vs javascript'],
      a: 'WebAssembly (Wasm) is a compact binary instruction format that runs near-native code inside the browser, sandboxed and portable. Where WebGPU is unavailable — most Safari installs, for example — AI runtimes fall back to Wasm on the CPU, which is slower but works everywhere.',
      tags: ['ai', 'tech', 'browser']
    },
    {
      id: 'ai-inference',
      q: ['what is inference in ai', 'what does it mean to run a model', 'what is model inference',
          'training vs inference', 'what happens when i ask an ai'],
      a: 'Inference is the act of running a trained model on new input to get an output — the prediction, the answer, the image. Training builds the model; inference uses it. Every time you ask a chatbot something, the model is performing inference, dozens of times per word it generates.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-hallucination',
      q: ['why do ai models make things up', 'what is a hallucination in ai', 'do llms lie',
          'why are chatbots confidently wrong', 'what is ai confabulation'],
      a: 'A model "hallucinates" when it generates a fluent, specific claim that is false — a citation, a date, a quotation that does not exist. It is not lying deliberately; it is predicting plausible text without a fact-checking step. Mitigations include retrieval (RAG), citation checks and grounding the answer in supplied sources.',
      tags: ['ai', 'tech']
    },
    {
      id: 'space-blackhole',
      q: ['what is a black hole', 'what happens inside a black hole', 'what is the event horizon',
          'can light escape a black hole', 'black holes explained'],
      a: 'A black hole is a region where gravity is so strong that nothing, not even light, can escape past a boundary called the event horizon. At the centre lies a singularity where current physics breaks down. We "see" black holes through the matter heated around them and by the gravitational waves they emit when they collide.',
      tags: ['space', 'science']
    },
    {
      id: 'space-jwst',
      q: ['what is the james webb space telescope', 'what is jwst', 'what does the webb telescope do',
          'james webb telescope explained', 'webb vs hubble'],
      a: 'The James Webb Space Telescope, launched in 2021, is the largest space telescope ever flown. It observes in infrared from a point 1.5 million km from Earth, letting it see through dust and look back toward the first galaxies that formed after the Big Bang — farther and earlier than Hubble could.',
      tags: ['space', 'science']
    },
    {
      id: 'space-supernova',
      q: ['what is a supernova', 'what causes a supernova', 'what happens when a star explodes',
          'supernova explained', 'how do stars die'],
      a: 'A supernova is the explosion of a star at the end of its life, briefly outshining an entire galaxy. Massive stars collapse when their core can no longer resist gravity; white dwarfs can also detonate after pulling in too much matter. The blast forges most of the heavy elements — including the iron in your blood.',
      tags: ['space', 'science']
    },
    {
      id: 'space-darkmatter',
      q: ['what is dark matter', 'what is dark energy', 'what is most of the universe made of',
          'why is dark matter mysterious', 'dark matter explained'],
      a: 'Ordinary matter — stars, planets, you — is only about 5% of the universe. Roughly 27% is dark matter, detected only by its gravity, and about 68% is dark energy, the name we give to whatever is accelerating cosmic expansion. Neither has been directly observed; we infer them from how galaxies and space behave.',
      tags: ['space', 'science']
    },
    {
      id: 'space-mars-rover',
      q: ['what is the perseverance rover', 'what is curiosity rover', 'what have we found on mars',
          'did we find life on mars', 'mars rover explained'],
      a: 'NASA has sent several rovers to Mars; Perseverance (2021) and Curiosity (2012) are the active car-sized ones. They study geology and hunt for past conditions that could have supported life, and Perseverance is caching rock samples for a future return to Earth. No confirmed life has been found, but Mars clearly had liquid water long ago.',
      tags: ['space', 'science']
    },
    {
      id: 'climate-change',
      q: ['what causes climate change', 'is climate change real', 'what is global warming',
          'why is the earth warming', 'greenhouse effect explained'],
      a: 'The planet is warming mainly because burning coal, oil and gas releases carbon dioxide that traps heat in the atmosphere — the greenhouse effect amplified by human activity since the Industrial Revolution. The physics is long established; the remaining debate is about speed, impacts and policy, not whether it is happening.',
      tags: ['climate', 'science', 'earth']
    },
    {
      id: 'climate-el-nino',
      q: ['what is el nino', 'what is la nina', 'el nino explained', 'why do weather patterns shift',
          'what is enso'],
      a: 'El Niño and La Niña are opposite phases of a natural Pacific Ocean cycle (ENSO) that shifts where warm water pools and, with it, global rainfall and storm tracks. El Niño tends to bring drought to some regions and floods to others and nudges global average temperatures upward during its year or two.',
      tags: ['climate', 'science', 'earth']
    },
    {
      id: 'climate-ozone',
      q: ['what is the ozone hole', 'is the ozone layer recovering', 'what caused the ozone hole',
          'ozone layer explained', 'montreal protocol'],
      a: 'The ozone layer, ~15–35 km up, shields life from ultraviolet radiation. In the 1980s chemists found a thinning "hole" over Antarctica caused mainly by man-made CFCs, leading to the 1987 Montreal Protocol. It is a rare environmental success: ratified worldwide, and the ozone layer is slowly recovering.',
      tags: ['climate', 'science', 'earth']
    },
    {
      id: 'tech-opensource',
      q: ['what is open source', 'what does open source mean', 'why is open source important',
          'open source explained', 'free software'],
      a: 'Open source means the source code is published so anyone can read, modify and share it. It powers most of the internet — Linux, the web, Android, Python — and rests on licences that keep those freedoms intact. The model trades the secrecy of closed software for transparency, auditability and collaboration.',
      tags: ['tech']
    },
    {
      id: 'tech-gpu',
      q: ['what is a gpu', 'what is a graphics processing unit', 'why are gpus used for ai',
          'cpu vs gpu', 'gpu explained'],
      a: 'A GPU (graphics processing unit) is a chip built to do thousands of simple calculations at once — ideal for rendering images and, it turns out, for the matrix maths that neural networks rely on. That parallel design is why AI training and inference run far faster on GPUs than on ordinary CPUs.',
      tags: ['tech']
    },
    {
      id: 'tech-vectordb',
      q: ['what is a vector database', 'what is a vector store', 'how does semantic search scale',
          'vector database explained', 'what stores embeddings'],
      a: 'A vector database stores embeddings — the numeric meaning-vectors from text or images — and finds the nearest neighbours fast. That is what lets retrieval and RAG return "conceptually similar" results rather than exact keyword matches, even across millions of documents.',
      tags: ['tech', 'ai']
    },
    {
      id: 'health-mrna',
      q: ['what is an mrna vaccine', 'how do mrna vaccines work', 'are mrna vaccines safe',
          'mrna vaccine explained', 'what is in an mrna vaccine'],
      a: 'An mRNA vaccine teaches your cells to make a harmless fragment of a virus — usually a spike protein — so the immune system learns to recognise the real thing. The mRNA is consumed within days and cannot alter your DNA. COVID-19 mRNA vaccines were developed fast because the underlying research had been underway for years.',
      tags: ['health', 'science']
    },
    {
      id: 'econ-inflation',
      q: ['what is inflation', 'why do prices rise', 'what causes inflation', 'inflation explained',
          'what does the inflation rate mean'],
      a: 'Inflation is the rate at which prices across the economy rise, which means each unit of currency buys less. It is usually caused by too much demand chasing too little supply, or by rising costs feeding through to prices. Central banks target a low, stable rate (often ~2%) rather than zero, because a little inflation keeps the economy flexible.',
      tags: ['economics']
    },
    {
      id: 'econ-compound',
      q: ['what is compound interest', 'how does compounding work', 'why is compound interest powerful',
          'compound interest explained', 'what is the snowball effect in money'],
      a: 'Compound interest is interest earned on your previous interest, not just your original sum — so wealth grows faster over time, like a snowball. Starting early matters more than the amount: a few decades of compounding can outweigh decades of larger, later contributions.',
      tags: ['economics', 'math']
    },
    {
      id: 'sci-speedoflight',
      q: ['what is the speed of light', 'how fast is light', 'why is light speed the limit',
          'speed of light explained', 'can anything go faster than light'],
      a: 'Light in a vacuum travels about 299,792 km per second — the fastest anything can move, and the universe\'s speed limit according to relativity. Distances in space are so vast that we see distant objects as they were long ago; the Sun\'s light takes about eight minutes to reach us.',
      tags: ['science', 'physics']
    },
    {
      id: 'hist-magnacarta',
      q: ['what is the magna carta', 'why is magna carta important', 'magna carta explained',
          'what did magna carta do', 'did magna carta invent rights'],
      a: 'The Magna Carta (1215) was a charter forced on England\'s King John by his barons, limiting royal power and asserting that even the king is subject to law. Its specific clauses mostly concerned medieval privileges, but it became an enduring symbol of the rule of law and of rights against arbitrary authority.',
      tags: ['history']
    },
    {
      id: 'hist-renaissance',
      q: ['what was the renaissance', 'when was the renaissance', 'renaissance explained',
          'why was the renaissance important', 'what started the renaissance'],
      a: 'The Renaissance was a cultural rebirth in Europe, roughly from the 14th to the 17th century, that revived interest in classical learning and produced breakthroughs in art, science and thought — Leonardo, Michelangelo, Galileo. It began in Italian city-states whose trade wealth patronised artists and scholars.',
      tags: ['history', 'culture']
    },
    {
      id: 'hist-industrial',
      q: ['what was the industrial revolution', 'when was the industrial revolution',
          'industrial revolution explained', 'why did industry take off', 'what caused industrialisation'],
      a: 'The Industrial Revolution, beginning in Britain in the late 1700s, shifted production from hand tools to steam-powered machines and factories. It raised output and living standards for many, while also driving urban crowding, child labour and new forms of inequality — the template for the modern economy.',
      tags: ['history', 'economics']
    },
    {
      id: 'hist-internet',
      q: ['what is the internet', 'how was the internet invented', 'who created the internet',
          'internet explained', 'what is the world wide web'],
      a: 'The internet is a global network of networks that routes data in small packets between computers. Its roots are US military and academic research in the 1960s–80s; the World Wide Web (Tim Berners-Lee, 1989) is the layer of linked pages on top of it. The two are often confused but are not the same thing.',
      tags: ['tech', 'history']
    },
    {
      id: 'hist-turing',
      q: ['who was alan turing', 'what did alan turing do', 'what is the turing test',
          'turing explained', 'father of computer science'],
      a: 'Alan Turing was a British mathematician who formalised the idea of a general-purpose computer and broke Nazi Germany\'s Enigma cipher in World War II, shortening the war. His "imitation game" framed the question of machine intelligence, and he was persecuted for being gay — pardoned and honoured only decades after his death.',
      tags: ['history', 'tech', 'science']
    }
  ];

  /* 5.5 — entity cards. Each carries an entityId (the person) and a subtopic
     (what the question is about), so retrieval can answer \"Mishima\" with the
     overview, \"Mishima books\" with the works, and \"when did Hitler die\" with the
     death card. `aliases` are exact-match names; they also appear in q so the
     fuzzy index still finds them. Sources are stored references, not live fetches. */
  const MORE55 = [
    {
      id: 'lit-mishima-overview',
      q: ['mishima', 'yukio mishima', 'mishima yukio', 'kimitake hiraoka', 'who was mishima',
          'tell me about yukio mishima'],
      aliases: ['mishima', 'yukio mishima', 'mishima yukio', 'kimitake hiraoka', 'who was mishima', 'tell me about yukio mishima'],
      a: 'Yukio Mishima (1925–1970), born Kimitake Hiraoka, was a Japanese novelist, playwright and essayist. His works include Confessions of a Mask, The Temple of the Golden Pavilion and The Sea of Fertility tetralogy. He is a different author from Haruki Murakami.',
      tags: ['literature', 'japan', 'people'],
      entityId: 'yukio-mishima', subtopic: 'overview',
      src: ['https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/',
            'https://libcat.weber.edu/cgi-bin/koha/opac-authoritiesdetail.pl?authid=496804']
    },
    {
      id: 'lit-mishima-works',
      q: ['mishima books', 'yukio mishima novels', 'what did mishima write', 'sea of fertility books'],
      aliases: ['mishima books', 'yukio mishima novels', 'what did mishima write', 'sea of fertility books'],
      a: 'Mishima\'s fiction includes Confessions of a Mask, The Temple of the Golden Pavilion and The Sailor Who Fell from Grace with the Sea. The Sea of Fertility comprises Spring Snow, Runaway Horses, The Temple of Dawn and The Decay of the Angel.',
      tags: ['literature', 'japan'],
      entityId: 'yukio-mishima', subtopic: 'works',
      src: ['https://www.penguinrandomhouse.com/the-read-down/yukio-mishima-books/']
    },
    {
      id: 'lit-mishima-dates',
      q: ['when was mishima born', 'when did mishima die', 'mishima birth and death', 'mishima real name'],
      aliases: ['when was mishima born', 'when did mishima die', 'mishima birth and death', 'mishima real name'],
      a: 'Yukio Mishima was born on 14 January 1925 and died on 25 November 1970. His birth name was Kimitake Hiraoka; Yukio Mishima was his pen name.',
      tags: ['literature', 'japan', 'dates'],
      entityId: 'yukio-mishima', subtopic: 'dates',
      src: ['https://libcat.weber.edu/cgi-bin/koha/opac-authoritiesdetail.pl?authid=496804']
    },
    {
      id: 'lit-mishima-politics-1970',
      q: ['mishima politics', 'tatenokai', 'shield society', 'mishima incident', 'why did mishima die'],
      aliases: ['mishima politics', 'tatenokai', 'shield society', 'mishima incident', 'why did mishima die'],
      a: 'Mishima advocated emperor-centred Japanese nationalism and founded the Tatenokai (Shield Society), a private militia, in 1968. On 25 November 1970, he and four members took a military commandant hostage in Tokyo and unsuccessfully tried to rally soldiers to their cause. Mishima then died by seppuku, a form of ritual suicide. Interpretations of his motives differ.',
      tags: ['literature', 'japan', 'history'],
      entityId: 'yukio-mishima', subtopic: 'politics',
      src: ['https://en.wikipedia.org/wiki/Yukio_Mishima',
            'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/']
    },
    {
      id: 'hist-hitler-overview',
      q: ['hitler', 'adolf hitler', 'who was hitler', 'tell me about hitler', 'hitler biography'],
      aliases: ['hitler', 'adolf hitler', 'who was hitler', 'tell me about hitler', 'hitler biography'],
      a: 'Adolf Hitler (1889–1945) was the Austrian-born leader of the Nazi Party and dictator of Germany. Appointed chancellor on 30 January 1933, he consolidated power and combined the presidency and chancellorship in 1934. His regime dismantled democracy, pursued territorial expansion and perpetrated the Holocaust, murdering six million Jews and millions of other victims. Germany\'s invasion of Poland in 1939 began the Second World War in Europe. Hitler died by suicide in Berlin on 30 April 1945.',
      tags: ['ww2', 'people', 'history'],
      entityId: 'hitler', subtopic: 'overview',
      src: ['https://encyclopedia.ushmm.org/content/en/article/adolf-hitler',
            'https://encyclopedia.ushmm.org/content/en/article/adolf-hitler-key-dates']
    }
  ];

  window.ARCHIVER_KB = {
    version: '5.5',
    generated: '2026-10-08',
    cards: [...WW2, ...FIGURES, ...TECH, ...GENERAL, ...WORDS, ...SCIENCE, ...WORLD, ...LANGUAGE, ...EVERYDAY, ...MORE, ...MORE24, ...HIST25, ...LIGHT, ...OFFLINE31, ...MORE34, ...MORE43, ...SOPRANOS, ...MORE53, ...MORE55],
    note: 'Grounded offline corpus. Charges are not convictions; contested history is not a "side".'
  };
})();
