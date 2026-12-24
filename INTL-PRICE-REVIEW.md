# Non-English price text to review (native speakers)

Reviewed by Claude 2026-12-24 at MaryKate's request; fixes applied in source.

- Arabic: same card/note fixes as AR-REVIEW.md (shared in lib/prices.ts); بـ 650$ → بـ650$ everywhere; SEO Dubai "SEO عندنا إعداد" → "SEO عندنا: إعداد"
- Arabic Qatar: ونقترح ميزانية بدء يستطيع تحمّلها (unclear subject) → ونقترح ميزانية بداية يستوعبها هذا الجمهور
- Arabic TikTok/Snapchat UAE: تدفع ميزانية الإعلانات لـ TikTok وSnapchat مباشرة، ورسوم… → تدفع ميزانية الإعلانات مباشرةً إلى TikTok وSnapchat، أما رسوم… فهي 400$ شهرياً
- Arabic Google Dubai: تدفعها لـ Google → تدفعها إلى Google; ، والسعر نفسه → ، وهو السعر نفسه; نراجع عمليات البحث الخاصة بك → نراجع عبارات البحث في مجالك
- Arabic Shopify UAE/Saudi: كما تفرض Shopify باقتها الشهرية الخاصة → كما تتقاضى Shopify اشتراكها الشهري الخاص; وللدفع والتوصيل رسوم خاصة بتطبيقاتهما → ولتطبيقات الدفع والتوصيل رسومها الخاصة
- Arabic Snapchat Saudi FAQ: ومنافستك → والمنافسة في مجالك
- French: non-breaking spaces before : ? and $ and in 1 000 / 1 200 / "$ US" (prices.ts fr block, Canada pages); "Boutique Shopify : Jusqu’à" → "Boutique Shopify : jusqu’à" (lower case after colon, also el/ro Shopify card names); "Écrivez-nous… et nous vous le dirons" → "Dites-nous… et nous vous indiquerons le bon forfait"; "les mêmes dans tous les pays" → "identiques dans tous les pays"; "Publications fixes" → "Publications statiques"; "payé directement à la plateforme, à part" → "payé séparément, directement à la plateforme"; added commas around "lors d’un appel stratégique gratuit"; "Les frais d’abonnement vont à Shopify." → "L’abonnement Shopify est payé directement à Shopify."
- Greek: "όπου εργαζόμαστε" → "όπου δραστηριοποιούμαστε"; "Γεια σας MK7, είμαι…" → "Γεια σας, MK7! Είμαι…"; ads cards rewritten as noun phrases (Σχεδιασμός, στήσιμο και διαχείριση καμπανιών / Τακτικές δοκιμές νέων διαφημίσεων / αναφορά για τη δαπάνη, το κόστος…); "3 μήνες διαχείρισης" → "Περιλαμβάνονται 3 μήνες διαχείρισης"; budget note "στη ${platform}" (wrong for TikTok) → "στην πλατφόρμα ${platform}"; "θα σας πούμε" → "θα σας προτείνουμε το κατάλληλο πακέτο"
- Romanian: diacritics already correct (ș/ț with comma); "despre buget cheltuit, cost pe rezultat" → "despre bugetul cheltuit, costul pe rezultat"; "Muncă SEO continuă" → "Optimizare SEO continuă"; "și vă spunem noi" → "și vă recomandăm pachetul potrivit"
- Unchanged by design: the big card price stays "$400" (site-wide component format); no prices, features or claims changed.

Added on 2026-12-24 when MK7's USD prices were put on every country page (MaryKate's decision). Only the new text is listed, grouped by URL. Please check wording and tone, then tell Claude what to change. The numbers are fixed; only the words need checking. Shared card text lives in `site/src/lib/prices.ts`.

## Shared Arabic text (all Arabic Gulf, Dubai and country pages)

