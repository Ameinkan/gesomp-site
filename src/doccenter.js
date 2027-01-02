/* ===== DOCCENTER:BEGIN — Documents Center =====
   Generated documents (certificates, letters, transcript), templates, signatures + stamp, verification code + QR,
   history, approvals, and requests from students / parents.
   ONE module, injected into the school portals by tools/inject_doccenter.py (edit this file, then run the script).
   Add a document type = add one line to TYPES. Each role only gets the pages that fit it:
     admin      : create, approve, issue, cancel, templates, signatures, requests, history
     teacher    : write recommendation / character reference and send it for approval
     accountant : fee clearance + balance letter
     owner      : history (read only)
     student / parent : "My documents" (issued ones) + request a document                                        */
(()=>{
const PORTAL=window.OS_PORTAL||'school_admin',OWN=PORTAL==='student'||PORTAL==='parent';
const A=window.OSDOCAPI||{};
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr=k=>D[k]||(D[k]=[]);
const ROLE={school_admin:'admin',teacher:'teacher',accountant:'accountant',school_owner:'owner',student:'student',parent:'parent'}[PORTAL]||'admin';
const LN=()=>{try{return {en:0,so:1,ar:2}[lang]||0}catch(e){return 0}};
const brand=()=>SET().brand||{};
const DOCS=()=>{const st=SET();return st.docs||(st.docs={signers:[],stamp:''})};
const SL=()=>(S().language==='so'||S().language==='ar')?S().language:'en';
const LGS=[['en','English'],['so','Soomaali'],['ar','العربية']];
/* words printed on the document itself (in the school's main language) */
const W={
 en:{ref:'Ref',date:'Date',ver:'Verification code',chk:'Check this document online at',stamp:'Official school stamp',draft:'Draft — not valid until issued',cancelled:'CANCELLED — this document is no longer valid',cert:'Certificate',head:'Head of school',reg:'Reg. no',scode:'School code'},
 so:{ref:'Tixraac',date:'Taariikh',ver:'Koodhka xaqiijinta',chk:'Ku hubi warqaddan online:',stamp:'Shaambadda rasmiga ah ee dugsiga',draft:'Qabyo — ma shaqeyn ilaa la bixiyo',cancelled:'LA JOOJIYAY — warqaddan ma shaqeyso',cert:'Shahaado',head:'Maamulaha dugsiga',reg:'Lambarka diiwaangelinta',scode:'Koodhka dugsiga'},
 ar:{ref:'المرجع',date:'التاريخ',ver:'رمز التحقق',chk:'تحقق من هذه الوثيقة عبر الإنترنت:',stamp:'ختم المدرسة الرسمي',draft:'مسودة — غير صالحة قبل الإصدار',cancelled:'ملغاة — هذه الوثيقة لم تعد صالحة',cert:'شهادة',head:'مدير المدرسة',reg:'رقم التسجيل',scode:'رمز المدرسة'}};
const w=(k,lg)=>(W[lg||SL()]||W.en)[k]||W.en[k];

/* ---------------- document types (config) ----------------
   [key, group, [English, Somali, Arabic], title, body, options]
   groups: cert · letter · fin · other      options: who (roles that may create), fin (accountant may issue), nostudent,
   dl (label of the "detail" box), dreq (detail is required), fld (extra boxes: purpose, dest, detail), kind ('tr' = transcript)
   placeholders in the body: {student} {class} {student_id} {gov_id} {reg_no} {school} {school_code} {date} {year} {dob} {guardian}
   {purpose} {dest} {detail} {principal} {language} {attendance} {conduct} {balance} {currency} {address} {phone} {email} */
const AD=['admin'],TEACH=['admin','teacher'],FIN=['admin','accountant'];
const TYPES=[
 ['cert_completion','cert',['Certificate of Completion','Shahaadada Dhammaystirka','شهادة إتمام'],'Certificate of Completion','This is to certify that {student} (Student ID {student_id}) has successfully completed {detail} at {school} in the academic year {year} and has met all the requirements of the programme.\n\nAwarded on {date}.',{who:AD,dl:'Programme / level completed (e.g. Primary education, Grade 8)',dreq:1}],
 ['cert_achievement','cert',['Certificate of Achievement','Shahaadada Guul','شهادة إنجاز'],'Certificate of Achievement','This certificate is proudly awarded to {student} of {class} in recognition of outstanding achievement in {detail}.\n\nAwarded on {date}.',{who:AD,dl:'Achievement (e.g. Science Fair, 1st place)',dreq:1}],
 ['cert_excellence','cert',['Certificate of Excellence','Shahaadada Hibada','شهادة تميّز'],'Certificate of Excellence','This certificate of excellence is awarded to {student} of {class} for excellence in {detail} during the academic year {year}.\n\nAwarded on {date}.',{who:AD,dl:'Excellent in (e.g. Mathematics, Leadership)',dreq:1}],
 ['cert_attendance','cert',['Certificate of Attendance','Shahaadada Xaadirinta','شهادة حضور'],'Certificate of Attendance','This is to certify that {student} (Student ID {student_id}) is enrolled in {class} at {school} and has an attendance rate of {attendance} in the academic year {year}.\n\nIssued on {date}.',{who:AD}],
 ['cert_conduct','cert',['Certificate of Good Conduct','Shahaadada Anshax Wanaagsan','شهادة حسن سيرة وسلوك'],'Certificate of Good Conduct','This is to certify that {student} (Student ID {student_id}) is a student of {school}.\n\nConduct record: {conduct}\n\nIssued on {date}.',{who:AD}],
 ['enrollment_letter','letter',['Enrollment / Admission Letter','Warqadda Diiwaangelinta','رسالة قبول وتسجيل'],'Enrollment Letter','Dear {guardian},\n\nWe are pleased to confirm that {student} has been admitted to {school} and enrolled in {class} for the academic year {year}. Their Student ID is {student_id}.\n\nPlease contact the school office about fees, uniform and the start date. We welcome {student} and your family to our school community.',{who:AD}],
 ['enrollment_verification','letter',['Enrollment Verification Letter','Xaqiijinta Diiwaangelinta','رسالة إثبات تسجيل'],'Enrollment Verification Letter','To whom it may concern,\n\nThis letter confirms that {student} (Student ID {student_id}, date of birth {dob}) is currently enrolled at {school} in {class} for the academic year {year}.\n\nThis letter is issued for the following purpose: {purpose}.\n\nPlease contact the school office to verify this letter. The verification code printed below can also be checked online.',{who:AD,fld:['purpose','dest']}],
 ['transfer_certificate','letter',['Transfer / School Leaving Certificate','Shahaadada Wareejinta','شهادة انتقال / ترك مدرسة'],'Transfer / School Leaving Certificate','This is to certify that {student} (Student ID {student_id}, date of birth {dob}) was a student of {school}. Their last class was {class}.\n\nThe student leaves the school on {date}. Reason: {detail}.\n\nConduct record: {conduct}\n\nThe school has no objection to the student being admitted to another school.',{who:AD,dl:'Reason for leaving'}],
 ['recommendation_letter','letter',['Recommendation Letter','Warqadda Talo-bixinta','رسالة توصية'],'Letter of Recommendation','To whom it may concern,\n\nI am pleased to recommend {student}, a student of {school} (currently in {class}, Student ID {student_id}).\n\n{detail}\n\nThis recommendation is written in support of: {dest}.\n\nPlease contact the school if you need any further information.',{who:TEACH,dl:'Your assessment: strengths, achievements and character',dreq:1,fld:['dest','detail']}],
 ['character_reference','letter',['Character Reference Letter','Warqadda Anshaxa (Reference)','رسالة شهادة سلوك'],'Character Reference','To whom it may concern,\n\nI have known {student} of {class} at {school} and I am happy to give this character reference.\n\n{detail}\n\nI can confirm that {student} is a respectful and responsible member of our school community.',{who:TEACH,dl:'Your observations about the student’s character',dreq:1,fld:['purpose','detail']}],
 ['moi_letter','letter',['Medium of Instruction (MOI) Letter','Warqadda Luqadda Waxbarashada','رسالة لغة التدريس'],'Medium of Instruction Letter','To whom it may concern,\n\nThis is to confirm that the medium of instruction at {school} is {language}. {student} (Student ID {student_id}) studies at this school in {class}, and teaching, learning materials and examinations are delivered in {language}.\n\nThis letter is issued for: {purpose}.',{who:AD,fld:['purpose','dest']}],
 ['english_letter','letter',['English Language Proficiency Letter','Warqadda Af-Ingiriiska','رسالة إتقان اللغة الإنجليزية'],'English Language Proficiency Letter','To whom it may concern,\n\n{student} (Student ID {student_id}) is a student of {school} in {class}. English is taught at our school and {detail}.\n\nThis letter is the school’s own statement. It is not the result of a formal English language examination (such as IELTS or TOEFL).\n\nIssued for: {purpose}.',{who:AD,dl:'How English is used / the student’s level (e.g. English is a subject and the language of instruction)',dreq:1,fld:['purpose','dest','detail']}],
 ['school_info','letter',['School Information Letter','Warqadda Macluumaadka Dugsiga','رسالة معلومات المدرسة'],'School Information Letter','To whom it may concern,\n\nSchool details:\nName: {school}\nSchool registration number: {reg_no}\nGESOMP school code: {school_code}\nAddress: {address}\nTelephone: {phone}\nEmail: {email}\nLanguage of instruction: {language}\n\nIssued for: {purpose}.\n\nThis letter gives the school’s own details. It is not a government accreditation certificate.',{who:AD,nostudent:1,fld:['purpose','dest']}],
 ['warning_letter','letter',['Warning Letter','Warqadda Digniinta','رسالة إنذار'],'Warning Letter','Dear {guardian},\n\nWe are writing to inform you that {student} of {class} has received a formal warning for the following reason:\n\n{detail}\n\nWe ask for your support in helping {student} improve. Please contact the school to discuss this. Further incidents may lead to stronger disciplinary action.',{who:AD,dl:'What happened',dreq:1}],
 ['suspension_letter','letter',['Suspension Letter','Warqadda Joojinta','رسالة إيقاف'],'Suspension Letter','Dear {guardian},\n\nWe regret to inform you that {student} of {class} has been suspended from school.\n\nReason and dates: {detail}\n\nPlease contact the school office to arrange a meeting before {student} returns.',{who:AD,dl:'Reason and dates of suspension',dreq:1}],
 ['expulsion_letter','letter',['Expulsion Letter','Warqadda Eryidda','رسالة فصل'],'Expulsion Letter','Dear {guardian},\n\nAfter careful review, the school has decided that {student} of {class} can no longer continue at {school}.\n\nReason: {detail}\n\nPlease contact the school office about the transfer of records and any outstanding matters.',{who:AD,dl:'Reason for the decision',dreq:1}],
 ['parent_meeting','letter',['Parent Meeting Invitation','Casuumaadda Kulanka Waalidka','دعوة اجتماع أولياء الأمور'],'Parent Meeting Invitation','Dear {guardian},\n\nYou are invited to meet with the school about {student} of {class}.\n\nDate, time and place: {detail}\n\nPurpose: {purpose}\n\nPlease confirm your attendance with the school office.',{who:AD,dl:'Date, time and place',dreq:1,fld:['purpose','detail']}],
 ['scholarship_letter','letter',['Scholarship Award Letter','Warqadda Deeq-waxbarasho','رسالة منحة دراسية'],'Scholarship Award Letter','Dear {guardian},\n\nWe are pleased to inform you that {student} of {class} has been awarded a scholarship at {school}.\n\nDetails: {detail}\n\nCongratulations.',{who:AD,dl:'Scholarship details (amount, period, conditions)',dreq:1}],
 ['fee_clearance','fin',['Fee Clearance Certificate','Shahaadada Bixinta Khidmadda','شهادة براءة ذمة من الرسوم'],'Fee Clearance Certificate','This is to certify that {student} (Student ID {student_id}) of {class} has no outstanding fee balance with {school} as of {date}.',{who:FIN,fin:1}],
 ['balance_statement','fin',['Outstanding Balance Letter','Warqadda Hadhaagga Lacagta','رسالة رصيد مستحق'],'Outstanding Balance Letter','Dear {guardian},\n\nOur records show an outstanding balance of {balance} {currency} for {student} (Student ID {student_id}, {class}) as of {date}.\n\nPlease arrange payment at the school office or with one of the school’s payment methods. If you have already paid, please bring us your receipt.\n\n{detail}',{who:FIN,fin:1,fld:['detail'],dl:'Extra note (optional)'}],
 ['transcript','other',['Academic Transcript','Academic Transcript','السجل الأكاديمي'],'Academic transcript','',{who:AD,kind:'tr'}],
 ['custom','other',['Custom Letter','Warqad gaar ah','رسالة مخصّصة'],'Letter','Dear {guardian},\n\n',{who:AD,fld:['purpose','dest']}],
 ['blank','other',['Blank Document','Warqad madhan','وثيقة فارغة'],'Document','',{who:AD,nostudent:1,blank:1}]
].map(a=>({k:a[0],g:a[1],n:a[2],t:a[3],b:a[4],...a[5],who:(a[5]||{}).who||AD}));
/* default wording in Somali and Arabic for the most used documents (schools can edit every template) */
const BODY_L={
 enrollment_verification:{so:'Cidda khuseysa,\n\nWarqaddan waxay xaqiijinaysaa in {student} (Lambarka Ardayga {student_id}, taariikhda dhalashada {dob}) hadda ku diiwaangashan yahay {school}, fasalka {class}, sannad-dugsiyeedka {year}.\n\nWarqaddan waxaa la bixiyay ujeeddada: {purpose}.\n\nFadlan la xiriir xafiiska dugsiga si aad u xaqiijiso. Koodhka xaqiijinta ee hoose waxaa sidoo kale lagu hubin karaa online.',
  ar:'إلى من يهمه الأمر،\n\nتؤكد هذه الرسالة أن الطالب/ة {student} (رقم الطالب {student_id}، تاريخ الميلاد {dob}) مسجّل/ة حاليًا في {school} في الصف {class} للعام الدراسي {year}.\n\nصدرت هذه الرسالة للغرض التالي: {purpose}.\n\nيرجى التواصل مع إدارة المدرسة للتحقق، كما يمكن التحقق من رمز التحقق المطبوع أدناه عبر الإنترنت.'},
 cert_completion:{so:'Waxaa la xaqiijinayaa in {student} (Lambarka Ardayga {student_id}) si guul leh u dhammeystay {detail} ee {school}, sannad-dugsiyeedka {year}, isagoo buuxiyay shuruudaha barnaamijka.\n\nLa bixiyay {date}.',
  ar:'نشهد بأن الطالب/ة {student} (رقم الطالب {student_id}) قد أتمّ/ت بنجاح {detail} في {school} للعام الدراسي {year} واستوفى/ت جميع متطلبات البرنامج.\n\nمُنحت بتاريخ {date}.'},
 cert_attendance:{so:'Waxaa la xaqiijinayaa in {student} (Lambarka Ardayga {student_id}) uu ku jiro fasalka {class} ee {school}, oo heerka xaadirintiisu yahay {attendance} sannad-dugsiyeedka {year}.\n\nLa bixiyay {date}.',
  ar:'نشهد بأن الطالب/ة {student} (رقم الطالب {student_id}) مسجّل/ة في الصف {class} في {school} وأن نسبة حضوره/ها بلغت {attendance} خلال العام الدراسي {year}.\n\nصدرت بتاريخ {date}.'},
 cert_conduct:{so:'Waxaa la xaqiijinayaa in {student} (Lambarka Ardayga {student_id}) uu yahay arday ka tirsan {school}.\n\nDiiwaanka anshaxa: {conduct}\n\nLa bixiyay {date}.',
  ar:'نشهد بأن الطالب/ة {student} (رقم الطالب {student_id}) طالب/ة في {school}.\n\nالسجل السلوكي: {conduct}\n\nصدرت بتاريخ {date}.'},
 transfer_certificate:{so:'Waxaa la xaqiijinayaa in {student} (Lambarka Ardayga {student_id}, taariikhda dhalashada {dob}) uu ahaa arday ka tirsan {school}. Fasalkiisii ugu dambeeyay wuxuu ahaa {class}.\n\nArdayga wuxuu ka baxayaa dugsiga {date}. Sabab: {detail}.\n\nDiiwaanka anshaxa: {conduct}\n\nDugsigu ma diidin in ardayga lagu qaato dugsi kale.',
  ar:'نشهد بأن الطالب/ة {student} (رقم الطالب {student_id}، تاريخ الميلاد {dob}) كان/ت طالبًا/ة في {school}، وآخر صف له/ا {class}.\n\nيغادر/تغادر الطالب/ة المدرسة بتاريخ {date}. السبب: {detail}.\n\nالسجل السلوكي: {conduct}\n\nلا تمانع المدرسة في قبول الطالب/ة في مدرسة أخرى.'},
 fee_clearance:{so:'Waxaa la xaqiijinayaa in {student} (Lambarka Ardayga {student_id}), fasalka {class}, aanu lahayn wax hadhaa oo khidmad ah oo uu ku leeyahay {school} ilaa {date}.',
  ar:'نشهد بأن الطالب/ة {student} (رقم الطالب {student_id}) في الصف {class} ليس عليه/ا أي رسوم دراسية مستحقة لصالح {school} حتى تاريخ {date}.'},
 cert_achievement:{so:`Shahaadadan waxaa si sharaf leh loogu guddoonsiiyay {student} ee fasalka {class}, si loogu qaddariyo guul weyn oo uu ka gaaray {detail}.\n\nLa bixiyay {date}.`,
  ar:`تُمنح هذه الشهادة بكل فخر للطالب/ة {student} من الصف {class} تقديرًا لإنجازه/ا المتميز في {detail}.\n\nمُنحت بتاريخ {date}.`},
 cert_excellence:{so:`Shahaadadan hibada waxaa la siiyay {student} ee fasalka {class} sababtoo ah heer sare oo uu ka muujiyay {detail} sannad-dugsiyeedka {year}.\n\nLa bixiyay {date}.`,
  ar:`تُمنح شهادة التميّز هذه للطالب/ة {student} من الصف {class} لتفوقه/ا في {detail} خلال العام الدراسي {year}.\n\nمُنحت بتاريخ {date}.`},
 enrollment_letter:{so:`Mudane/Marwo {guardian},\n\nWaxaan ku farxaynaa inaan xaqiijino in {student} lagu aqbalay {school} oo lagu diiwaangeliyay fasalka {class} sannad-dugsiyeedka {year}. Lambarka Ardayga waa {student_id}.\n\nFadlan la xiriir xafiiska dugsiga ku saabsan khidmadda, dharka dugsiga iyo maalinta bilowga. Waxaan soo dhaweynaynaa {student} iyo qoyskiinaba bulshada dugsigeena.`,
  ar:`السيد/ة {guardian}،\n\nيسعدنا أن نؤكد قبول الطالب/ة {student} في {school} وتسجيله/ها في الصف {class} للعام الدراسي {year}. رقم الطالب: {student_id}.\n\nيرجى التواصل مع إدارة المدرسة بشأن الرسوم والزي المدرسي وموعد البدء. نرحب بالطالب/ة {student} وأسرته/ها في مجتمعنا المدرسي.`},
 recommendation_letter:{so:`Cidda khuseysa,\n\nWaxaan ku faraxsanahay inaan talo ku bixiyo {student}, arday ka tirsan {school} (hadda fasalka {class}, Lambarka Ardayga {student_id}).\n\n{detail}\n\nTalo-bixintan waxaa loo qoray in lagu taageero: {dest}.\n\nFadlan la xiriir dugsiga haddii aad u baahan tahay macluumaad dheeraad ah.`,
  ar:`إلى من يهمه الأمر،\n\nيسعدني أن أوصي بالطالب/ة {student}، من طلاب {school} (حاليًا في الصف {class}، رقم الطالب {student_id}).\n\n{detail}\n\nكُتبت هذه التوصية دعمًا لـ: {dest}.\n\nيرجى التواصل مع المدرسة للحصول على أي معلومات إضافية.`},
 character_reference:{so:`Cidda khuseysa,\n\nWaan aqaanaa {student} ee fasalka {class} ee {school}, waxaanan ku farxsanahay inaan bixiyo warqaddan xaqiijinta anshaxa.\n\n{detail}\n\nWaan xaqiijin karaa in {student} yahay xubin ixtiraam leh oo mas’uuliyad qaata oo ka mid ah bulshada dugsigeena.`,
  ar:`إلى من يهمه الأمر،\n\nأعرف الطالب/ة {student} من الصف {class} في {school} ويسعدني تقديم هذه الشهادة في حسن السيرة.\n\n{detail}\n\nأؤكد أن {student} عضو محترم ومسؤول في مجتمعنا المدرسي.`},
 moi_letter:{so:`Cidda khuseysa,\n\nWaxaa la xaqiijinayaa in luqadda waxbarashada ee {school} ay tahay {language}. {student} (Lambarka Ardayga {student_id}) wuxuu ku dhigtaa dugsigan fasalka {class}; waxbarashada, agabka waxbarashada iyo imtixaanaduna waxay ku dhacaan {language}.\n\nWarqaddan waxaa loo bixiyay: {purpose}.`,
  ar:`إلى من يهمه الأمر،\n\nنؤكد أن لغة التدريس في {school} هي {language}. يدرس الطالب/ة {student} (رقم الطالب {student_id}) في هذه المدرسة في الصف {class}، ويتم التدريس والمواد التعليمية والامتحانات باللغة {language}.\n\nصدرت هذه الرسالة لـ: {purpose}.`},
 english_letter:{so:`Cidda khuseysa,\n\n{student} (Lambarka Ardayga {student_id}) waa arday ka tirsan {school}, fasalka {class}. Af-Ingiriisku wuxuu ka mid yahay waxbarashada dugsigeena, oo {detail}.\n\nWarqaddan waa qoraal dugsigu laftiisa ka bixiyay. Ma aha natiijada imtixaan rasmi ah oo Af-Ingiriis ah (sida IELTS ama TOEFL).\n\nLa bixiyay: {purpose}.`,
  ar:`إلى من يهمه الأمر،\n\nالطالب/ة {student} (رقم الطالب {student_id}) طالب/ة في {school} في الصف {class}. تُدرَّس اللغة الإنجليزية في مدرستنا و{detail}.\n\nهذه الرسالة إفادة من المدرسة نفسها، وليست نتيجة اختبار رسمي في اللغة الإنجليزية (مثل IELTS أو TOEFL).\n\nصدرت لـ: {purpose}.`},
 school_info:{so:`Cidda khuseysa,\n\nMacluumaadka dugsiga:\nMagaca: {school}\nLambarka diiwaangelinta dugsiga: {reg_no}\nKoodhka GESOMP ee dugsiga: {school_code}\nCinwaanka: {address}\nTelefoon: {phone}\nEmail: {email}\nLuqadda waxbarashada: {language}\n\nLa bixiyay: {purpose}.\n\nWarqaddan waxay bixisaa macluumaadka dugsiga laftiisa. Ma aha shahaado aqoonsi dowladeed.`,
  ar:`إلى من يهمه الأمر،\n\nبيانات المدرسة:\nالاسم: {school}\nرقم تسجيل المدرسة: {reg_no}\nرمز المدرسة في GESOMP: {school_code}\nالعنوان: {address}\nالهاتف: {phone}\nالبريد الإلكتروني: {email}\nلغة التدريس: {language}\n\nصدرت لـ: {purpose}.\n\nتقدّم هذه الرسالة بيانات المدرسة نفسها، وهي ليست شهادة اعتماد حكومية.`},
 warning_letter:{so:`Mudane/Marwo {guardian},\n\nWaxaan idiin soo sheegaynaa in {student} ee fasalka {class} la siiyay digniin rasmi ah sababtoo ah:\n\n{detail}\n\nWaxaan idinka codsanaynaa taageero si {student} u hagaajiyo. Fadlan la xiriir dugsiga si aan uga wada hadalno. Dhacdooyin dheeraad ah waxay keeni karaan ciqaab ka daran.`,
  ar:`السيد/ة {guardian}،\n\nنفيدكم بأن الطالب/ة {student} من الصف {class} تلقّى/ت إنذارًا رسميًا للسبب التالي:\n\n{detail}\n\nنرجو دعمكم لمساعدة {student} على التحسن. يرجى التواصل مع المدرسة لمناقشة ذلك. قد تؤدي حوادث أخرى إلى إجراءات تأديبية أشد.`},
 suspension_letter:{so:`Mudane/Marwo {guardian},\n\nWaxaan ka xunnahay inaan idiin sheegno in {student} ee fasalka {class} dugsiga laga joojiyay.\n\nSababta iyo taariikhaha: {detail}\n\nFadlan la xiriir xafiiska dugsiga si kulan loo qabto ka hor intaanu {student} soo noqon.`,
  ar:`السيد/ة {guardian}،\n\nنأسف لإبلاغكم بإيقاف الطالب/ة {student} من الصف {class} عن الدراسة.\n\nالسبب والتواريخ: {detail}\n\nيرجى التواصل مع إدارة المدرسة لترتيب اجتماع قبل عودة {student}.`},
 expulsion_letter:{so:`Mudane/Marwo {guardian},\n\nKadib dib-u-eegis taxadar leh, dugsigu wuxuu go’aansaday in {student} ee fasalka {class} uusan sii wadi karin {school}.\n\nSababta: {detail}\n\nFadlan la xiriir xafiiska dugsiga ku saabsan wareejinta diiwaannada iyo arrimaha kale ee hadhay.`,
  ar:`السيد/ة {guardian}،\n\nبعد مراجعة دقيقة، قررت المدرسة أن الطالب/ة {student} من الصف {class} لا يمكنه/ا مواصلة الدراسة في {school}.\n\nالسبب: {detail}\n\nيرجى التواصل مع إدارة المدرسة بشأن نقل السجلات وأي أمور عالقة.`},
 parent_meeting:{so:`Mudane/Marwo {guardian},\n\nWaxaa laydiin casuumayaa kulan aad la yeelanaysaan dugsiga ee ku saabsan {student} ee fasalka {class}.\n\nTaariikhda, saacadda iyo goobta: {detail}\n\nUjeeddada: {purpose}\n\nFadlan xaqiiji imaanshahaaga xafiiska dugsiga.`,
  ar:`السيد/ة {guardian}،\n\nأنتم مدعوون لاجتماع مع المدرسة بشأن الطالب/ة {student} من الصف {class}.\n\nالتاريخ والوقت والمكان: {detail}\n\nالغرض: {purpose}\n\nيرجى تأكيد حضوركم لدى إدارة المدرسة.`},
 scholarship_letter:{so:`Mudane/Marwo {guardian},\n\nWaxaan ku farxaynaa inaan idiin soo sheegno in {student} ee fasalka {class} la siiyay deeq-waxbarasho {school}.\n\nTafaasiisha: {detail}\n\nHambalyo.`,
  ar:`السيد/ة {guardian}،\n\nيسعدنا إبلاغكم بأن الطالب/ة {student} من الصف {class} قد حصل/ت على منحة دراسية في {school}.\n\nالتفاصيل: {detail}\n\nمبروك.`},
 balance_statement:{so:`Mudane/Marwo {guardian},\n\nDiiwaannadeenu waxay muujinayaan hadhaa lacageed oo ah {balance} {currency} oo ku saabsan {student} (Lambarka Ardayga {student_id}, {class}) ilaa {date}.\n\nFadlan bixi xafiiska dugsiga ama adigoo adeegsanaya habab lacag-bixineed ee dugsiga. Haddii aad hore u bixisay, fadlan noo keen rasiidhkaaga.\n\n{detail}`,
  ar:`السيد/ة {guardian}،\n\nتُظهر سجلاتنا رصيدًا مستحقًا قدره {balance} {currency} عن الطالب/ة {student} (رقم الطالب {student_id}، {class}) حتى تاريخ {date}.\n\nيرجى السداد في مكتب المدرسة أو بإحدى طرق الدفع المعتمدة. وإذا سبق أن دفعتم، يرجى تزويدنا بالإيصال.\n\n{detail}`},
 custom:{so:`Mudane/Marwo {guardian},\n\n`,ar:`السيد/ة {guardian}،\n\n`}
};
const TY=k=>TYPES.find(t=>t.k===k)||null;
const tname=t=>t.n[LN()]||t.n[0];
const GROUPS=[['cert','Certificates','Shahaadooyin','شهادات'],['letter','Letters','Warqado','رسائل'],['fin','Fees','Lacagaha','الرسوم'],['other','Other','Kale','أخرى']];
const tplRec=(k,lg)=>arr('doc_templates').find(x=>x.id===k+'|'+lg);
const LI_={en:0,so:1,ar:2};
const tpl=(ty,lg)=>{lg=lg||SL();const o=tplRec(ty.k,lg)||{};const dt=lg==='en'?ty.t:(ty.n[LI_[lg]]||ty.t),db=lg==='en'?ty.b:((BODY_L[ty.k]||{})[lg]||ty.b);return{title:o.title||dt,body:o.body!=null?o.body:db,signer:o.signer||'',share:o.share!==false,edited:!!tplRec(ty.k,lg)}};

/* ---------------- people and signatures ---------------- */
const studOf=id=>(OWN?(D.students||[]):studs(true)).find(x=>x.id===id);
const signers=()=>{const b=brand(),L_=[{id:'head',name:b.principal||'',title:w('head'),sig:b.signature||''}];return L_.concat(DOCS().signers||[])};
const signerOf=id=>signers().find(x=>x.id===id)||signers()[0];
const SOM=['Janaayo','Febraayo','Maarso','Abriil','May','Juun','Luuliyo','Ogosto','Sebtembar','Oktoobar','Nofembar','Desembar'];
const dfmt=(d,lg)=>{try{const x=new Date(String(d).slice(0,10)+'T12:00:00');if(isNaN(x))return d;if(lg==='so')return x.getDate()+' '+SOM[x.getMonth()]+' '+x.getFullYear();return x.toLocaleDateString(lg==='ar'?'ar-u-nu-latn':'en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
const cash=n=>(Math.round((+n||0)*100)/100).toLocaleString();
function ctxOf(s,f,sg,lg){lg=lg||SL();
 const b=brand(),c={school:S().name||'',school_code:S().code||'—',reg_no:S().reg_no||'—',date:dfmt(today(),lg),year:S().academic_year||'',principal:(sg&&sg.name)||b.principal||'',signer_title:(sg&&sg.title)||'',
  language:({so:{so:'Soomaali',en:'Ingiriis',ar:'Carabi'},ar:{so:'الصومالية',en:'الإنجليزية',ar:'العربية'}}[lg]||{so:'Somali',en:'English',ar:'Arabic'})[S().language]||S().language||'',address:[b.address,S().city].filter(Boolean).join(', '),phone:S().phone||b.phone||'',email:S().email||b.email||'',
  purpose:f.purpose||({so:'isticmaal rasmi ah',ar:'للاستخدام الرسمي'}[lg]||'official use'),dest:f.dest||({so:'hay’adda khuseysa',ar:'الجهة المعنية'}[lg]||'the relevant institution'),detail:f.detail||'',currency:cur_()};
 if(s){c.student=s.full_name;c.class=clsName(s.class_id)||'—';c.student_id=s.admission_no||'—';c.gov_id=s.gov_id||'—';c.dob=s.date_of_birth?dfmt(s.date_of_birth,lg):'—';c.gender=s.gender||'';c.guardian=s.guardian_name||({so:'Waalidka / Mas’uulka',ar:'ولي الأمر'}[lg]||'Parent / Guardian');
  try{const st=OSCV.attStats(s);c.attendance=st.pct==null?'—':st.pct+'%'}catch(e){c.attendance='—'}
  try{const n=col('discipline').filter(x=>x.student_id===s.id).length;c.conduct=n?({so:n+' xog anshax-xumo ayaa la diiwaangeliyay dugsiga.',ar:'سُجّلت '+n+' مخالفة سلوكية في المدرسة.'}[lg]||n+' disciplinary incident(s) are recorded at the school.'):({so:'Dugsiga kuma jiro wax diiwaan ah oo anshax-xumo ah.',ar:'لا توجد أي مخالفات سلوكية مسجلة في المدرسة.'}[lg]||'No disciplinary incidents are recorded at the school.')}catch(e){c.conduct=''}
  try{c.balance=cash(invOf().filter(i=>i.student_id===s.id).reduce((a,i)=>a+Math.max(0,dueOf(i)),0))}catch(e){c.balance='—'}}
 return c}
const fill=(str,c)=>String(str||'').replace(/\{(\w+)\}/g,(m,k)=>c[k]!=null&&c[k]!==''?c[k]:(k in c?'—':m));
const paras=t=>String(t||'').split(/\n{2,}/).map(p=>'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join('');

/* ---------------- printing the document ---------------- */
const DOC_CSS='<style>.od.draft::after{content:"DRAFT";position:absolute;top:38%;left:50%;transform:translate(-50%,-50%) rotate(-24deg);font:800 110px system-ui,sans-serif;color:rgba(200,30,30,.13);pointer-events:none}'+
'.od .dcBody p{font:15px/1.75 Georgia,serif;margin:11px 0}.od .dcBody{display:block;min-height:200px}'+
'.od .dcVf{display:flex;gap:12px;align-items:center;margin-top:22px;border-top:1px dashed #b5bcc5;padding-top:10px;font:11px/1.5 system-ui,sans-serif;color:#555;text-align:start}.od .dcVf svg{flex:none;width:78px;height:78px}'+
'.od .dcSig{display:flex;justify-content:space-between;gap:28px;margin-top:30px;align-items:flex-end;page-break-inside:avoid}.od .dcSg{flex:1;text-align:center}.od .dcSg img{max-height:70px;max-width:100%;display:block;margin:0 auto 2px}.od .dcSg img.dcStp{max-height:100px}.od .dcLn{border-top:1px solid #333;padding-top:4px;font:13px system-ui,sans-serif}.od .dcSp{height:60px}'+
'.od .mut{color:#666}.od .note{font:11px/1.5 system-ui,sans-serif;color:#666;margin-top:10px}.od .dcBan{background:#fee2e2;color:#991b1b;border:2px solid #991b1b;padding:8px;text-align:center;font:700 14px system-ui,sans-serif;margin-bottom:10px}'+
'.od.dcCert{max-width:none;width:100%;padding:10px;border:0;border-radius:0}.od .dcC{display:block;border:3px solid var(--bc);outline:1px solid var(--bc);outline-offset:-10px;padding:34px 44px;text-align:center;min-height:520px;position:relative;background:#fff}'+
'.od .dcC .dcLg{display:block;margin:0 auto 6px;height:82px;max-width:170px;object-fit:contain}.od .dcC .dcSch{font:700 18px system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#222}.od .dcC .dcSub{font:12px system-ui,sans-serif;color:#555;margin-top:2px}'+
'.od .dcC .dcH1{margin:22px 0 6px;font:700 36px Georgia,serif;letter-spacing:4px;text-transform:uppercase;color:var(--bc)}.od .dcC .dcCn{display:inline-block;font:700 32px Georgia,serif;border-bottom:1px solid #999;padding:2px 28px;margin:12px 0 8px}'+
'.od .dcC .dcBody{min-height:110px}.od .dcC .dcBody p{text-align:center;font-size:16px}.od .dcC .dcMt{font:11px system-ui,sans-serif;color:#555;margin-top:6px}@media print{.od.dcCert{padding:0}}</style>';
function qrSvg(text){try{const q=window.QR.encode(text,'M'),n=q.size,m=2;let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.get(x,y))p+='M'+(x+m)+' '+(y+m)+'h1v1h-1z';return '<svg viewBox="0 0 '+(n+2*m)+' '+(n+2*m)+'" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#fff"/><path d="'+p+'" fill="#000"/></svg>'}catch(e){return''}}
const vUrl=code=>location.origin+'/verify?d='+code;
function vBlock(code,lg){if(!code)return '<div class="dcVf"><div><b>'+esc(w('draft',lg))+'</b></div></div>';return '<div class="dcVf">'+qrSvg(vUrl(code))+'<div><b>'+esc(w('ver',lg))+': '+esc(code)+'</b><br>'+esc(w('chk',lg))+' '+esc(location.host+'/verify')+'</div></div>'}
function signBlock(sg,lg){const st=DOCS().stamp,b=brand();
 return '<div class="dcSig"><div class="dcSg">'+(sg.sig?'<img src="'+esc(sg.sig)+'" alt="">':'<div class="dcSp"></div>')+'<div class="dcLn">'+esc(sg.name||'')+'<br><span class="mut">'+esc(sg.id==='head'?w('head',lg):(sg.title||''))+'</span></div></div><div class="dcSg">'+(st?'<img class="dcStp" src="'+esc(st)+'" alt="">':'<div class="dcSp"></div><div class="dcLn">'+esc(w('stamp',lg))+'</div>')+'</div></div>'+(b.footer?'<div class="note" style="text-align:center">'+esc(b.footer)+'</div>':'')}
function shell(inner,o){o=o||{};return A.CSS+DOC_CSS+(o.cert?'<style>@page{size:A4 landscape;margin:8mm}</style>':'')+'<div class="od'+(o.cert?' dcCert':'')+(o.draft?' draft':'')+'" style="--bc:'+esc(S().brand_color||'#16845b')+'"'+(o.lg==='ar'?' dir="rtl"':'')+'>'+inner+'</div>'}
/* rec: {type,student_id,title,body,fields,signer_id,lang} → full html, all in the document's own language */
function render(rec,code,draft){
 const lg=rec.lang||SL(),ty=TY(rec.type)||TY('custom'),s=rec.student_id?studOf(rec.student_id):null,sg=signerOf(rec.signer_id),c=ctxOf(s,rec.fields||{},sg,lg);
 const title=fill(rec.title||tpl(ty,lg).title,c),b=brand(),ref=code||'—';
 if(ty.kind==='tr'){if(!s)return'';window.__odRel=true;let h;try{h=A.transcriptHtml(s)}finally{window.__odRel=false}
  return h.replace(/<\/div>\s*$/,vBlock(code,'en')+'</div>')}
 const body='<div class="dcBody">'+paras(fill(rec.body,c))+'</div>';
 if(ty.g==='cert'){
  return shell('<div class="dcC">'+(b.logo?'<img class="dcLg" src="'+esc(b.logo)+'" alt="">':'')+'<div class="dcSch">'+esc(S().name)+'</div><div class="dcSub">'+esc([b.address,S().city].filter(Boolean).join(', '))+' · '+esc(w('reg',lg))+': '+esc(S().reg_no||'—')+'</div><div class="dcH1">'+esc(title)+'</div>'+(s?'<div class="dcCn">'+esc(s.full_name)+'</div>':'')+body+'<div class="dcMt">'+esc(w('ref',lg))+': '+esc(ref)+' · '+esc(w('date',lg))+': '+esc(dfmt(today(),lg))+'</div>'+signBlock(sg,lg)+vBlock(code,lg)+'</div>',{cert:1,draft,lg})}
 return shell(A.header(title,w('ref',lg)+': '+ref+' · '+w('date',lg)+': '+dfmt(today(),lg),{code:w('scode',lg),reg:w('reg',lg)})+body+signBlock(sg,lg)+vBlock(code,lg),{draft,lg})}
const genCode=()=>{const al='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',a=new Uint32Array(12);crypto.getRandomValues(a);const s=[...a].map(n=>al[n%al.length]).join('');return s.slice(0,4)+'-'+s.slice(4,8)+'-'+s.slice(8)};
const tellFam=(sid,title,body,link)=>sid?BOOT.rpc('os_notify_guardians',{p_school:SID,p_student:sid,p_title:title,p_body:body,p_link:link||'#/mydocs'}).catch(()=>{}):0;
const tellAdm=(t_,b_,l_)=>BOOT.rpc('os_notify_admins',{p_school:SID,p_title:t_,p_body:b_,p_link:l_}).catch(()=>{});
const byNew=(a,b)=>String(b.issued_at||b.created_at||'').localeCompare(String(a.issued_at||a.created_at||''));
const stN=id=>(studOf(id)||{}).full_name||'—';
const CAN_ISSUE=ty=>PORTAL==='school_admin'||(PORTAL==='accountant'&&ty.fin);

/* ---------------- issue / cancel ---------------- */
async function issueRec(rec){
 const ty=TY(rec.type);if(!CAN_ISSUE(ty))throw new Error('Only the school admin can issue this document.');
 const s=rec.student_id?studOf(rec.student_id):null,c=ctxOf(s,rec.fields||{},signerOf(rec.signer_id));
 rec.student_name=s?s.full_name:'';rec.class_name=s?clsName(s.class_id):'';
 const title=fill(rec.title||ty.t,c);let code,tries=0;
 for(;;){code=genCode();const h=render(rec,code,false);
  try{await BOOT.rpc('doc_register',{p_school:SID,p_code:code,p_type:rec.type,p_title:title,p_student:rec.student_name,p_ref:rec.id});rec.html=h;break}
  catch(e){if(++tries<4&&/duplicate|unique/i.test(String(e&&e.message)))continue;throw e}}
 Object.assign(rec,{code,status:'issued',issued_at:now_(),issued_by:ME,title_final:title});
 if(rec.request_id){const q=arr('doc_requests').find(x=>x.id===rec.request_id);if(q){q.status='done';q.doc_id=rec.id;q.done_at=now_()}}
 save();
 if(rec.student_id&&rec.share!==false){tellFam(rec.student_id,'New document: '+title,'Open "My documents" to view or print it.','#/mydocs');if(rec.request_id)tellFam(rec.student_id,'Your document is ready',title,'#/mydocs')}}
ACT.dcrevoke=d=>{if(PORTAL!=='school_admin')throw new Error('Only the school admin can cancel a document.');const r=arr('doc_issued').find(x=>x.id===d.id);if(!r)return;
 formModal('Cancel document · '+(r.title_final||r.title),html`<p class="muted">The verification page will show this document as <b>cancelled</b>. This cannot be undone.</p>${field('note','Reason (kept in the history)',{required:1,full:1})}`,'Cancel this document',async v=>{
  await BOOT.rpc('doc_revoke',{p_school:SID,p_code:r.code});Object.assign(r,{status:'revoked',revoked_at:now_(),revoked_by:ME,revoke_note:v.note});save();closeModal(true);toast('Document cancelled.');refresh()})};

/* ---------------- viewing ---------------- */
const htmlOf=r=>{if(r.html){let h=r.html;if(r.status==='revoked')h=h.replace(/(<div class="od[^>]*>)/,'$1<div class="dcBan">'+esc(w('cancelled',r.lang))+'</div>');return h}return render(r,null,true)};
ACT.dcview=d=>{const r=arr('doc_issued').find(x=>x.id===d.id);if(!r)return;A.preview((r.title_final||r.title||'Document')+(r.student_name?' · '+r.student_name:''),htmlOf(r))};

/* ---------------- the editor ---------------- */
const EXTRA={purpose:['purpose','Purpose (why it is needed)'],dest:['dest','Institution / where it will be sent (optional)']};
const sgOpts=()=>signers().map(x=>[x.id,(x.name||'—')+' · '+(x.title||'')]);
function editor(o){
 const rec=o.id?arr('doc_issued').find(x=>x.id===o.id):null,ty=TY(rec?rec.type:o.type);if(!ty)return;
 const lg0=(rec&&rec.lang)||o.lang||SL(),tp=tpl(ty,lg0),v=rec||{type:ty.k,lang:lg0,student_id:o.student_id||'',title:tp.title,body:tp.body,signer_id:tp.signer||'head',share:tp.share,fields:{purpose:o.purpose||'',dest:o.dest||'',detail:''},request_id:o.request_id||''};
 const f=v.fields||{},isTr=ty.kind==='tr',flds=ty.fld||(ty.nostudent||isTr?[]:['purpose','dest']);
 const sOpts=[['','— choose a student —'],...studs().map(s=>[s.id,s.full_name+' ('+s.admission_no+')'])];
 const canIssue=CAN_ISSUE(ty),review=rec&&rec.status==='pending';
 const form=html`<form id="dcf" novalidate><input type="hidden" name="rid" value="${v.id||''}"><input type="hidden" name="req" value="${v.request_id||''}"><div class="grid2">
  ${ty.nostudent?'':field('student_id','Student',{options:sOpts,value:v.student_id,required:1,full:1})}
  ${isTr?'':field('lang','Language of the document',{options:LGS,value:v.lang||lg0,full:1})}
  ${isTr?'':field('title','Title',{value:v.title,required:1,full:1})}
  ${flds.includes('purpose')?field('purpose',EXTRA.purpose[1],{value:f.purpose||'',full:1,ph:ty.k==='parent_meeting'?'e.g. to discuss progress':''}):''}
  ${flds.includes('dest')?field('dest',EXTRA.dest[1],{value:f.dest||'',full:1}):''}
  ${ty.dl||flds.includes('detail')?field('detail',ty.dl||'Details',{area:1,rows:3,value:f.detail||'',full:1,required:ty.dreq?1:0}):''}
  ${isTr?html`<div class="fld full"><div class="hint">The transcript is built from the student’s released results. You can check it in the preview.</div></div>`:field('body','Wording (you can edit it — {words in brackets} are filled in automatically)',{area:1,rows:11,value:v.body,full:1})}
  ${field('signer_id','Signed by',{options:sgOpts(),value:v.signer_id,full:1})}
  ${ty.nostudent?'':html`<div class="fld full"><label><input type="checkbox" name="share" ${v.share!==false?'checked':''}> Show this document in the student’s / parent’s portal after it is issued</label></div>`}
  </div>
  ${isTr||ty.blank?'':html`<p class="muted" style="font-size:12px">Words you can use: {student} {class} {student_id} {gov_id} {reg_no} {school} {date} {year} {dob} {guardian} {purpose} {dest} {detail} {attendance} {conduct} {balance} {currency} {language} {address} {phone} {email} {principal}</p>`}
  ${rec&&rec.review_note&&rec.status==='draft'?html`<div class="hint">Returned: ${rec.review_note}</div>`:''}
  <div id="dcpv" style="margin-top:12px"></div>
  <div class="fa" style="flex-wrap:wrap"><button type="button" class="btn" data-close>Close</button><button type="button" class="btn" data-act="dcprev">👁 Preview</button>
   ${review&&canIssue?html`<button type="button" class="btn danger" data-act="dcreturn">Send back</button>`:''}
   <button type="button" class="btn" data-act="dcdraft">💾 Save draft</button>
   ${canIssue?html`<button type="button" class="btn pri" data-act="dcissue">✔ Issue document</button>`:html`<button type="button" class="btn pri" data-act="dcsend">📨 Send for approval</button>`}</div></form>`;
 const m=modal((rec?'Edit · ':'New · ')+tname(ty),form,{wide:1,bind:mm=>{const fm=$('#dcf',mm);fm.addEventListener('submit',e=>e.preventDefault());const lq=fm.elements.lang;if(lq)lq.dataset.prev=lq.value;fm.addEventListener('input',()=>dirty=true)}});
 m.dataset.ty=ty.k;return m}
function readEd(){const f=$('#dcf');if(!f)return null;const ty=TY($('.modal').dataset.ty),d=readForm(f);
 if(!valid(f))return null;if(!ty.nostudent&&!d.student_id){toast('Choose a student.',1);return null}
 const rid=d.rid||'';return{ty,d,rid,fields:{purpose:d.purpose||'',dest:d.dest||'',detail:d.detail||''},rec:{type:ty.k,lang:d.lang||SL(),student_id:d.student_id||'',title:d.title||ty.t,body:d.body!=null?d.body:'',signer_id:d.signer_id||'head',share:ty.nostudent?false:!!d.share}}}
function persist(e,status){
 let r=e.rid?arr('doc_issued').find(x=>x.id===e.rid):null;
 if(!r){r={id:uid(),school_id:SID,created_by:ME,created_at:now_(),request_id:e.d.req||''};arr('doc_issued').push(r)}
 Object.assign(r,e.rec,{fields:e.fields,status,updated_at:now_()});
 const s=r.student_id?studOf(r.student_id):null;r.student_name=s?s.full_name:r.student_name||'';return r}
ACT.dcnew=d=>{gate();editor({type:d.id})};
ACT.dcopen=d=>{gate();editor({id:d.id})};
ACT.dcprev=()=>{const e=readEd();if(!e)return;const h=render({...e.rec,fields:e.fields},null,true);$('#dcpv').innerHTML='<div style="overflow:auto;border:1px solid var(--line,#ddd);border-radius:8px;padding:6px;background:#eef1f4">'+h+'</div>';$('#dcpv').scrollIntoView({behavior:'smooth',block:'nearest'})};
ACT.dcdraft=()=>{gate();const e=readEd();if(!e)return;persist(e,e.rid&&(arr('doc_issued').find(x=>x.id===e.rid)||{}).status==='pending'?'pending':'draft');save();dirty=false;closeModal(true);toast('Saved.');refresh()};
ACT.dcsend=()=>{gate();const e=readEd();if(!e)return;const r=persist(e,'pending');save();tellAdm('Document waiting for approval',tname(e.ty)+' · '+stN(r.student_id),'#/doccenter?tab=pending');dirty=false;closeModal(true);toast('Sent to the school admin for approval.');refresh()};
ACT.dcissue=async()=>{gate();const e=readEd();if(!e)return;const b=$('[data-act=dcissue]');if(b)b.disabled=true;let r;try{r=persist(e,'draft');await issueRec(r);dirty=false;closeModal(true);toast('Document issued. Code '+r.code);refresh();ACT.dcview({id:r.id})}catch(x){if(r&&!r.code&&!e.rid)D.doc_issued=D.doc_issued.filter(y=>y!==r);throw x}finally{if(b)b.disabled=false}};
ACT.dcreturn=()=>{gate();const e=readEd();if(!e||!e.rid)return;const r=arr('doc_issued').find(x=>x.id===e.rid);if(!r)return;
 const n=prompt('Tell the writer what to change:');if(n===null)return;persist(e,'draft');r.review_note=n;save();dirty=false;closeModal(true);toast('Sent back.');refresh()};
ACT.dcdel=d=>{gate();const r=arr('doc_issued').find(x=>x.id===d.id);if(!r||r.code)return;if(!confirm('Delete this draft?'))return;D.doc_issued=D.doc_issued.filter(x=>x.id!==d.id);save();refresh()};

/* ---------------- requests (admin side) ---------------- */
ACT.dcfromreq=d=>{gate();const q=arr('doc_requests').find(x=>x.id===d.id);if(!q)return;editor({type:TY(q.type)?q.type:'custom',student_id:q.student_id,purpose:q.purpose,dest:q.dest,request_id:q.id})};
ACT.dcrejreq=d=>{gate();const q=arr('doc_requests').find(x=>x.id===d.id);if(!q)return;
 formModal('Decline request',html`<p class="muted">${stN(q.student_id)} · ${(TY(q.type)?tname(TY(q.type)):q.type)}</p>${field('note','Reason shown to the family',{required:1,full:1})}`,'Decline',async v=>{Object.assign(q,{status:'rejected',note:v.note,done_at:now_()});save();tellFam(q.student_id,'Document request not accepted',v.note,'#/mydocs');closeModal(true);refresh()})};

/* ---------------- templates + signatures ---------------- */
ACT.dctpl=d=>{gate();const [k,lg]=String(d.id).split('|'),ty=TY(k);if(!ty||ty.blank||ty.kind==='tr'||!lg)return;const tp=tpl(ty,lg),lname=(LGS.find(x=>x[0]===lg)||[])[1];
 formModal('Template · '+tname(ty)+' · '+lname,html`<div class="grid2">${field('title','Title',{value:tp.title,required:1,full:1})}${field('body','Wording',{area:1,rows:12,value:tp.body,full:1})}${field('signer','Usually signed by',{options:sgOpts(),value:tp.signer||'head',full:1})}<div class="fld full"><label><input type="checkbox" name="share" ${tp.share?'checked':''}> Show in the student’s / parent’s portal by default</label></div></div><p class="muted" style="font-size:12px">Words in {brackets} are filled in from the student’s record when the document is made. Past documents do not change.</p>`,'Save template',async v=>{
  const a=arr('doc_templates'),id=k+'|'+lg,o=a.find(x=>x.id===id)||(a.push({id,school_id:SID}),a[a.length-1]);Object.assign(o,{title:v.title,body:v.body,signer:v.signer,share:!!v.share});save();closeModal(true);toast('Template saved.');refresh()},{wide:1})};
ACT.dctplreset=d=>{gate();if(!confirm('Go back to the standard wording?'))return;D.doc_templates=arr('doc_templates').filter(x=>x.id!==d.id);save();refresh()};
/* image helpers: remove the white paper from a photo of a signature / stamp, trim, and export a small PNG */
function trimC(c){const x=c.getContext('2d'),W=c.width,H=c.height,p=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(p[(y*W+i)*4+3]>12){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return null;const pad=4,w_=x1-x0+1+pad*2,h_=y1-y0+1+pad*2,o=document.createElement('canvas');o.width=w_;o.height=h_;o.getContext('2d').drawImage(c,x0-pad,y0-pad,w_,h_,0,0,w_,h_);return o.toDataURL('image/png')}
function clean(im,th,mode){const sc=Math.min(1,700/im.width,320/im.height),W=Math.max(1,Math.round(im.width*sc)),H=Math.max(1,Math.round(im.height*sc)),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);
 const d=x.getImageData(0,0,W,H),p=d.data;
 for(let i=0;i<p.length;i+=4){if(mode==='ink'){const l=.299*p[i]+.587*p[i+1]+.114*p[i+2],a=l>=th?0:l>th-55?Math.round(255*(th-l)/55):255;p[i]=Math.min(p[i],25);p[i+1]=Math.min(p[i+1],25);p[i+2]=Math.min(p[i+2],70);p[i+3]=Math.min(p[i+3],a)}
  else{const m=Math.min(p[i],p[i+1],p[i+2]),a=m>=th?0:m>th-45?Math.round(255*(th-m)/45):255;p[i+3]=Math.min(p[i+3],a)}}
 x.putImageData(d,0,0);return trimC(c)}
const readImg=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)});
let SGV='',SGIMG=null;
ACT.dcsigner=d=>{gate();const id=d.id||'',cur=(DOCS().signers||[]).find(x=>x.id===id)||{};SGV=cur.sig||'';SGIMG=null;
 const pv=()=>{const e=$('#sgpv');if(e)e.innerHTML=SGV?'<img src="'+esc(SGV)+'" style="max-height:70px;max-width:100%">':'<span class="muted">No signature yet</span>'};
 modal(id?'Edit signer':'Add signer',html`<form id="sgf" novalidate><div class="grid2">${field('name','Full name',{value:cur.name||'',required:1})}${field('title','Title (e.g. Principal, Registrar)',{value:cur.title||'',required:1})}</div>
  <div class="fld full"><label>Signature</label><div class="tabs" style="margin:6px 0"><a data-sgm="draw" class="on">✍ Draw</a><a data-sgm="photo">📷 Upload photo</a><a data-sgm="type">Aa Type</a></div>
  <div id="sg-draw"><canvas id="sgc" width="700" height="220" style="width:100%;max-width:520px;border:1px dashed #94a3b8;border-radius:8px;background:#fff;touch-action:none"></canvas><div><button type="button" class="btn sm" id="sgclr">Clear</button> <button type="button" class="btn sm pri" id="sguse">Use this drawing</button></div></div>
  <div id="sg-photo" hidden><input type="file" accept="image/*" id="sgfile"><div class="muted" style="font-size:12px;margin-top:6px">Sign on plain white paper and take a clear photo. The paper is removed automatically.</div><label style="font-size:13px">Remove more / less background <input type="range" id="sgth" min="100" max="245" value="175"></label></div>
  <div id="sg-type" hidden><input id="sgtx" placeholder="Type the name" value="${esc(cur.name||'')}" style="width:100%;max-width:340px"> <select id="sgfont"><option value="cursive">Handwriting 1</option><option value="'Segoe Script','Bradley Hand','Comic Sans MS',cursive">Handwriting 2</option><option value="italic Georgia,serif">Elegant</option></select></div>
  <div style="margin-top:10px;padding:8px;background:#fff;border:1px solid #ddd;border-radius:8px;min-height:54px" id="sgpv"></div></div>
  <div class="fa"><button type="button" class="btn" data-close>Cancel</button><button type="button" class="btn pri" data-act="dcsgsave" data-id="${id}">Save signer</button></div></form>`,{wide:1,bind:m=>{
  pv();const cv=$('#sgc',m),x=cv.getContext('2d');x.lineWidth=4;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#0b1a4a';let dr=false,lx=0,ly=0;
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{dr=true;[lx,ly]=pos(e);cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(lx,ly);x.lineTo(lx+.1,ly+.1);x.stroke()};
  cv.onpointermove=e=>{if(!dr)return;const[px,py]=pos(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(px,py);x.stroke();lx=px;ly=py};cv.onpointerup=cv.onpointercancel=()=>{dr=false};
  $('#sgclr',m).onclick=()=>{x.clearRect(0,0,cv.width,cv.height);SGV='';pv()};
  $('#sguse',m).onclick=()=>{const u=trimC(cv);if(!u)return toast('Draw your signature first.',1);SGV=u;pv()};
  $$('[data-sgm]',m).forEach(a=>a.onclick=()=>{$$('[data-sgm]',m).forEach(b=>b.classList.toggle('on',b===a));['draw','photo','type'].forEach(k=>{$('#sg-'+k,m).hidden=k!==a.dataset.sgm});if(a.dataset.sgm==='type')typeIt()});
  const redo=()=>{if(SGIMG){SGV=clean(SGIMG,+$('#sgth',m).value,'ink')||'';pv()}};
  $('#sgfile',m).onchange=async e=>{const f=e.target.files[0];if(!f)return;try{SGIMG=await readImg(f);redo()}catch(x){toast('This image could not be read.',1)}};$('#sgth',m).oninput=redo;
  const typeIt=()=>{const t_=$('#sgtx',m).value.trim();if(!t_)return;const c=document.createElement('canvas'),g=c.getContext('2d'),fam=$('#sgfont',m).value;g.font='70px '+fam;c.width=Math.ceil(g.measureText(t_).width)+30;c.height=120;const g2=c.getContext('2d');g2.font='70px '+fam;g2.fillStyle='#0b1a4a';g2.textBaseline='middle';g2.fillText(t_,15,62);SGV=trimC(c)||'';pv()};
  $('#sgtx',m).oninput=typeIt;$('#sgfont',m).onchange=typeIt}})};
ACT.dcsgsave=d=>{gate();const f=$('#sgf');if(!valid(f))return;if(!SGV)return toast('Add the signature first (draw, photo or type).',1);const v=readForm(f),L_=DOCS().signers=DOCS().signers||[];
 if(d.id){const o=L_.find(x=>x.id===d.id);if(o)Object.assign(o,{name:v.name,title:v.title,sig:SGV})}else L_.push({id:uid(),name:v.name,title:v.title,sig:SGV});save();dirty=false;closeModal(true);toast('Saved.');refresh()};
ACT.dcsgdel=d=>{gate();if(!confirm('Remove this signer?'))return;DOCS().signers=(DOCS().signers||[]).filter(x=>x.id!==d.id);save();refresh()};
ACT.dcstampdel=()=>{gate();DOCS().stamp='';save();refresh()};
document.addEventListener('change',async e=>{const t=e.target;if(!t||!t.matches)return;
 if(t.matches('[data-dcstamp]')&&t.files[0]){try{const u=clean(await readImg(t.files[0]),+(($('#stth')||{}).value||225),'keep');if(!u)return toast('No stamp found in this image.',1);DOCS().stamp=u;save();toast('Stamp saved.');refresh()}catch(x){toast('This image could not be read.',1)}}
 if(t.matches('#dcf [name=lang]')){const f=t.form,ty=TY($('.modal').dataset.ty),prev=t.dataset.prev||SL(),tb=f.elements.body,tt=f.elements.title;if(ty&&tb&&tt){const old=tpl(ty,prev);if((tb.value!==old.body||tt.value!==old.title)&&!confirm('Replace the wording with the '+(LGS.find(x=>x[0]===t.value)||[])[1]+' version? Your changes to the wording will be lost.')){t.value=prev;return}const nw=tpl(ty,t.value);tb.value=nw.body;tt.value=nw.title}t.dataset.prev=t.value;return}
 if(t.matches('[data-dcflt]')){const q=new URLSearchParams((location.hash.split('?')[1]||''));q.set(t.dataset.dcflt,t.value);q.set('tab','history');location.hash='#/doccenter?'+q.toString()}});

/* ---------------- pages ---------------- */
const pill=(r)=>stChip(r.status==='revoked'?'cancelled':r.status==='issued'?'active':r.status);
const lbl=r=>{const t=TY(r.type);return r.title_final||r.title||(t?tname(t):r.type)};
const histRows=(rows,adm)=>tbl(['Date','Document','Student','Code','Status','By','Actions'],rows.map(r=>[fmtD((r.issued_at||r.created_at||'').slice(0,10)),html`<b>${lbl(r)}</b>${r.share===false?html` <small class="muted">(private)</small>`:''}${r.status==='revoked'&&r.revoke_note?html`<br><small class="muted">${r.revoke_note}</small>`:''}${r.review_note&&r.status==='draft'?html`<br><small class="muted">Returned: ${r.review_note}</small>`:''}`,r.student_name||'—',r.code||'—',pill(r),r.created_by===ME?'me':nameOfUser(r.created_by),
  raw('<button class="btn sm" data-act="dcview" data-id="'+esc(r.id)+'">View / Print</button>'+(adm&&r.status==='issued'?' <button class="btn sm danger" data-act="dcrevoke" data-id="'+esc(r.id)+'">Cancel</button>':'')+(!r.code&&(PORTAL!=='school_owner')?' <button class="btn sm" data-act="dcopen" data-id="'+esc(r.id)+'">Edit</button> <button class="btn sm danger" data-act="dcdel" data-id="'+esc(r.id)+'">Delete</button>':''))]),'No documents yet.');
const TAB={
 new:()=>{const mine=TYPES.filter(t=>t.who.includes(ROLE));return html`${GROUPS.map(g=>{const L_=mine.filter(t=>t.g===g[0]);return L_.length?html`<section class="card"><div class="sh"><h2>${g[1+LN()]||g[1]}</h2></div>${L_.map(t=>html`<div class="row"><span><b>${tname(t)}</b>${tpl(t,SL()).edited?html` <small class="muted">· your wording</small>`:''}</span>${wbtn('＋ Create','dcnew',t.k,'sm pri')}</div>`)}</section>`:''})}${PORTAL==='teacher'?html`<p class="muted">Your documents are checked and signed by the school admin before the family can see them.</p>`:''}`},
 pending:()=>{const L_=arr('doc_issued').filter(x=>x.status==='pending').sort(byNew);return html`<section class="card"><div class="sh"><h2>Waiting for approval</h2></div>${tbl(['Written','Document','Student','By','Actions'],L_.map(r=>[fmtD((r.updated_at||r.created_at||'').slice(0,10)),html`<b>${lbl(r)}</b>`,r.student_name||'—',nameOfUser(r.created_by),wbtn('Review & issue','dcopen',r.id,'sm pri')]),'Nothing is waiting.')}</section>`},
 requests:()=>{const all=arr('doc_requests').sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));const open=all.filter(x=>x.status==='pending'),done=all.filter(x=>x.status!=='pending').slice(0,25);
  const row=q=>[fmtD(String(q.created_at||'').slice(0,10)),html`<b>${stN(q.student_id)}</b>`,TY(q.type)?tname(TY(q.type)):q.type,html`${q.purpose||'—'}${q.dest?html`<br><small class="muted">→ ${q.dest}</small>`:''}`,q.status==='pending'?html`${wbtn('Create document','dcfromreq',q.id,'sm pri')} ${wbtn('Decline','dcrejreq',q.id,'sm danger')}`:html`${stChip(q.status==='done'?'active':q.status)}${q.note?html`<br><small class="muted">${q.note}</small>`:''}`];
  return html`<section class="card"><div class="sh"><h2>Requests from students and parents</h2></div>${tbl(['Date','Student','Document','Purpose','Actions'],open.map(row),'No requests waiting.')}</section>${done.length?html`<section class="card"><div class="sh"><h2>Answered</h2></div>${tbl(['Date','Student','Document','Purpose','Result'],done.map(row),'')}</section>`:''}`},
 history:q=>{let L_=arr('doc_issued').filter(x=>x.status!=='pending'&&(PORTAL!=='school_owner'||x.code)).sort(byNew);if(q.status)L_=L_.filter(x=>x.status===q.status);if(q.type)L_=L_.filter(x=>x.type===q.type);if(q.s){const k=q.s.toLowerCase();L_=L_.filter(x=>((x.student_name||'')+(x.code||'')+lbl(x)).toLowerCase().includes(k))}
  return html`<section class="card"><div class="sh"><h2>All documents</h2></div><div class="grid2" style="margin-bottom:8px"><div class="fld"><label>Status</label><select data-dcflt="status"><option value="">All</option>${[['issued','Valid'],['revoked','Cancelled'],['draft','Drafts']].map(x=>html`<option value="${x[0]}" ${q.status===x[0]?'selected':''}>${x[1]}</option>`)}</select></div><div class="fld"><label>Type</label><select data-dcflt="type"><option value="">All</option>${TYPES.map(t=>html`<option value="${t.k}" ${q.type===t.k?'selected':''}>${tname(t)}</option>`)}</select></div><div class="fld full"><label>Search (student name, code)</label><input data-dcflt="s" value="${q.s||''}" placeholder="Type and press Enter"></div></div>${histRows(L_,PORTAL==='school_admin')}</section>`},
 mine:()=>html`<section class="card"><div class="sh"><h2>My documents</h2></div>${histRows(arr('doc_issued').filter(x=>x.created_by===ME).sort(byNew),false)}</section>`,
 templates:()=>html`<section class="card"><div class="sh"><h2>Templates</h2></div><p class="muted">Change the wording of any document once per language, and every new document uses it. Documents already issued do not change.</p>${tbl(['Document','English','Soomaali','العربية'],TYPES.filter(t=>!t.blank&&t.kind!=='tr').map(t=>[html`<b>${tname(t)}</b>`,...LGS.map(l=>html`${wbtn(tplRec(t.k,l[0])?'Edit ✎':'Edit','dctpl',t.k+'|'+l[0],'sm')}${tplRec(t.k,l[0])?html` ${wbtn('Reset','dctplreset',t.k+'|'+l[0],'sm danger')}`:''}`)]),'')}</section>`,
 signers:()=>{const st=DOCS().stamp;return html`<section class="card"><div class="sh"><h2>Signatures</h2>${wbtn('＋ Add signer','dcsigner','','pri')}</div><p class="muted">The head of school comes from <b>Settings → Branding</b>. Add more people (registrar, accountant…) and choose who signs each document. A signature appears only on documents that are issued.</p>${tbl(['Name','Title','Signature','Actions'],signers().map(x=>[html`<b>${x.name||'—'}</b>`,x.title,x.sig?raw('<img src="'+esc(x.sig)+'" style="max-height:40px;background:#fff;border:1px solid #eee;border-radius:4px">'):'—',x.id==='head'?html`<a class="btn sm" href="#/settings?tab=brand">Change in Settings</a>`:html`${wbtn('Edit','dcsigner',x.id,'sm')} ${wbtn('Remove','dcsgdel',x.id,'sm danger')}`]),'')}</section>
  <section class="card"><div class="sh"><h2>School stamp</h2></div>${st?raw('<img src="'+esc(st)+'" style="max-height:110px;background:#fff;border:1px solid #eee;border-radius:8px;padding:4px"><br>'):html`<p class="muted">No stamp yet.</p>`}<div class="fld full"><label>Upload a photo of your stamp (on white paper)</label><input type="file" accept="image/*" data-dcstamp><label style="font-size:13px;display:block">Background removal <input type="range" id="stth" min="150" max="250" value="225"></label></div>${st?wbtn('Remove stamp','dcstampdel','','sm danger'):''}</section>`}
};
const TABS={
 school_admin:[['new','Create'],['pending','Waiting for approval',()=>arr('doc_issued').filter(x=>x.status==='pending').length||''],['requests','Requests',()=>arr('doc_requests').filter(x=>x.status==='pending').length||''],['history','History'],['templates','Templates'],['signers','Signatures & stamp']],
 teacher:[['new','Write a letter'],['mine','My documents']],
 accountant:[['new','Create'],['mine','My documents']],
 school_owner:[['history','Documents']]};
if(TABS[PORTAL]){
 PAGES.doccenter=(p,q)=>{const tabs=TABS[PORTAL],tab=tabs.some(x=>x[0]===q.tab)?q.tab:tabs[0][0];
  return html`${head('Documents Center','Certificates, letters and official documents — each one has a verification code and QR.')}<div class="tabs">${tabs.map(x=>html`<a class="${tab===x[0]?'on':''}" href="#/doccenter?tab=${x[0]}">${x[1]}${x[2]&&x[2]()?html` <b>(${x[2]()})</b>`:''}</a>`)}</div>${TAB[tab](q)}`};
 OSKIT.page('doccenter',{read:PORTAL==='school_admin'?['admin','owner']:[ROLE],write:PORTAL==='school_owner'?[]:PORTAL==='school_admin'?['admin','owner']:[ROLE],label:['Documents Center','Xarunta Waraaqaha','مركز الوثائق'],nav:[PORTAL==='accountant'?'money':PORTAL==='school_owner'?'insights':'academics','🗂']});
 OSKIT.allow('dcview','dcprev');
}
/* student + parent: their documents and a request button */
const kidId=()=>{let k=null;try{k=sessionStorage.getItem('gesomp_kid')}catch(e){}const l=D.students||[];return(l.find(x=>x.id===k)||l[0]||{}).id};
const REQ=['transcript','enrollment_verification','cert_attendance','cert_conduct','cert_completion','recommendation_letter','character_reference','moi_letter','english_letter','transfer_certificate','fee_clearance','custom'];
if(OWN){
 PAGES.mydocs=()=>{const k=kidId(),s=(D.students||[]).find(x=>x.id===k);if(!s)return html`${head('My documents','')}<div class="empty big"><b>No student linked yet.</b></div>`;
  const docs=arr('doc_issued').filter(x=>x.student_id===k).sort(byNew),reqs=arr('doc_requests').filter(x=>x.student_id===k).sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
  return html`${head('My documents',s.full_name,raw('<button class="btn pri" data-act="dcrequest">＋ Request a document</button>'))}
  <section class="card"><div class="sh"><h2>Issued by the school</h2></div>${tbl(['Date','Document','Code','Status',''],docs.map(r=>[fmtD(String(r.issued_at||'').slice(0,10)),html`<b>${lbl(r)}</b>`,r.code,r.status==='revoked'?chip('cancelled','bad'):chip('valid','ok'),raw('<button class="btn sm" data-act="dcview" data-id="'+esc(r.id)+'">View / Print</button>')]),'No documents yet. Use “Request a document” if you need one.')}</section>
  ${reqs.length?html`<section class="card"><div class="sh"><h2>My requests</h2></div>${tbl(['Date','Document','Purpose','Answer'],reqs.map(q=>[fmtD(String(q.created_at||'').slice(0,10)),TY(q.type)?tname(TY(q.type)):q.type,q.purpose||'—',q.status==='pending'?chip('waiting','warn'):q.status==='done'?chip('ready — see above','ok'):html`${chip('not accepted','bad')} ${q.note||''}`]),'')}</section>`:''}`};
 OSKIT.page('mydocs',{read:[ROLE],write:[ROLE],label:['My documents','Waraaqahayga','وثائقي'],nav:['academics','🗂']});
 ACT.dcrequest=()=>{const k=kidId();if(!k)return toast('No student linked yet.',1);
  formModal('Request a document',html`<div class="grid2">${field('type','Which document?',{options:REQ.map(x=>[x,tname(TY(x))]),value:'enrollment_verification',full:1})}${field('purpose','What is it for?',{required:1,min:3,full:1,ph:'e.g. application to a university'})}${field('dest','Where will it be sent? (optional)',{full:1,ph:'e.g. name of the university'})}</div><p class="muted" style="font-size:12px">The school will check your request. You will get a notification when it is ready.</p>`,'Send request',async v=>{
   await BOOT.rpc('doc_request_submit',{p_school:SID,p_student:k,p_type:v.type,p_purpose:v.purpose,p_dest:v.dest||''});await reloadAll();closeModal(true);toast('Request sent.');refresh()})};
 OSKIT.allow('dcview','dcrequest');
}
})();
/* ===== DOCCENTER:END ===== */
