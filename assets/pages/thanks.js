Site.page("Thanks", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Donate"]}],1,[1,"main",0,0,0,[1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[5,[1,"p",0,0,0,[1,[1,"a",0,{"href":[["receiptLink"]]},0,[1]]]],1]],3]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[7,[1,"p",0,0,0,[1,[1,"a",0,{"href":[["askLink"]]},0,[1]]]],1]],1]],1]],1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[5,[1,"div",0,0,0,[1,[1,"label",0,0,0,[1,[1,"select",0,{"value":[["project"]]},{"change":["onProject"]},[[3,["projects"],"p",[[1,"option",{},{"value":[["p","label"]]},null,[[0,[["p","label"]]]]]]]]]]],1,[1,"label",0,0,0,[1,[1,"input",0,{"value":[["name"]]},{"input":["onName"]},[]]]],1]],3,[1,"p",0,0,0,[[0,[["text"]]]]],1,[1,"div",0,0,0,[1,[1,"a",0,{"href":[["shareLink"]]},0,[1]],1,[1,"button",0,0,{"click":["copy"]},[[0,[["copyLabel"]]]]],1]],1,[1,"p",0,0,0,[[0,[["copyNote"]]]]],1]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[1,[2,["hasPhoto"],[[1,"img",{"loading":"lazy","decoding":"async","style":"display: block; width: 100%; height: 240px; object-fit: cover"},{"src":[["photo"]],"alt":[["photoAlt"]]},null,[]]]],1,[2,["noPhoto"],[[1,"div",{"style":"height: 240px; background: #003B33; display: flex; align-items: center; justify-content: center"},null,null,[[1,"img",{"loading":"lazy","decoding":"async","width":"398","height":"266","alt":"","style":"width: 150px; height: 104px; object-fit: contain","src":"assets/img/logo-dove.webp"},null,null,[]]]]]],1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[[0,[["project"]]]]],1,[1,"div",0,0,0,[[0,["بمساهمة من ",["shown"]]]]],3]],1]],1]],3]],1]],1]],3]],1,[4,"Footer",{}],1]]], function (DCLogic) {
const PROJECTS = [
['وصلة مياه', 'شاركتُ في توصيل المياه إلى بيت', 'tap.webp', 'متطوع يملأ وعاءً من صنبور جديد'],
['بئر مياه', 'شاركتُ في حفر بئر مياه', 'hero-well.webp', 'طلمبة بئر مياه'],
['سقف لبيت', 'شاركتُ في بناء سقف لبيت أسرة', 'roof.webp', 'العمل في سقف خشبي لبيت'],
['شنطة غذائية', 'شاركتُ في شنطة غذائية لأسرة', 'food.webp', 'محتويات شنطة غذائية'],
['دفء الشتاء', 'شاركتُ في حملة دفء الشتاء', 'blankets.webp', 'بطاطين معبأة للتوزيع'],
['بناء مسجد', 'شاركتُ في بناء مسجد', 'mosque.webp', 'صب الخرسانة في مسجد'],
['دار تحفيظ', 'شاركتُ في تجهيز دار تحفيظ للقرآن', 'benches.webp', 'مقاعد خشبية لدار تحفيظ'],
['إطعام في غزة', 'شاركتُ في إطعام أهلنا في غزة', 'rice.webp', 'قدر أرز كبيرة أثناء التجهيز'],
['تجهيز عروسة', 'شاركتُ في تجهيز عروسة', '', ''],
['أجهزة طبية', 'شاركتُ في توفير أجهزة طبية للمرضى', 'nebulizers.webp', 'جهازا تنفس على سترة متراحمون'],
['عملية جراحية', 'شاركتُ في تكلفة عملية جراحية', '', ''],
['حملة المدارس', 'شاركتُ في حملة المدارس', 'school-bags.webp', 'حقائب مدرسية على رفوف'],
['زكاة المال', 'أخرجتُ زكاة مالي', '', ''],
['حيث الحاجة أكبر', 'شاركتُ في المشاريع الأشد حاجة الآن', 'water-connection.webp', 'متطوعان يعملان في ماسورة مياه']
];
class Component extends DCLogic {
constructor(props) {
super(props);
const project = (typeof history !== 'undefined' && history.state?.sharedProject) || DCLogic.take('motrahmoon-thanks').project;
const start = PROJECTS.some((p) => p[0] === project) ? project : PROJECTS[0][0];
this.state = { project: start, name: '', copied: '' };
}
componentDidMount() {
try { history.replaceState({ ...history.state, sharedProject: this.state.project }, ''); } catch (e) {}
}
renderVals() {
const s = this.state;
const p = PROJECTS.find((x) => x[0] === s.project) || PROJECTS[0];
const name = s.name.trim();
const wa = (t) => 'https://wa.me/201055838929?text=' + encodeURIComponent(t);
const text = p[1] + ' مع جمعية متراحمون الخيرية.\nإن أحببت أن تشارك، فهذه صفحتهم على فيسبوك:\nhttps://www.facebook.com/100095272241474' + (name ? '\n' + name : '');
return {
projects: PROJECTS.map((x) => ({ label: x[0] })),
project: p[0], name: s.name, shown: name || 'فاعل خير',
onProject: (e) => this.setState({ project: e.target.value, copied: '' }),
onName: (e) => this.setState({ name: e.target.value, copied: '' }),
hasPhoto: !!p[2], noPhoto: !p[2], photo: 'assets/img/' + (p[2] || 'logo-dove.webp'), photoAlt: p[3],
text: text,
shareLink: 'https://wa.me/?text=' + DCLogic.encode(text),
copyLabel: s.copied === 'yes' ? 'تم النسخ' : 'نسخ النص',
copyNote: s.copied === 'yes' ? 'نُسخ النص. الصقه حيث تحب.' : s.copied === 'no' ? 'لم نستطع النسخ. حدد النص أعلاه وانسخه.' : '',
copy: async () => { let r = 'yes'; try { await navigator.clipboard.writeText(text); } catch (e) { r = 'no'; } this.setState({ copied: r }); },
receiptLink: wa('السلام عليكم، حوّلت تبرعي، وهذه صورة الإيصال.'),
askLink: wa('السلام عليكم، تبرعت وأرسلت الإيصال، وأريد أن أطمئن على تبرعي.')
};
}
}
return Component;
});
Site.start("Thanks");