- Card text reused from the Lebanon pages (already in AR-REVIEW.md): website, Shopify, ads, SEO and social cards and the "لست متأكداً أي باقة تناسبك؟..." note.
- New price note: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.
- New ad budget note (platform name changes per page): ميزانية الإعلانات تُدفع مباشرةً إلى {Meta / Google / Snapchat أو TikTok / TikTok وSnapchat}، وهي منفصلة عن رسوم الإدارة.
- Country page cards: موقع أو متجر إلكتروني | ابتداءً من | 300$: حتى 200 منتج | 500$: كتالوج أكبر | 1,000$: منتجات غير محدودة + 3 أشهر من إدارة الموقع | إعلانات Meta أو Google أو TikTok أو Snapchat | ميزانية الإعلانات تُدفع مباشرةً إلى المنصة بشكل منفصل | SEO | إعداد | + 300$ شهرياً | إعداد لمرة واحدة، ثم SEO شهري | محتوى فيديو | 7 فيديوهات: 700$ | 13 فيديو: 1,200$

## /ar/meta-ads-agency-uae
- Pricing text: إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي، وهو السعر نفسه في كل البلدان التي نعمل فيها. ميزانية الإعلانات منفصلة: تدفعها مباشرةً إلى Meta من حسابك، وفي مكالمة استراتيجية مجانية ندرس هدفك وأرقامك ونقترح ميزانية بداية واقعية.
- Price notes: ميزانية الإعلانات تُدفع مباشرةً إلى Meta، وهي منفصلة عن رسوم الإدارة. | الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.
- WhatsApp message: مرحبا MK7، أنا في الإمارات وأريد مساعدة في إعلانات Meta (Facebook وInstagram).
- FAQ: كم تكلفة إعلانات Meta في الإمارات؟: إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي. ميزانية الإعلانات تُدفع مباشرةً إلى Meta بشكل منفصل عن رسومنا، ونقترح ميزانية بداية واقعية في مكالمة استراتيجية مجانية بعد أن نفهم هدفك.

## /ar/meta-ads-agency-saudi-arabia
- Pricing text: إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي، وهو السعر نفسه في كل البلدان التي نعمل فيها. ميزانية الإعلانات منفصلة: تدفعها مباشرةً إلى Meta من حسابك، وفي مكالمة استراتيجية مجانية ندرس هدفك وأرقامك ونقترح ميزانية بداية واقعية.
- Price notes: ميزانية الإعلانات تُدفع مباشرةً إلى Meta، وهي منفصلة عن رسوم الإدارة. | الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.
- WhatsApp message: مرحبا MK7، أنا في السعودية وأريد مساعدة في إعلانات Meta (Facebook وInstagram).
- FAQ: كم تكلف وكالة إعلانات Meta في السعودية؟: إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي. ميزانية الإعلانات تُدفع مباشرةً إلى Meta بشكل منفصل عن رسومنا، ونقترح ميزانية بداية واقعية في مكالمة استراتيجية مجانية بعد أن نفهم هدفك.

## /ar/meta-ads-agency-qatar
- Pricing text (only the part after "لا أكبر ميزانية يمكنك تحمّلها." is new): إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي، وهو السعر نفسه في كل البلدان التي نعمل فيها، وميزانية الإعلانات تُدفع مباشرةً إلى Meta بشكل منفصل عن رسومنا. في جلسة استراتيجية مجانية نحدد حجم جمهورك ونقترح ميزانية بدء يستطيع تحمّلها.
- Price notes: ميزانية الإعلانات تُدفع مباشرةً إلى Meta، وهي منفصلة عن رسوم الإدارة. | الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.
- WhatsApp message: مرحبا MK7، أنا في قطر وأريد مساعدة في إعلانات Meta (Facebook وInstagram).
- FAQ: كم يجب أن أنفق على إعلانات Meta في قطر؟: new sentence: أما رسوم إدارة الإعلانات عندنا فهي 400$ شهرياً، منفصلة عن ميزانية الإعلانات.

