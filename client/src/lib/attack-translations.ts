// Attack content translations mapping
export const attackTranslations: Record<string, {
  en: {
    title: string;
    shortDescription: string;
    fullDescription: string;
    mechanism: string;
    signs: string[];
    prevention: string[];
  };
  ar: {
    title: string;
    shortDescription: string;
    fullDescription: string;
    mechanism: string;
    signs: string[];
    prevention: string[];
  };
}> = {
  "ddos": {
    en: {
      title: "DDoS Attack",
      shortDescription: "Overwhelming a server with traffic to make services unavailable.",
      fullDescription: "A Distributed Denial-of-Service (DDoS) attack involves multiple compromised computer systems attacking a target, such as a server, website, or other network resource, and causing a denial of service for users of the targeted resource.",
      mechanism: "DDoS attacks work by flooding a target with massive amounts of traffic from multiple sources. Attackers use botnets (networks of compromised computers) to send requests to the target server simultaneously. The server becomes overwhelmed and cannot handle legitimate user requests, causing service interruption.",
      signs: [
        "Unusually slow network performance",
        "Inability to access a website or service",
        "Dramatic increase in spam emails",
        "Sudden spike in traffic to your website"
      ],
      prevention: [
        "Use a DDoS protection service or CDN with DDoS mitigation",
        "Implement rate limiting on your servers",
        "Configure firewalls to block suspicious traffic patterns",
        "Monitor network traffic for unusual patterns"
      ]
    },
    ar: {
      title: "هجوم الحجب الموزع",
      shortDescription: "إغراق الخادم بحركة مرور ضخمة لجعل الخدمات غير متاحة.",
      fullDescription: "يتضمن هجوم الحجب الموزع (DDoS) أنظمة كمبيوتر متعددة مخترقة تهاجم هدفاً، مثل خادم أو موقع ويب أو مورد شبكي آخر، مما يسبب حجب الخدمة عن مستخدمي المورد المستهدف.",
      mechanism: "تعمل هجمات الحجب بإغراق الهدف بكميات ضخمة من حركة المرور من مصادر متعددة. يستخدم المهاجمون شبكات روبوتات (شبكات أجهزة كمبيوتر مخترقة) لإرسال طلبات إلى خادم الهدف في نفس الوقت. يصبح الخادم مرهقاً ولا يستطيع التعامل مع طلبات المستخدمين الشرعيين، مما يسبب انقطاع الخدمة.",
      signs: [
        "أداء شبكة بطيء بشكل غير عادي",
        "عدم القدرة على الوصول إلى موقع ويب أو خدمة",
        "زيادة دراماتيكية في رسائل البريد المزعج",
        "ارتفاع مفاجئ في حركة المرور إلى موقعك"
      ],
      prevention: [
        "استخدم خدمة حماية من الحجب أو شبكة توزيع محتوى (CDN)",
        "طبّق تحديد معدل الطلبات على خوادمك",
        "قم بتكوين جدران الحماية لحجب أنماط حركة المرور المريبة",
        "راقب حركة الشبكة للبحث عن أنماط غير عادية"
      ]
    }
  },
  "phishing": {
    en: {
      title: "Phishing",
      shortDescription: "Fraudulent attempts to obtain sensitive information by masquerading as trustworthy entities.",
      fullDescription: "Phishing is a cyberattack in which attackers send deceptive emails, messages, or create fraudulent websites that appear to come from legitimate sources. The goal is to trick users into revealing sensitive information such as passwords, credit card numbers, social security numbers, or other personal data.",
      mechanism: "Phishing attacks typically begin with a fraudulent email or message that looks like it's from a trusted company, bank, or service. The message contains a link to a fake website that mimics the legitimate site. When users log in with their credentials, the attackers capture this information.",
      signs: [
        "Emails from unknown senders requesting personal information",
        "Links that don't match the supposed sender's domain",
        "Urgent language requesting immediate action",
        "Spelling and grammatical errors in emails"
      ],
      prevention: [
        "Never click links in unsolicited emails",
        "Verify sender addresses carefully",
        "Use email filtering and spam detection tools",
        "Enable two-factor authentication on important accounts"
      ]
    },
    ar: {
      title: "التصيد الاحتيالي",
      shortDescription: "محاولات احتيالية للحصول على معلومات حساسة بالتظاهر بكونك جهة موثوقة.",
      fullDescription: "التصيد الاحتيالي هو هجوم سيبراني يرسل فيه المهاجمون رسائل بريد إلكترونية مخادعة أو رسائل أو ينشئون مواقع ويب احتيالية يبدو أنها تأتي من مصادر شرعية. الهدف هو خداع المستخدمين للكشف عن معلومات حساسة مثل كلمات المرور أو أرقام بطاقات الائتمان أو أرقام الضمان الاجتماعي أو بيانات شخصية أخرى.",
      mechanism: "تبدأ هجمات التصيد الاحتيالي عادة برسالة بريد إلكترونية احتيالية أو رسالة يبدو أنها من شركة موثوقة أو بنك أو خدمة. تحتوي الرسالة على رابط إلى موقع ويب مزيف يحاكي الموقع الشرعي. عندما يقوم المستخدمون بتسجيل الدخول ببيانات اعتمادهم، يتقاط المهاجمون هذه المعلومات.",
      signs: [
        "رسائل بريد إلكترونية من مرسلين غير معروفين يطلبون معلومات شخصية",
        "روابط لا تطابق مجال المرسل المفترض",
        "لغة عاجلة تطلب إجراء فوري",
        "أخطاء إملائية وقواعد نحوية في الرسائل"
      ],
      prevention: [
        "لا تنقر على الروابط في رسائل البريد الإلكترونية غير المطلوبة",
        "تحقق من عناوين المرسلين بعناية",
        "استخدم أدوات تصفية البريد الإلكترونية والكشف عن البريد المزعج",
        "فعّل المصادقة متعددة العوامل على الحسابات المهمة"
      ]
    }
  },
  "malware": {
    en: {
      title: "Malware",
      shortDescription: "Malicious software designed to harm or exploit your computer.",
      fullDescription: "Malware is malicious software that infiltrates computers and networks to steal data, corrupt systems, or give attackers unauthorized access. Common types include viruses, worms, trojans, ransomware, spyware, and adware, each with different methods of propagation and damage.",
      mechanism: "Malware spreads through various methods including infected email attachments, compromised websites, peer-to-peer networks, and USB drives. Once installed, it can monitor user activity, steal files, install additional malicious software, or modify system settings without the user's knowledge.",
      signs: [
        "Unexplained slowdown in computer performance",
        "Unexpected pop-ups or advertisements",
        "Missing files or corrupted data",
        "Unexpected network activity or connectivity issues"
      ],
      prevention: [
        "Install and maintain antivirus and anti-malware software",
        "Keep your operating system and software updated",
        "Avoid downloading files from untrusted sources",
        "Regular backup of important files"
      ]
    },
    ar: {
      title: "البرامج الضارة",
      shortDescription: "برامج ضارة مصممة للإضرار باستخدام جهازك.",
      fullDescription: "البرامج الضارة هي برامج خبيثة تتسلل إلى أجهزة الكمبيوتر والشبكات لسرقة البيانات أو إفساد الأنظمة أو منح المهاجمين وصول غير مصرح به. تشمل الأنواع الشائعة الفيروسات والديدان وأحصنة طروادة وبرامج الفدية والبرامج التجسسية والبرامج الإعلانية.",
      mechanism: "تنتشر البرامج الضارة من خلال طرق مختلفة تشمل المرفقات المصابة برسائل البريد الإلكترونية والمواقع المخترقة وشبكات مشاركة الملفات ومحركات أقراص USB. بمجرد التثبيت، يمكنها مراقبة نشاط المستخدم أو سرقة الملفات أو تثبيت برامج ضارة إضافية أو تعديل إعدادات النظام.",
      signs: [
        "تباطؤ غير مفسر في أداء الكمبيوتر",
        "نوافذ منبثقة أو إعلانات غير متوقعة",
        "ملفات مفقودة أو بيانات تالفة",
        "نشاط شبكة غير متوقع أو مشاكل اتصال"
      ],
      prevention: [
        "ثبّت واحتفظ بتحديث برامج مكافحة الفيروسات والبرامج الضارة",
        "احتفظ بنظام التشغيل والبرامج محدثة",
        "تجنب تنزيل الملفات من مصادر غير موثوقة",
        "عمل نسخ احتياطية منتظمة للملفات المهمة"
      ]
    }
  },
  "sql": {
    en: {
      title: "SQL Injection",
      shortDescription: "Injecting malicious code into database queries to gain unauthorized access.",
      fullDescription: "SQL Injection is a code injection attack where attackers insert malicious SQL code into input fields of vulnerable web applications. This allows them to manipulate database queries, bypass authentication, access unauthorized data, modify or delete databases, or execute unauthorized commands on the database server.",
      mechanism: "Attackers identify input fields in web applications that interact with databases. They then craft malicious SQL code and inject it into these fields. If the application doesn't properly validate the input, the database executes the attacker's code instead of the intended query, giving the attacker unauthorized access.",
      signs: [
        "Unusual database activity or errors",
        "Unexpected changes to database records",
        "Unauthorized access to sensitive data",
        "Website functionality behaving unexpectedly"
      ],
      prevention: [
        "Use parameterized queries and prepared statements",
        "Implement input validation and sanitization",
        "Use least privilege principle for database accounts",
        "Regularly update and patch database software"
      ]
    },
    ar: {
      title: "حقن SQL",
      shortDescription: "إدراج رمز ضار في استعلامات قاعدة البيانات للحصول على وصول غير مصرح به.",
      fullDescription: "حقن SQL هي هجوم إدراج رمز حيث يدرج المهاجمون رمز SQL ضار في حقول الإدخال من تطبيقات الويب الضعيفة. يتيح لهم هذا التلاعب باستعلامات قاعدة البيانات وتجاوز المصادقة والوصول إلى بيانات غير مصرح بها أو تعديل أو حذف قواعد البيانات.",
      mechanism: "يحدد المهاجمون حقول الإدخال في تطبيقات الويب التي تتفاعل مع قواعد البيانات. ثم يصيغون رمز SQL ضار ويدرجونه في هذه الحقول. إذا لم يقم التطبيق بالتحقق من صحة الإدخال بشكل صحيح، فإن قاعدة البيانات تنفذ رمز المهاجم بدلاً من الاستعلام المقصود.",
      signs: [
        "نشاط قاعدة بيانات غير عادي أو أخطاء",
        "تغييرات غير متوقعة في سجلات قاعدة البيانات",
        "وصول غير مصرح به إلى البيانات الحساسة",
        "سلوك وظائف الموقع بشكل غير متوقع"
      ],
      prevention: [
        "استخدم الاستعلامات المحددة مسبقاً والبيانات المعدة",
        "طبّق التحقق من صحة الإدخال وتنقيته",
        "استخدم مبدأ أقل امتياز لحسابات قاعدة البيانات",
        "قم بتحديث وإصلاح برامج قاعدة البيانات بانتظام"
      ]
    }
  },
  "mitm": {
    en: {
      title: "Man-in-the-Middle",
      shortDescription: "An attacker intercepts communication between two parties.",
      fullDescription: "A Man-in-the-Middle (MITM) attack occurs when an attacker secretly intercepts and potentially alters communications between two parties who believe they are communicating directly with each other. The attacker can eavesdrop, steal information, or modify the data being exchanged.",
      mechanism: "MITM attacks typically occur on unsecured networks where the attacker can position themselves between the two communicating parties. This can happen on public WiFi networks, compromised networks, or through DNS spoofing. The attacker intercepts requests and responses, potentially modifying them before forwarding.",
      signs: [
        "Unexpected SSL/TLS certificate warnings",
        "Network traffic redirection to unfamiliar sites",
        "Loss of connection to secure services",
        "Unusual changes in website appearance or behavior"
      ],
      prevention: [
        "Use HTTPS and verify SSL/TLS certificates",
        "Avoid public WiFi for sensitive transactions",
        "Use a Virtual Private Network (VPN)",
        "Keep software and browsers updated"
      ]
    },
    ar: {
      title: "هجوم الرجل في المنتصف",
      shortDescription: "يعترض المهاجم الاتصالات بين طرفين.",
      fullDescription: "يحدث هجوم الرجل في المنتصف (MITM) عندما يعترض المهاجم في الخفاء الاتصالات بين طرفين ويحتمل أن يعدلها، بينما يعتقد الطرفان أنهما يتواصلان مباشرة مع بعضهما البعض. يمكن للمهاجم الاستماع أو سرقة المعلومات أو تعديل البيانات التي يتم تبادلها.",
      mechanism: "تحدث هجمات MITM عادة على الشبكات غير الآمنة حيث يمكن للمهاجم وضع نفسه بين الطرفين المتواصلين. يمكن أن يحدث هذا على شبكات WiFi العامة أو الشبكات المخترقة أو من خلال الخداع في نظام أسماء النطاقات. يعترض المهاجم الطلبات والردود، مما قد يعدلها قبل إعادة توجيهها.",
      signs: [
        "تحذيرات شهادة SSL/TLS غير متوقعة",
        "إعادة توجيه حركة الشبكة إلى مواقع غريبة",
        "فقدان الاتصال بالخدمات الآمنة",
        "تغييرات غير عادية في مظهر أو سلوك الموقع"
      ],
      prevention: [
        "استخدم HTTPS والتحقق من شهادات SSL/TLS",
        "تجنب شبكات WiFi العامة للمعاملات الحساسة",
        "استخدم شبكة افتراضية خاصة (VPN)",
        "احتفظ بالبرامج والمتصفحات محدثة"
      ]
    }
  },
  "ransomware": {
    en: {
      title: "Ransomware",
      shortDescription: "Malicious software that locks or encrypts your files and demands payment.",
      fullDescription: "Ransomware is malicious software that encrypts a victim's files or locks their system, making data inaccessible. Attackers then demand payment (ransom) in exchange for providing a decryption key or restoring access. It spreads through phishing emails, malicious downloads, or exploitation of system vulnerabilities.",
      mechanism: "Ransomware typically enters a system through malicious email attachments or compromised websites. Once installed, it encrypts important files using strong encryption algorithms. The attacker then displays a ransom note informing the victim of the encryption and demanding payment, usually in cryptocurrency.",
      signs: [
        "Inability to access files or complete file extensions change",
        "Ransom note appearing on screen",
        "Significant slowdown in system performance",
        "Files or entire drives becoming inaccessible"
      ],
      prevention: [
        "Regular backups of critical data",
        "Keep security software and OS updated",
        "Avoid opening suspicious email attachments",
        "Use strong, unique passwords for all accounts"
      ]
    },
    ar: {
      title: "برامج الفدية",
      shortDescription: "برامج ضارة تقفل أو تشفر ملفاتك وتطالب بدفع فدية.",
      fullDescription: "برامج الفدية هي برامج ضارة تقوم بتشفير ملفات الضحية أو قفل نظامه، مما يجعل البيانات غير قابلة للوصول. يطالب المهاجمون بعد ذلك بدفع فدية مقابل توفير مفتاح فك التشفير أو استعادة الوصول. تنتشر من خلال رسائل البريد الإلكترونية التصيدية أو التنزيلات الضارة.",
      mechanism: "تدخل برامج الفدية عادة إلى النظام من خلال مرفقات البريد الإلكترونية الضارة أو المواقع المخترقة. بمجرد التثبيت، تقوم بتشفير الملفات المهمة باستخدام خوارزميات تشفير قوية. يقوم المهاجم بعد ذلك بعرض ملاحظة فدية تعلم الضحية بالتشفير وتطالب بالدفع، عادة بالعملات المشفرة.",
      signs: [
        "عدم القدرة على الوصول إلى الملفات أو تغيير امتدادات الملفات الكاملة",
        "ملاحظة فدية تظهر على الشاشة",
        "تباطؤ كبير في أداء النظام",
        "أصبحت الملفات أو الأقراص بأكملها غير قابلة للوصول"
      ],
      prevention: [
        "نسخ احتياطية منتظمة للبيانات الحرجة",
        "احتفظ ببرامج الأمان ونظام التشغيل محدثة",
        "تجنب فتح مرفقات البريد الإلكترونية المريبة",
        "استخدم كلمات مرور قوية وفريدة لجميع الحسابات"
      ]
    }
  },
  "social": {
    en: {
      title: "Social Engineering",
      shortDescription: "Manipulating people into divulging confidential information.",
      fullDescription: "Social engineering exploits human psychology rather than technical vulnerabilities to manipulate people into revealing sensitive information or performing actions that compromise security. It relies on deception, persuasion, and building false trust rather than hacking into systems.",
      mechanism: "Social engineers use various tactics including pretexting (creating false scenarios), baiting (offering attractive items), tailgating (following authorized personnel), and direct manipulation. They often research their targets extensively to make their deception more convincing and credible.",
      signs: [
        "Unexpected requests for passwords or sensitive information",
        "Suspicious calls claiming to be from IT support",
        "Requests to verify identity through unusual channels",
        "Pressure to act quickly without time for verification"
      ],
      prevention: [
        "Never share passwords or sensitive information via email/phone",
        "Verify caller identity through independent channels",
        "Implement security awareness training",
        "Establish clear security policies and procedures"
      ]
    },
    ar: {
      title: "الهندسة الاجتماعية",
      shortDescription: "التلاعب بالأشخاص للكشف عن معلومات سرية.",
      fullDescription: "الهندسة الاجتماعية تستغل علم النفس البشري بدلاً من الثغرات التقنية للتلاعب بالأشخاص للكشف عن معلومات حساسة أو تنفيذ إجراءات تضر الأمان. تعتمد على الخداع والإقناع وبناء ثقة زائفة بدلاً من الاختراق إلى الأنظمة.",
      mechanism: "يستخدم مهندسو الأمان الاجتماعي تكتيكات مختلفة بما في ذلك الخداع (إنشاء سيناريوهات كاذبة)، والإغراء (تقديم عناصر جذابة)، والمتابعة (متابعة الموظفين المصرح لهم)، والتلاعب المباشر. غالباً ما يبحثون عن أهدافهم بشكل مكثف لجعل خداعهم أكثر إقناعاً وصدقية.",
      signs: [
        "طلبات غير متوقعة لكلمات المرور أو المعلومات الحساسة",
        "مكالمات مريبة تدّعي أنها من دعم تكنولوجيا المعلومات",
        "طلبات للتحقق من الهوية من خلال قنوات غير عادية",
        "الضغط على التصرف بسرعة بدون وقت للتحقق"
      ],
      prevention: [
        "لا تشارك كلمات المرور أو المعلومات الحساسة عبر البريد الإلكترونية أو الهاتف",
        "تحقق من هوية المتصل من خلال قنوات مستقلة",
        "طبّق تدريب الوعي بالأمان",
        "ضع سياسات وإجراءات أمان واضحة"
      ]
    }
  }
};

export function getTranslatedAttack(slug: string, language: "en" | "ar") {
  return attackTranslations[slug]?.[language];
}
