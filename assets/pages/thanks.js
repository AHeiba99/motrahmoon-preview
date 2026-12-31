Site.page("Thanks", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Donate"],"self":["Thanks"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[3,[2,["receipt"],[[1,"p",{"style":"margin: 0 0 14px; font-size: 20px; color: #FFC867; overflow-wrap: anywhere"},null,null,[[0,[["receipt"]]]]]]],3,[1,"p",0,0,0,[1,[1,"a",0,{"href":[["receiptLink"]]},0,[1]]]],1]],3]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[7,[1,"p",0,0,0,[1,[1,"a",0,{"href":[["askLink"]]},0,[1]]]],1]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[1,[1,"label",0,0,0,[1,[1,"select",0,{"value":[["project"]]},{"change":["onProject"]},[[3,["projects"],"p",[[1,"option",{},{"value":[["p","label"]]},null,[[0,[["p","label"]]]]]]]]]]],1,[1,"label",0,0,0,[1,[1,"input",0,{"value":[["name"]]},{"input":["onName"]},[]]]],1]],3,[1,"p",0,0,0,[[0,[["text"]]]]],1,[1,"div",0,0,0,[1,[1,"a",0,{"href":[["shareLink"]]},0,[1]],1,[1,"button",0,0,{"click":["copy"]},[[0,[["copyLabel"]]]]],1]],1,[1,"p",0,0,0,[[0,[["copyNote"]]]]],1]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[2,["hasPhoto"],[[1,"img",{"loading":"lazy","decoding":"async","style":"display: block; width: 100%; height: 240px; object-fit: cover"},{"src":[["photo"]],"alt":[["photoAlt"]]},null,[]]]],1,[2,["noPhoto"],[[1,"div",{"style":"height: 240px; background: #003B33; display: flex; align-items: center; justify-content: center"},null,null,[[1,"img",{"loading":"lazy","decoding":"async","width":"398","height":"266","alt":"","style":"width: 150px; height: 104px; object-fit: contain","src":"assets/img/logo-dove.webp?v=2aa1498b7ea5d1a8"},null,null,[]]]]]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[[0,[["project"]]]]],1,[1,"div",0,0,0,[1,[1,"bdi",0,0,0,[[0,[["shown"]]]]]]],3]],1]],1]],1,[1,"div",0,0,0,[[1,"button",0,0,{"click":["saveCard"]},[[0,[["cardLabel"]]]]],[1,"p",0,0,0,[[0,[["cardNote"]]]]]]],1]],1]],1]],3]],1,[4,"Footer",{"self":["Thanks"]}],1]]], function (DCLogic) {
const PROJECTS = [
['وصلة مياه', 'شاركتُ في توصيل المياه إلى بيت', 'tap.webp?v=fc89134feb4a63c7', 'متطوع يملأ وعاءً من صنبور جديد'],
['بئر مياه', 'شاركتُ في حفر بئر مياه', 'hero-well.webp?v=5c35d0414a3cfefc', 'طلمبة بئر مياه'],
['سقف لبيت', 'شاركتُ في بناء سقف لبيت أسرة', 'roof.webp?v=be7155939578b33f', 'العمل في سقف خشبي لبيت'],
['شنطة غذائية', 'شاركتُ في شنطة غذائية لأسرة', 'food.webp?v=7ea5a9add5f5d475', 'محتويات شنطة غذائية'],
['دفء الشتاء', 'شاركتُ في حملة دفء الشتاء', 'blankets.webp?v=e9d5feaabc2cf859', 'بطاطين معبأة للتوزيع'],
['بناء مسجد', 'شاركتُ في بناء مسجد', 'mosque.webp?v=0973276920f3c314', 'صب الخرسانة في مسجد'],
['دار تحفيظ', 'شاركتُ في تجهيز دار تحفيظ للقرآن', 'benches.webp?v=5b70483256e61c15', 'مقاعد خشبية لدار تحفيظ'],
['إطعام في غزة', 'شاركتُ في إطعام أهلنا في غزة', 'rice.webp?v=511da1f600896263', 'قدر أرز كبيرة أثناء التجهيز'],
['تجهيز عروسة', 'شاركتُ في تجهيز عروسة', '', ''],
['أجهزة طبية', 'شاركتُ في توفير أجهزة طبية للمرضى', 'nebulizers.webp?v=00960f2dce054752', 'جهازا تنفس على سترة متراحمون'],
['عملية جراحية', 'شاركتُ في تكلفة عملية جراحية', '', ''],
['حملة المدارس', 'شاركتُ في حملة المدارس', 'school-bags.webp?v=144aec15ba9e6e97', 'حقائب مدرسية على رفوف'],
['زكاة المال', 'أخرجتُ زكاة مالي', '', ''],
['حيث الحاجة أكبر', 'شاركتُ في المشاريع الأشد حاجة الآن', 'water-connection.webp?v=1b48f2a086441676', 'متطوعان يعملان في ماسورة مياه']
];
class Component extends DCLogic {
constructor(props) {
super(props);
const choice = DCLogic.take('receipt');
const start = PROJECTS.some((p) => p[0] === choice.project) ? choice.project : 'حيث الحاجة أكبر';
const amount = DCLogic.carried(choice);
const method = ['تحويل بنكي', 'إنستا باي', 'فودافون كاش'].includes(choice.method) ? choice.method : '';
this.receipt = amount ? amount.toLocaleString('en-US') + ' ج.م · ' + start + (method ? ' · ' + method : '') : '';
const occasion = choice.gift && DCLogic.occasions.includes(choice.occasion) ? choice.occasion : '';
this.selection = { gift: !!occasion, occasion, project: start, amount: amount ? String(amount) : '', calculated: typeof amount === 'bigint', method,
zakat: choice.zakat === true, monthly: choice.monthly === true };
const eligible = ['زكاة المال', 'وصلة مياه', 'بئر مياه', 'سقف لبيت', 'شنطة غذائية', 'أجهزة طبية', 'عملية جراحية'].includes(start);
this.intent = (choice.zakat === true ? (eligible ? '\nهذا المبلغ زكاة مال.' : '\nزكاة، نتفق معك أين تذهب') : '') + (choice.monthly === true ? '\nوأنوي التبرع كل شهر إن شاء الله.' : '');
if (occasion) this.intent += occasion === 'صدقة عن متوفى' ? '\nصدقة عن روح (سأرسل الاسم).' : '\nإهداء (' + occasion + ') إلى (سأرسل الاسم).';
this.state = { project: start, name: '', copied: '', card: '' };
}
choice() {
const s = this.selection;
return !this.receipt ? '' : '#' + DCLogic.give(s.project, s.amount, s).split('#')[1];
}
componentDidMount() {
DCLogic.remember('receipt', this.selection);
}
renderVals() {
const s = this.state;
const p = PROJECTS.find((x) => x[0] === s.project) || PROJECTS[0];
const name = DCLogic.person(s.name);
const wa = (t) => 'https://wa.me/201050929665?text=' + DCLogic.encode(t);
const text = p[1] + ' مع جمعية متراحمون الخيرية.\nإن أحببت أن تشارك، فهذه صفحتهم على فيسبوك:\nhttps://www.facebook.com/100095272241474' + (name ? '\n' + name : '');
return {
projects: PROJECTS.map((x) => ({ label: x[0] })),
project: p[0], name: s.name, shown: name || 'فاعل خير',
onProject: (e) => this.setState({ project: e.target.value, copied: '', card: '' }),
onName: (e) => this.setState({ name: e.target.value, copied: '', card: '' }),
hasPhoto: !!p[2], noPhoto: !p[2], photo: 'assets/img/' + (p[2] || 'logo-dove.webp?v=2aa1498b7ea5d1a8'), photoAlt: p[3],
text: text,
shareLink: 'https://wa.me/?text=' + DCLogic.encode(text),
copyLabel: s.copied === 'yes' ? 'تم النسخ' : 'نسخ النص',
copyNote: s.copied === 'yes' ? 'نُسخ النص. الصقه حيث تحب.' : s.copied === 'no' ? 'لم نستطع النسخ. حدد النص أعلاه وانسخه.' : '',
copy: async () => { let r = 'yes'; try { await navigator.clipboard.writeText(text); } catch (e) { r = 'no'; } this.setState({ copied: r }); },
cardLabel: s.card === 'busy' ? 'نجهّز الصورة…' : 'احفظ الكارت صورة', cardNote: { saved: 'بدأ تنزيل الصورة. ستجدها في التنزيلات.', no: 'لم نستطع حفظ الصورة. التقط صورة للشاشة.' }[s.card] || '',
saveCard: async () => {
if (s.card === 'busy') return;
this.setState({ card: 'busy' });
const done = await DCLogic.card({ logo: 'assets/img/logo-dove.webp?v=2aa1498b7ea5d1a8', photo: p[2] ? 'assets/img/' + p[2] : '', title: p[0], lines: ['بمساهمة من \u2068' + (name || 'فاعل خير') + '\u2069'] });
if (this.state.card === 'busy') this.setState({ card: done });
},
receipt: this.receipt,
receiptLink: wa('السلام عليكم، حوّلت تبرعي، وهذه صورة الإيصال.' + (this.receipt ? '\n' + this.receipt + this.intent : '')),
askLink: wa('السلام عليكم، تبرعت وأرسلت الإيصال، وأريد أن أطمئن على تبرعي.')
};
}
}
return Component;
});
Site.start("Thanks");