## /ar/snapchat-ads-saudi-arabia
- Pricing text: إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي، وهو السعر نفسه في كل البلدان التي نعمل فيها. تُدفع ميزانية الإعلانات مباشرةً إلى Snapchat أو TikTok بشكل منفصل عن رسومنا، وتعتمد على منتجك وجمهورك والمنافسة وسرعة النمو التي تريدها. في مكالمة استراتيجية مجانية ننظر فيما تبيعه ونقترح من أين نبدأ.
- Price notes: ميزانية الإعلانات تُدفع مباشرةً إلى Snapchat أو TikTok، وهي منفصلة عن رسوم الإدارة. | الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.
- WhatsApp message: مرحبا MK7، أنا في السعودية وأريد مساعدة في إعلانات Snapchat وTikTok.
- FAQ: كم تكلفة إعلانات Snapchat في السعودية؟: إدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي. تُدفع ميزانية إعلانك مباشرةً إلى Snapchat بشكل منفصل عن رسومنا، وتعتمد على جمهورك وهدفك ومنافستك. نقترح ميزانية بداية واقعية في مكالمة استراتيجية مجانية.

## /ar/tiktok-snapchat-ads-uae
- Pricing text: تكلفة تشغيل إعلانات TikTok وSnapchat لها شقان: ميزانية الإعلانات التي تدفعها مباشرة لـ TikTok وSnapchat، وإدارة الإعلانات عندنا بسعر 400$ شهرياً بالدولار الأميركي، وهو السعر نفسه في كل البلدان التي نعمل فيها. في مكالمة استراتيجية مجانية ننظر في هدفك ونقترح طريقة واقعية للبدء.
- Price notes: ميزانية الإعلانات تُدفع مباشرةً إلى TikTok وSnapchat، وهي منفصلة عن رسوم الإدارة. | الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.
- WhatsApp message: مرحبا MK7، أنا في الإمارات وأريد مساعدة في إعلانات TikTok وSnapchat.
- FAQ: كم يجب أن أنفق على إعلانات TikTok أو Snapchat في الإمارات؟: new sentence: تدفع ميزانية الإعلانات لـ TikTok وSnapchat مباشرة، ورسوم إدارة الإعلانات عندنا 400$ شهرياً، منفصلة عن ميزانية الإعلانات.

## /ar/shopify-developer-uae
- Pricing text: باقات متاجر Shopify عندنا: 300$ حتى 200 منتج، و500$ لكتالوج أكبر، و1,000$ لعدد غير محدود من المنتجات مع 3 أشهر من إدارة المتجر. الأسعار بالدولار الأميركي وهي نفسها في كل البلدان التي نعمل فيها. كما تفرض Shopify باقتها الشهرية الخاصة، ولمزوّدي الدفع وتطبيقات الشراء الآن والدفع لاحقاً وتطبيقات الشحن رسومها وشروطها الخاصة، وتُدفع لهم مباشرةً.
- Price notes: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها. | (same "لست متأكداً أي باقة تناسبك؟..." note as the Lebanon page)
- WhatsApp message: مرحبا MK7، أنا في الإمارات وأريد متجر Shopify. أي باقة تناسبني؟
- FAQ: كم تكلفة بناء متجر Shopify في دبي؟: باقات Shopify عندنا: 300$ حتى 200 منتج، و500$ لكتالوج أكبر، و1,000$ لعدد غير محدود من المنتجات مع 3 أشهر من إدارة المتجر، بالدولار الأميركي. كما تفرض Shopify باقتها الشهرية الخاصة، وللدفع والتوصيل رسوم خاصة بتطبيقاتهما.

