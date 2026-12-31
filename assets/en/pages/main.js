Site.page("Main", [[1,"div",0,0,0,[1,[4,"Header",{"page":["Main"],"self":["Main"]}],1,[1,"main",0,0,0,[3,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[3,["causes"],"c",[" ",[1,"button",{"type":"button"},{"aria-pressed":[["c","on"]],"style":["min-height: 46px; padding: 8px 18px; border-radius: 10px; border: 2px solid ",["c","line"],"; background: ",["c","fill"],"; color: #12332D; font-size: 16px; cursor: pointer"]},{"click":["c","pick"]},[[0,[["c","label"]]]]]," "]],1,[1,"a",0,{"href":[["goOther"]]},0,[2]],1]],1]],1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[3,["amounts"],"a",[" ",[1,"button",{"type":"button"},{"aria-pressed":[["a","on"]],"style":["min-height: 46px; padding: 8px 18px; border-radius: 10px; border: 2px solid ",["a","line"],"; background: ",["a","fill"],"; color: #12332D; font-size: 16px; font-weight: 600; cursor: pointer"]},{"click":["a","pick"]},[[0,[["a","label"]]]]]," "]],1,[1,"input",0,{"aria-invalid":[["amountBad"]],"value":[["custom"]]},{"input":["onCustom"]},[]],1,[2,["amountBad"],[[1,"p",{"role":"alert","style":"flex-basis: 100%; margin: 0; font-size: 15px; color: #A32100"},null,null,["Type a whole number, one pound or more"]]]],1]],1]],1,[2,["amountOk"],[[1,"a",{"style":"flex: 1 1 200px; text-align: center; background: #F9A826; color: #003B33; font-weight: 700; font-size: 18px; text-decoration: none; padding: 13px 24px; border-radius: 10px"},{"href":[["carry"]]},null,[[0,[["cta"]]]]]]],1]],3]],1,[1,"div",0,0,0,[1,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[1,"button",0,0,{"click":["reelsBack"]},[1]],1,[1,"button",0,0,{"click":["reelsNext"]},[1]],1]],1]],1,[1,"ul",0,0,0,[1,[3,["reels"],"r",[" ",[1,"li",{"style":"flex: none; width: clamp(200px, 18vw, 236px); scroll-snap-align: start"},null,null,[[1,"a",{"target":"_blank","rel":"noopener","style":"position: relative; display: block; aspect-ratio: 9 / 16; border-radius: 20px; overflow: hidden; background: #003B33; color: #FFFFFF; text-decoration: none"},{"href":[["r","url"]]},null,[[1,"img",{"loading":"lazy","decoding":"async","style":"width: 100%; height: 100%; object-fit: cover; display: block"},{"src":[["r","img"]],"alt":[["r","alt"]]},null,[]],[1,"span",{"style":"position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 43, 37, 0.94) 0%, rgba(0, 43, 37, 0.72) 26%, rgba(0, 43, 37, 0) 56%)"},null,null,[]],[1,"svg",{"aria-hidden":"true","width":"52","height":"52","viewBox":"0 0 48 48","style":"position: absolute; top: 14px; inset-inline-start: 14px"},null,null,[[1,"circle",{"cx":"24","cy":"24","r":"24","fill":"#F9A826"},null,null,[]],[1,"path",{"d":"M19 15l15 9-15 9z","fill":"#003B33"},null,null,[]]]],[1,"span",{"style":"position: absolute; right: 16px; left: 16px; bottom: 16px"},null,null,[[1,"span",{"style":"display: block; font-size: 19px; line-height: 1.5; font-weight: 700"},null,null,[[0,[["r","title"]]]]],[1,"span",{"style":"display: block; margin-top: 2px; font-size: 15px; color: #DCEBE6"},null,null,[[0,[["r","meta"]]]]]]]]]]]," "]],3]],3]],3,[1,"section",0,0,0,[1,[1,"div",0,0,0,[3,[1,"div",0,0,0,[1,[1,"article",0,0,0,[3,[1,"div",0,0,0,[2,[1,"a",0,{"href":[["goWater"]]},0,[1]],1]],1]],1,[1,"article",0,0,0,[3,[1,"div",0,0,0,[2,[1,"a",0,{"href":[["goRoof"]]},0,[1]],1]],1]],3]],1,[1,"div",0,0,0,[1,[1,"article",0,0,0,[3,[1,"a",0,{"href":[["goDevice"]]},0,[1]]]],1,[1,"article",0,0,0,[3,[1,"a",0,{"href":[["goSchool"]]},0,[1]]]],1,[1,"article",0,0,0,[3,[1,"a",0,{"href":[["goGaza"]]},0,[1]]]],1,[1,"article",0,0,0,[3,[1,"a",0,{"href":[["goWinter"]]},0,[1]]]],1]],1]],1]],3,[1,"section",0,0,0,[1,[1,"div",0,0,0,[1,[1,"div",0,0,0,[5,[1,"a",0,{"href":[["goGift"]]},0,[1]],1]],3]],1]],5]],1]],1,[4,"Footer",{"self":["Main"]}],1]]], function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
const quick = DCLogic.previous('quick');
this.state = quick || { cause: 'Water connection', amount: 200, custom: '' };
}
componentDidUpdate() {
const { cause, amount, custom } = this.state;
DCLogic.remember('quick', { cause, amount, custom: DCLogic.whole(custom, 9) ? custom : '' });
}
renderVals() {
const s = this.state;
const look = (on) => ({ on: on, line: on ? '#00574B' : '#7C9A92', fill: on ? '#D5E6E0' : '#FFFFFF' });
const causes = ['Water connection', 'Roof for a home', 'Food bag', 'Food in Gaza', 'Winter warmth', 'Where it is needed most'].map((l) => ({ label: l, pick: () => this.setState({ cause: l }), ...look(s.cause === l) }));
const amounts = [100, 200, 500].map((n) => ({ label: String(n), pick: () => this.setState({ amount: n, custom: '' }), ...look(!s.custom && s.amount === n) }));
const picked = DCLogic.pounds(s.custom, s.amount);
const amountBad = picked === null;
const save = DCLogic.give;
const W = 'https://www.youtube.com/watch?v=', S = 'https://www.youtube.com/shorts/';
const reels = [['Water line', 'Fayoum, December 2026', 'Emq875fHN94', 'fayoum-line.webp?v=74680950bc72aae8', 'A digger cutting the path of a water line'], ['Quran school seats', 'Kafr El-Sheikh, May 2026', 'WOL0YsWqvwU', 'benches.webp?v=5b70483256e61c15', 'New wooden seats'], ['Building a mosque', 'Fayoum, April 2026', 'BJntKgGwOsY', 'mosque.webp?v=0973276920f3c314', 'Workers pouring concrete for a mosque'], ['Quran school doors', 'Kafr El-Sheikh, April 2026', 'oyXXWBrdtNU', 'quran-school.webp?v=41e90f60cc1598b0', 'Two workers unloading wooden doors'], ['Water well', 'February 2026', 'ZsM9WyoeOS8', 'well-pipe.webp?v=d46133c3f12d6cda', 'Workers lowering a well pipe'], ['Well pump', 'February 2026', 'yCIIz_0T9_4', 'hero-well.webp?v=5c35d0414a3cfefc', 'Two workers fitting a well pump'], ['Roof for a home', 'September 2025', '', 'roof-nail.webp?v=48db8aa518505e4c', 'A volunteer hammering roof boards into place']].map((r) => ({ title: r[0], meta: r[1], url: r[2] ? S + r[2] : W + 'wbpwY8iTpmA', img: '../assets/img/' + r[3], alt: r[4] }));
const slide = (d) => () => { const el = document.getElementById('reels-row'); if (el) el.scrollBy({ left: d * el.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
return {
causes: causes, amountBad: amountBad, amountOk: !amountBad, amounts: amounts, custom: s.custom,
onCustom: (e) => this.setState({ custom: e.target.value, amount: null }),
cta: this.props.staticPage ? 'Donate' : 'Donate ' + (amountBad ? '—' : picked.toLocaleString('en-US')) + ' EGP',
carry: amountBad ? null : save(s.cause, picked),  
goOther: amountBad ? null : save('', s.custom || s.amount !== 200 ? picked : null, { all: true }), goGift: save('', null, { gift: true }),
goWater: save('Water connection'), goRoof: save('Roof for a home'), goDevice: save('Medical devices'), goSchool: save('School campaign'), goGaza: save('Food in Gaza'), goWinter: save('Winter warmth'),
reels: reels, reelsNext: slide(1), reelsBack: slide(-1)
};
}
}
return Component;
});
Site.start("Main");
