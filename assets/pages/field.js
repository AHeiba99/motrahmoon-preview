Site.page("Field", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Field"]}],1,[1,"main",0,0,0,[3,[1,"section",0,0,0,[3,[1,"div",0,0,0,[1,[3,["filters"],"f",[" ",[1,"button",{"type":"button"},{"aria-pressed":[["f","on"]],"style":["min-height: 46px; padding: 8px 20px; border-radius: 10px; border: 2px solid ",["f","line"],"; background: ",["f","fill"],"; color: ",["f","ink"],"; font-size: 16px; font-weight: 500; cursor: pointer"]},{"click":["f","pick"]},[[0,[["f","label"]]]]]," "]],1]],1,[1,"ul",0,0,0,[1,[3,["clips"],"c",[" ",[1,"li",{},{"style":["flex: ",["c","flex"],"; max-width: ",["c","max"],"; min-width: 0"]},null,[" ",[1,"a",{"style":"display: block; text-decoration: none; color: #12332D"},{"id":[["c","id"]],"href":[["c","url"]]},null,[" ",[1,"span",{"style":"display: block; position: relative; height: clamp(200px, 22vw, 284px); border-radius: 16px; overflow: hidden"},null,null,[[1,"img",{"loading":"lazy","decoding":"async"},{"src":[["c","img"]],"alt":[["c","alt"]],"style":["position: absolute; top: 0; left: 0; width: ",["c","zoom"],"; max-width: none; height: 100%; object-fit: cover; object-position: ",["c","at"],"; display: block"]},null,[]],[1,"svg",{"aria-hidden":"true","width":"44","height":"44","viewBox":"0 0 48 48","style":"position: absolute; bottom: 12px; right: 12px"},null,null,[[1,"circle",{"cx":"24","cy":"24","r":"24","fill":"#FFFFFF"},null,null,[]],[1,"path",{"d":"M19 15l15 9-15 9z","fill":"#00574B"},null,null,[]]]]]]," ",[1,"span",{"style":"display: block; margin-top: 12px; font-size: 17px; line-height: 1.6; font-weight: 600"},null,null,[[0,[["c","title"]]]]]," ",[1,"span",{"style":"display: block; margin-top: 2px; font-size: 15px; color: #4A625C"},null,null,[[0,[["c","meta"]]]]]," "]]," "]]," "]],1]],1,[1,"div",0,0,0,[1,[2,["hasMore"],[[1,"button",{"type":"button","style":"min-height: 52px; padding: 10px 32px; border: 2px solid #00574B; border-radius: 10px; background: #FFFFFF; color: #00574B; font-size: 17px; font-weight: 600; cursor: pointer"},null,{"click":["more"]},["اعرض المزيد"]]]],1,[1,"p",0,0,0,[[0,["المعروض ",["shown"]," من ",["total"]]]]],1]],3]],3]],1,[4,"Footer",{}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { cat: 'all', count: 12 };
}
renderVals() {
const s = this.state, c = s.cat;
const S = 'https://www.youtube.com/shorts/', W = 'https://www.youtube.com/watch?v=', B = 'assets/img/';
const data = [
['food', 'إطعام أهلنا في غزة', 'شمال غزة، ديسمبر 2026', W + '6EbD0R0VsV4', 'pastries.webp', 'أطباق مخبوزات معدة للتوزيع', 1],
['water', 'وصلة مياه رقم 544', 'الإسماعيلية، ديسمبر 2026', W + 'yyawICJOhAs', 'pipe-wall.webp', 'ماسورة مياه خضراء بجوار جدار'],
['water', 'خط مياه', 'الفيوم، ديسمبر 2026', S + 'Emq875fHN94', 'fayoum-line.webp', 'حفار يشق مسار خط مياه'],
['care', 'حملة علّمني للمدارس', 'سبتمبر 2026', S + 'Oo5j5ycNYsA', 'school-bags.webp', 'حقائب مدرسية على الرفوف'],
['home', 'سقف خشبي لبيت', 'الفيوم، يوليو 2026', S + 'W0bVajDKd5A', 'roof.webp', 'عمال يركبون سقفًا خشبيًا'],
['faith', 'مقاعد دار تحفيظ', 'كفر الشيخ، مايو 2026', S + 'WOL0YsWqvwU', 'benches.webp', 'مقاعد خشبية جديدة'],
['faith', 'بناء مسجد', 'الفيوم، أبريل 2026', S + 'BJntKgGwOsY', 'mosque.webp', 'عمال يصبون خرسانة مسجد'],
['faith', 'أبواب وشبابيك دار تحفيظ', 'كفر الشيخ، أبريل 2026', S + 'oyXXWBrdtNU', 'quran-school.webp', 'عاملان ينزلان أبوابًا خشبية'],
['food', '40 شنطة غذائية', 'المنيا، مارس 2026', S + 'P-scxJAs_Nc', 'food.webp', 'محتويات شنطة غذائية'],
['food', 'إطعام النازحين', 'غزة، مارس 2026', W + 'PU6FGbgH2ak', 'rice.webp', 'قدر أرز كبيرة', 1],
['water', 'بئر مياه رقم 23', 'فبراير 2026', S + 'ZsM9WyoeOS8', 'well-pipe.webp', 'عمال ينزلون ماسورة بئر'],
['water', 'بئر مياه رقم 20', 'فبراير 2026', S + 'yCIIz_0T9_4', 'hero-well.webp', 'عاملان يركبان طلمبة بئر'],
['faith', 'بناء دار تحفيظ', 'كفر الشيخ، فبراير 2026', W + 'IDnoXQVOW7M', 'school-pour.webp', 'مضخة خرسانة أمام مبنى الدار'],
['water', 'وصلة مياه رقم 366', 'يناير 2026', S + 'c7UsaiE17_A', 'tap.webp', 'متطوع يملأ وعاءً من صنبور جديد'],
['home', 'حملة دفء ورحمة', 'الإسكندرية، ديسمبر 2025', S + 't1Iy76sVYV0', 'blankets.webp', 'بطاطين معبأة للتوزيع'],
['water', 'وصلة مياه رقم 343', 'ديسمبر 2025', S + 'HCajWntZ9Vg', 'fitting.webp', 'متطوع وعامل يثبتان ماسورة على جدار'],
['water', 'وصلة مياه رقم 322', 'نوفمبر 2025', S + '4KJjnRMsOsM', 'trench.webp', 'متطوع داخل حفرة أثناء العمل'],
['water', 'وصلة مياه رقم 321', 'نوفمبر 2025', S + 'IqTseVAXWnw', 'courtyard.webp', 'متطوع يمد ماسورة خضراء في فناء بيت', 0, '0% 50%', '175%'],
['water', 'وصلة مياه رقم 331', 'نوفمبر 2025', W + 'Jd9yQBntspE', 'dig.webp', 'متطوع بسترة متراحمون يحفر، من الخلف'],
['food', 'تجهيز 20 شنطة في المطبخ', 'أكتوبر 2025', W + 'bj6EzDisSOE', 'packing.webp', 'أيدٍ بقفازات تجهز الطعام', 1],
['home', 'سقف خشبي لبيت', 'سبتمبر 2025', W + 'wbpwY8iTpmA', 'roof-nail.webp', 'متطوع يثبت ألواح السقف بمطرقة'],
['care', 'جهازا تنفس لمرضى', 'المنوفية، أكتوبر 2024', S + 'xxXifKx1lL8', 'nebulizers.webp', 'جهازا تنفس على سترة متراحمون'],
['faith', 'بدء بناء مسجد', 'ملاوي، [تاريخ النشر]', W + 'JJXgks4UxGE', 'africa-wall.webp', 'جدار مسجد من الطوب أثناء البناء', 1]
];
const list = data.filter((d, n) => c === 'all' ? n > 0 : d[0] === c);
const clips = list.slice(0, s.count).map((d, n) => ({ id: 'clip-' + n, title: d[1], meta: d[2], url: d[3], img: B + d[4], alt: d[5], flex: d[6] ? '2 1 max(296px, 35.6%)' : '1 1 max(138px, 17%)', max: d[6] ? '620px' : '340px', at: d[7] || '50% 50%', zoom: d[8] || '100%' }));
const filters = [['all', 'الكل'], ['water', 'مياه'], ['home', 'سكن ودفء'], ['food', 'إطعام'], ['faith', 'مساجد وقرآن'], ['care', 'علاج وتعليم']].map(([k, label]) => ({ label: label, on: c === k, pick: () => this.setState({ cat: k, count: 12 }), line: c === k ? '#00574B' : '#7C9A92', fill: c === k ? '#00574B' : '#FFFFFF', ink: c === k ? '#FFFFFF' : '#12332D' }));
const more = () => {
const first = s.count;
this.setState({ count: first + 12 });
setTimeout(() => { const el = document.getElementById('clip-' + first); if (el) el.focus({ preventScroll: true }); }, 60);
};
return { filters: filters, clips: clips, shown: clips.length, total: list.length, hasMore: list.length > s.count, more: more };
}
}
return Component;
});
Site.start("Field");