## /ar/shopify-developer-saudi-arabia
- Pricing text: باقات متاجر Shopify عندنا: 300$ حتى 200 منتج، و500$ لكتالوج أكبر، و1,000$ لعدد غير محدود من المنتجات مع 3 أشهر من إدارة المتجر. الأسعار بالدولار الأميركي وهي نفسها في كل البلدان التي نعمل فيها. كما تفرض Shopify باقتها الشهرية الخاصة، وقد تتقاضى بعض تطبيقات الدفع والتوصيل رسوماً خاصة بها تُدفع لها مباشرةً.
- Price notes: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها. | (same "لست متأكداً أي باقة تناسبك؟..." note as the Lebanon page)
- WhatsApp message: مرحبا MK7، أنا في السعودية وأريد متجر Shopify. أي باقة تناسبني؟
- FAQ: كم تكلفة متجر Shopify في السعودية؟: باقات Shopify عندنا: 300$ حتى 200 منتج، و500$ لكتالوج أكبر، و1,000$ لعدد غير محدود من المنتجات مع 3 أشهر من إدارة المتجر، بالدولار الأميركي. كما تفرض Shopify باقتها الشهرية الخاصة، وقد تتقاضى بعض التطبيقات رسوماً خاصة بها.

## /ar/whatsapp-marketing-uae
- Pricing text (the end of the paragraph, from "لا توجد باقة ثابتة", is new): لا توجد باقة ثابتة لإعداد WhatsApp نفسه، لأنه يعتمد على عدد الأرقام وأعضاء الفريق ومقدار الأتمتة التي تريدها بالعربية والإنجليزية، لذلك نقدّم عرض سعر له بعد مكالمة استراتيجية مجانية. وإذا أردت أيضاً إعلانات توجّه الناس إلى WhatsApp، فإدارة الإعلانات عندنا 400$ شهرياً بالدولار الأميركي، وميزانية الإعلانات تُدفع مباشرةً إلى Meta.

## /ar/website-design-dubai
- Pricing text: باقات المواقع عندنا هي نفسها في كل البلدان التي نعمل فيها، بالدولار الأميركي، وتعتمد على عدد المنتجات التي تبيعها. اختر الباقة التي تناسب حجم الكتالوج لديك، أو أرسل لنا ما تحتاجه وسنخبرك أي باقة تناسبك.
- WhatsApp message: مرحبا MK7، أنا في دبي وأريد موقعاً إلكترونياً. أي باقة تناسبني؟
- FAQ: كم يستغرق بناء موقع إلكتروني لنشاط تجاري في دبي؟: new sentence: تحصل على الجدول الزمني قبل بدء العمل.
- Price cards / notes: same shared Arabic card text as the Lebanon pages, plus: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.

## /ar/seo-agency-dubai
- Pricing text: SEO عندنا إعداد لمرة واحدة بـ 650$، ثم 300$ شهرياً، بالدولار الأميركي. السعر نفسه في كل البلدان التي نعمل فيها، سواء كان المحتوى بالعربية أو بالإنجليزية.
- WhatsApp message: مرحبا MK7، أنا في دبي وأريد مساعدة في SEO.
- Price cards / notes: same shared Arabic card text as the Lebanon pages, plus: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.

## /ar/social-media-marketing-dubai
- Pricing text: إدارة السوشيال ميديا 300$ شهرياً للمنشورات الثابتة والستوريز، ومحتوى الفيديو 700$ مقابل 7 فيديوهات أو 1,200$ مقابل 13 فيديو. الأسعار بالدولار الأميركي وهي نفسها في كل البلدان التي نعمل فيها. وإذا كنت تشغّل إعلانات، فميزانيتها تُدفع مباشرةً إلى المنصات.
- WhatsApp message: مرحبا MK7، أنا في دبي وأريد مساعدة في إدارة السوشيال ميديا.
- Price cards / notes: same shared Arabic card text as the Lebanon pages, plus: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها.

## /ar/google-ads-agency-dubai
- Pricing text: لإعلانات Google في دبي تكلفتان: الميزانية التي تدفعها لـ Google مقابل النقرات، وتعتمد على فئة نشاطك والمنافسة، ورسوم إدارتنا للحساب، وهي 400$ شهرياً بالدولار الأميركي، والسعر نفسه في كل البلدان التي نعمل فيها. في مكالمة مجانية نراجع عمليات البحث الخاصة بك ونقترح ميزانية بداية واقعية.
- WhatsApp message: مرحبا MK7، أنا في دبي وأريد مساعدة في Google Ads.
- FAQ: كم يجب أن أنفق على إعلانات Google في دبي؟: new sentence: ورسوم إدارتنا 400$ شهرياً، منفصلة عن ميزانية النقرات.
- Price cards / notes: same shared Arabic card text as the Lebanon pages, plus: الأسعار بالدولار الأميركي، وهي نفسها في كل البلدان التي نعمل فيها. | ميزانية الإعلانات تُدفع مباشرةً إلى Google، وهي منفصلة عن رسوم الإدارة.

## /ar/marketing-agency/uae, /saudi-arabia, /qatar, /kuwait, /jordan, /iraq

- Section title: أسعارنا {في الإمارات / في السعودية / ...}.
- Text above the cards: أسعارنا هي نفسها في كل البلدان التي نعمل فيها، بالدولار الأميركي. ميزانيات الإعلانات تُدفع مباشرةً إلى المنصات، بشكل منفصل عن رسومنا.
- WhatsApp message: مرحبا MK7، أنا {في الإمارات} وأريد أن أعرف أي خدماتكم تناسب عملي.
- FAQ answer (uae, saudi-arabia, qatar, kuwait; Jordan and Iraq have no cost question): أسعارنا منشورة وهي نفسها في كل البلدان التي نعمل فيها، بالدولار الأميركي. الموقع أو المتجر الإلكتروني 300$ حتى 200 منتج، أو 500$ لكتالوج أكبر، أو 1,000$ لعدد غير محدود من المنتجات مع 3 أشهر من إدارة الموقع. إدارة الإعلانات 400$ شهرياً، وSEO إعداد بـ 650$ ثم 300$ شهرياً، وإدارة السوشيال ميديا 300$ شهرياً، ومحتوى الفيديو 700$ مقابل 7 فيديوهات أو 1,200$ مقابل 13 فيديو. ميزانية الإعلانات تُدفع مباشرةً إلى المنصات، بشكل منفصل عن رسومنا.

## Shared French text (fr-CA pages)

- Cards (ads): Gestion des publicités | /mois | Campagnes planifiées, créées et gérées | Nouvelles créations testées régulièrement | Rapport hebdomadaire sur les dépenses, le coût par résultat et les ventes
- Cards (Shopify): Boutique Shopify : Jusqu’à 200 produits | Boutique Shopify : Catalogue plus grand | Boutique Shopify : Produits illimités + gestion | Site ou boutique en ligne jusqu’à 200 produits | Pour les catalogues de plus de 200 produits | Produits illimités | 3 mois de gestion du site inclus
- Notes: Votre budget publicitaire est payé directement à Meta, séparément de nos frais de gestion. | Prix en dollars américains, les mêmes dans tous les pays où nous travaillons. | Vous ne savez pas quel forfait choisir ? Écrivez-nous sur WhatsApp ce que vous vendez et combien de produits vous avez environ, et nous vous le dirons.
- Buttons: Écrivez-nous sur WhatsApp | Ou envoyez une demande par courriel
- Note: the cards show prices as "$400" (site-wide format); the notes say they are US dollars.

## /fr/meta-ads-agency-canada
- Pricing text: Notre gestion des publicités coûte 400 $ US par mois, et ce prix est le même dans tous les pays où nous travaillons. Votre budget publicitaire est à part : vous le payez directement à Meta depuis votre propre compte, et lors d’un appel stratégique gratuit nous examinons votre objectif et vos chiffres pour vous proposer un budget de départ réaliste en dollars canadiens.
- FAQ: Combien coûtent les publicités Meta au Canada ?: Notre gestion des publicités coûte 400 $ US par mois. Votre budget publicitaire est payé directement à Meta, séparément de nos honoraires, et nous vous proposons un budget de départ réaliste lors d’un appel stratégique gratuit, une fois votre objectif connu.
- WhatsApp message: Bonjour MK7, je suis au Canada et j’aimerais de l’aide pour mes publicités Meta (Facebook et Instagram).

## /fr/shopify-developer-canada
- Pricing text: Nos forfaits de boutique Shopify coûtent 300 $ US jusqu’à 200 produits, 500 $ US pour un catalogue plus grand et 1 000 $ US pour des produits illimités avec 3 mois de gestion de la boutique inclus. Ces prix sont les mêmes dans tous les pays où nous travaillons. L’abonnement Shopify et les applications payantes sont payés directement à Shopify.
- FAQ: Combien coûte une boutique Shopify au Canada ?: Nos forfaits Shopify coûtent 300 $ US jusqu’à 200 produits, 500 $ US pour un catalogue plus grand et 1 000 $ US pour des produits illimités avec 3 mois de gestion de la boutique inclus. Les frais d’abonnement vont à Shopify.
- WhatsApp message: Bonjour MK7, je suis au Canada et j’aimerais une boutique Shopify. Quel forfait me convient ?

## /el/marketing-agency/cyprus

- Section title: Οι τιμές μας στην Κύπρο.
- Text above the cards: Οι τιμές μας είναι ίδιες σε όλες τις χώρες όπου εργαζόμαστε, σε δολάρια ΗΠΑ. Ο προϋπολογισμός διαφήμισης πληρώνεται απευθείας στις πλατφόρμες, χωριστά από την αμοιβή μας.
- Cards: Ιστοσελίδα ή ηλεκτρονικό κατάστημα | Από | $300: έως 200 προϊόντα | $500: μεγαλύτερος κατάλογος | $1.000: απεριόριστα προϊόντα + 3 μήνες διαχείρισης της ιστοσελίδας | Διαχείριση διαφημίσεων | /μήνα | Διαφημίσεις σε Meta, Google, TikTok ή Snapchat | Ο προϋπολογισμός διαφήμισης πληρώνεται χωριστά, απευθείας στην πλατφόρμα | SEO | ρύθμιση | + $300/μήνα | Εφάπαξ ρύθμιση, μετά μηνιαίο SEO | Διαχείριση social media | Στατικές αναρτήσεις και stories | Περιεχόμενο βίντεο | 7 βίντεο: $700 | 13 βίντεο: $1.200
- Buttons: Στείλτε μας μήνυμα στο WhatsApp | Ή στείλτε μας email
- WhatsApp message: Γεια σας MK7, είμαι στην Κύπρο και θα ήθελα να μάθω ποιες υπηρεσίες σας ταιριάζουν στην επιχείρησή μου.
- FAQ: Πόσο θα κοστίσει; → Οι τιμές μας είναι δημοσιευμένες και ίδιες σε όλες τις χώρες όπου εργαζόμαστε, σε δολάρια ΗΠΑ. Μια ιστοσελίδα ή ένα ηλεκτρονικό κατάστημα κοστίζει $300 για έως 200 προϊόντα, $500 για μεγαλύτερο κατάλογο ή $1.000 για απεριόριστα προϊόντα με 3 μήνες διαχείρισης της ιστοσελίδας. Η διαχείριση διαφημίσεων κοστίζει $400 τον μήνα, το SEO $650 για την αρχική ρύθμιση και μετά $300 τον μήνα, η διαχείριση social media $300 τον μήνα, και το περιεχόμενο βίντεο $700 για 7 βίντεο ή $1.200 για 13. Ο προϋπολογισμός διαφήμισης πληρώνεται απευθείας στις πλατφόρμες, χωριστά από την αμοιβή μας.

## /ro/marketing-agency/romania

- Section title: Prețurile noastre în România.
- Text above the cards: Prețurile noastre sunt aceleași în toate țările în care lucrăm, în dolari americani. Bugetul de reclame se plătește direct platformelor, separat de onorariul nostru.
- Cards: Site sau magazin online | De la | $300: până la 200 de produse | $500: catalog mai mare | $1.000: produse nelimitate + 3 luni de administrare a site-ului | Administrarea reclamelor | /lună | Reclame pe Meta, Google, TikTok sau Snapchat | Bugetul de reclame se plătește separat, direct platformei | SEO | configurare | + $300/lună | Configurare o singură dată, apoi SEO lunar | Administrare social media | Postări statice și stories | Conținut video | 7 videoclipuri: $700 | 13 videoclipuri: $1.200
- Buttons: Scrieți-ne pe WhatsApp | Sau trimiteți-ne un e-mail
- WhatsApp message: Bună ziua, MK7! Sunt în România și aș vrea să aflu ce servicii mi se potrivesc.
- FAQ: Cât costă? → Prețurile noastre sunt publice și aceleași în toate țările în care lucrăm, în dolari americani. Un site sau un magazin online costă $300 pentru până la 200 de produse, $500 pentru un catalog mai mare sau $1.000 pentru produse nelimitate cu 3 luni de administrare a site-ului. Administrarea reclamelor costă $400 pe lună, SEO costă $650 pentru configurare și apoi $300 pe lună, administrarea social media $300 pe lună, iar conținutul video $700 pentru 7 videoclipuri sau $1.200 pentru 13. Bugetul de reclame se plătește direct platformelor, separat de onorariul nostru.

## Not yet used on any page (in lib/prices.ts for later)

- Greek and Romanian single-service card text (ads, SEO, social, website packages) and the French SEO/social/overview text exist in `lib/prices.ts` but no page shows them yet.

## AED text reviewed by Claude 2026-12-24 at MaryKate's request

Scope: Arabic strings added or changed by commit 781c91e8 ("UAE: AED amounts next to USD prices…") in
`site/src/lib/prices.ts`, `site/src/lib/dubai-ar.json`, `site/src/lib/countries/ar.json` (UAE entry) and the
/ar UAE/Dubai pages (meta-ads-agency-uae, shopify-developer-uae, tiktok-snapchat-ads-uae; the Google Ads, SEO,
social media and website-design pages read their text from dubai-ar.json). No number, price or claim changed;
the digits in all six files were compared before and after and are identical.

One style for AED everywhere: "نحو N درهم" (was "حوالي N درهم"), placed after the USD amount and its period word.

- AED approximation word, all strings and the price-card line in `withAed`: "(حوالي 1,100 درهم)" → "(نحو 1,100 درهم)"; card line "حوالي 1,100 درهم شهرياً" → "نحو 1,100 درهم شهرياً"
- AED amount no longer splits the USD price from its period/currency words:
  "400$ (حوالي 1,470 درهم) شهرياً بالدولار الأميركي" → "400$ شهرياً بالدولار الأميركي (نحو 1,470 درهم)";
  "300$ (حوالي 1,100 درهم) شهرياً" → "300$ شهرياً (نحو 1,100 درهم)" (same for 400$ monthly in the Google Ads FAQ)
- FAQ exchange-rate sentence: "المبالغ بالدرهم تقريبية، على سعر الربط الثابت 3.6725 درهم لكل دولار أميركي." →
  "المبالغ بالدرهم تقريبية، محسوبة على سعر الربط الثابت البالغ 3.6725 درهم للدولار الأميركي الواحد."
- Price-card note (`aedNote`): "المبالغ بالدرهم الإماراتي تقريبية: الدرهم مربوط بالدولار بسعر 3.6725 درهم لكل دولار أميركي." →
  "المبالغ بالدرهم الإماراتي تقريبية، فالدرهم مربوط بالدولار الأميركي بسعر ثابت قدره 3.6725 درهم للدولار."
- New Dubai FAQ questions (website, SEO, social media): "كم تكلفة … في دبي مع MK7؟" → "كم تبلغ تكلفة … في دبي مع MK7؟"
- Whitespace only: the three new dubai-ar.json FAQ entries were indented with 5 spaces; now 4 like the rest of the file.
